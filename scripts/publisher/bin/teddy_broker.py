"""Private request/reply files shared by the app and existing publisher workers."""

import argparse
import datetime as dt
import fcntl
import hashlib
import json
import os
import re
import sys
import tempfile
from pathlib import Path


DEFAULT_ARTICLE_REQUEST = (
    "Teddy, turn the attached research into today's Ouroboros article, following "
    "Operation Willow Editorial Skill v1.1. Find the most fascinating insight. "
    "Tell a compelling discovery story for an intelligent human reader. "
    "Let the substance determine the length (500–3,000 English words). "
    "Return the complete English Markdown manuscript with sources."
)


def sha(text):
    return hashlib.sha256(text.encode('utf-8')).hexdigest()


def read(path):
    return json.loads(path.read_text(encoding='utf-8'))


def atomic(path, text):
    fd, temporary = tempfile.mkstemp(dir=path.parent)
    try:
        with os.fdopen(fd, 'w', encoding='utf-8') as out:
            out.write(text)
            out.flush()
            os.fsync(out.fileno())
        os.replace(temporary, path)
    finally:
        Path(temporary).unlink(missing_ok=True)


def save(path, value):
    atomic(path, json.dumps(value, ensure_ascii=False, indent=2) + '\n')


def location(root, key):
    match = re.fullmatch(r'ouroboros-(\d{8})-(action-signal-5|special-signal-[1234678])-r[1-9]\d*', key)
    if not match:
        raise ValueError('Invalid editorial request ID')
    compact, lane = match.groups()
    day = dt.datetime.strptime(compact, '%Y%m%d').date().isoformat()
    return root / compact[:6] / compact / 'work' / 'teddy-broker' / key, day, lane


def prepare(folder, key, day, lane, request, facts):
    if not facts.strip() or (request is not None and not request.strip()):
        raise ValueError('The publisher must supply verified public facts and any custom request must be nonempty')
    if request is None:
        if not key.endswith('-r1'):
            raise ValueError('Supply an explicit request for an editorial revision')
        request = DEFAULT_ARTICLE_REQUEST
    prompt = f'Private request ID: {key}\nEdition: {day} HKT\n\n{request}\n\n{facts}'
    packet = {'requestId': key, 'date': day, 'lane': lane, 'promptSha256': sha(prompt)}
    folder.mkdir(parents=True, exist_ok=True, mode=0o700)
    with (folder / '.broker.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        manifest = folder / 'request.json'
        if manifest.exists():
            if read(manifest) != packet or (folder / 'prompt.md').read_text(encoding='utf-8') != prompt:
                raise ValueError('Use a new revision for a changed request')
        else:
            atomic(folder / 'prompt.md', prompt)
            save(manifest, packet)
    return packet


def reserve(folder, key, thread):
    with (folder / '.broker.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        manifest = read(folder / 'request.json')
        prompt = (folder / 'prompt.md').read_text(encoding='utf-8')
        if manifest['requestId'] != key or manifest['promptSha256'] != sha(prompt):
            raise ValueError('Frozen editorial packet has changed')
        if (folder / 'response.md').exists():
            return {'status': 'COMPLETE'}
        attempt = folder / 'attempt.json'
        if attempt.exists():
            return {'status': 'RECONCILE', 'attempt': read(attempt)}
        save(attempt, {'threadId': thread, 'requestId': key, 'promptSha256': sha(prompt),
                       'status': 'SEND_RESERVED', 'reservedAt': dt.datetime.now(dt.timezone.utc).isoformat()})
        return {'status': 'SEND_ONCE', 'prompt': prompt}


def raw_payload(raw):
    return raw.get('structuredContent') or json.loads(
        next(item['text'] for item in raw['content'] if item.get('type') == 'text'))


def capture(folder, key, thread, evidence):
    with (folder / '.broker.lock').open('a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX)
        manifest = read(folder / 'request.json')
        prompt = (folder / 'prompt.md').read_text(encoding='utf-8')
        if manifest['requestId'] != key or manifest['promptSha256'] != sha(prompt):
            raise ValueError('Frozen editorial packet has changed')
        attempt = folder / 'attempt.json'
        if attempt.exists() and read(attempt)['threadId'] != thread:
            raise ValueError('Attempt belongs to another Chat')
        raw = evidence['response']
        payload = raw_payload(raw)
        if raw.get('isError') or payload['thread']['id'] != thread:
            raise ValueError('Readback is not from the configured Chat')
        matches = []
        for turn in payload['turns']:
            items = turn['items']
            user = ''.join(part['text'] for item in items if item['type'] == 'userMessage'
                           for part in item.get('content', []) if part.get('type') == 'text')
            if user.strip() == prompt.strip():
                matches.append(turn)
        if len(matches) != 1 or matches[0].get('status') != 'completed':
            raise ValueError('An unambiguous completed reply to the exact packet is required')
        turn = matches[0]
        replies = [item for item in turn['items'] if item['type'] == 'agentMessage' and item.get('text')]
        if len(replies) != 1:
            raise ValueError('Expected one complete assistant manuscript')
        reply = replies[0]
        text = reply['text']
        if (evidence.get('maxOutputCharsPerItem') != 20000 or reply.get('truncated')
                or len(text.encode('utf-16-le')) // 2 >= 19990):
            raise ValueError('Manuscript may be truncated')
        if not re.match(r'^# [^\n]+\n', text) or len(text.split()) > 3100:
            raise ValueError('Expected a complete titled manuscript')
        output = folder / 'response.md'
        if output.exists():
            if output.read_bytes() != text.encode('utf-8'):
                raise ValueError('Preserve the existing genuine response')
        else:
            receipt = {**manifest, **evidence, 'threadId': thread, 'turnId': turn['id'],
                       'messageId': reply['id'], 'responseSha256': sha(text)}
            save(folder / 'app-response-envelope.json', receipt)
            atomic(output, text)
        return {'status': 'COMPLETE', 'responseSha256': sha(text), 'messageId': reply['id']}


def outstanding(root, day):
    date = dt.date.fromisoformat(day)
    special_state = root.parent / 'daily_special' / 'runtime' / 'state.json'
    specials = read(special_state).get('days', {}) if special_state.exists() else {}
    result = []
    for month in sorted(root.glob('[0-9]' * 6)):
        for candidate in sorted(month.glob('[0-9]' * 8)):
            candidate_day = dt.datetime.strptime(candidate.name, '%Y%m%d').date()
            if candidate_day > date:
                continue
            publish_state = candidate / 'publish-state.json'
            daily = read(publish_state) if publish_state.exists() else {}
            for folder in sorted((candidate / 'work' / 'teddy-broker').glob('ouroboros-*')):
                if (folder / 'request.json').is_file() and not (folder / 'response.md').exists():
                    request = read(folder / 'request.json')
                    if request['lane'] == 'action-signal-5':
                        if daily.get('actionItem', {}).get('status') in {'DONE', 'NO_ISSUE'}:
                            continue
                    elif specials.get(request['date'], {}).get('status') in {'COMPLETE', 'NO'}:
                        continue
                    result.append(request)
    return result


def main():
    os.umask(0o077)
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('command', choices=('prepare', 'outstanding', 'reserve', 'capture'))
    parser.add_argument('--root', type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument('--date')
    parser.add_argument('--id')
    parser.add_argument('--thread')
    parser.add_argument('--request', type=Path)
    parser.add_argument('--facts', type=Path)
    args = parser.parse_args()
    if args.command == 'outstanding':
        print(json.dumps(outstanding(args.root, args.date)))
        return
    folder, day, lane = location(args.root, args.id)
    if args.command == 'prepare':
        if not args.facts:
            parser.error('--facts is required for prepare')
        request = args.request.read_text(encoding='utf-8') if args.request else None
        result = prepare(folder, args.id, day, lane, request, args.facts.read_text(encoding='utf-8'))
    elif not args.thread:
        parser.error('--thread is required')
    elif args.command == 'reserve':
        result = reserve(folder, args.id, args.thread)
    else:
        result = capture(folder, args.id, args.thread, json.load(sys.stdin))
    print(json.dumps(result, ensure_ascii=False))


if __name__ == '__main__':
    main()
