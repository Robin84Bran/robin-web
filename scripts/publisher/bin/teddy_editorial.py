#!/usr/bin/env python3
"""Register a real Teddy manuscript; verify it without rewriting or invoking a model."""
import argparse
import datetime
import hashlib
import json
import os
import re
from pathlib import Path

AUTHOR = 'Teddy / ChatGPT Chat'
API_AUTHOR = 'Chat Latest API (authorized fallback)'
CUTOVER = '2026-12-06'
CHAT_RICH_LINK = re.compile(r'\ue200url\ue202([^\ue202\ue201\n]+)\ue202([^\ue202\ue201\n]+)\ue201')
CHAT_ESCAPED_TERMINAL_PERIOD = re.compile(r'\\\.(?=\r?\n|$)')


def digest(data):
    return hashlib.sha256(data).hexdigest()


def body(text):
    return re.sub(r'\A---\r?\n.*?\r?\n---\r?\n', '', text, flags=re.S).strip()


def publication_body(original, source):
    """Remove only recorded Chat UI serialization from an approved manuscript."""
    spec = source.get('publicationNormalization')
    if not spec:
        return original, None
    if (source.get('author') != AUTHOR or source.get('kind') != 'chatgpt-response'
            or spec.get('kind') != 'chat-ui-markdown-normalization-v1'):
        raise ValueError('Publishing normalization is limited to actual Teddy Chat responses')
    normalized, links = CHAT_RICH_LINK.subn(r'[\1](\2)', original)
    normalized, periods = CHAT_ESCAPED_TERMINAL_PERIOD.subn('.', normalized)
    counts = {'rich_link_tokens': links, 'escaped_terminal_periods': periods}
    if (counts != spec.get('transformCounts') or links + periods == 0
            or spec.get('originalBodySha256') != digest(original.encode())
            or spec.get('publishedBodySha256') != digest(normalized.encode())):
        raise ValueError('Recorded Chat publishing normalization does not match the manuscript')
    return normalized, counts


def save(path, data):
    with path.open('x', encoding='utf-8') as stream:
        os.chmod(path, 0o600)
        stream.write(data)


def check(root, day, article=None):
    root = Path(root)
    meta = json.loads((root / 'teddy-receipt.json').read_text())
    if meta['date'] != day or meta['author'] not in (AUTHOR, API_AUTHOR):
        raise ValueError('Wrong edition or editorial author')
    for name, expected in meta['hashes'].items():
        if digest((root / name).read_bytes()) != expected:
            raise ValueError('Changed editorial evidence: ' + name)
    source = json.loads((root / 'source.json').read_text())
    original = body((root / 'original.md').read_text())
    if source.get('author') != meta['author']:
        raise ValueError('Recorded author differs from actual source')
    if source.get('kind') == 'openai-api-response':
        response = source.get('response', {})
        output = '\n'.join(part.get('text', '') for item in response.get('output', [])
                           if item.get('type') == 'message' and item.get('role') == 'assistant'
                           for part in item.get('content', []) if part.get('type') == 'output_text')
        attempts = source.get('fallbackAttempts', [])
        if (source['author'] != API_AUTHOR or source.get('requestedModel') != 'chat-latest'
                or not response.get('id') or not response.get('model') or response.get('status') != 'completed'
                or body(output) != original or source.get('pendingRequestReconciled') is not True
                or not all(any(a.get('route') == route and a.get('reason') and a.get('timestamp')
                               for a in attempts) for route in ('direct-chat', 'safari'))):
            raise ValueError('Actual completed chat-latest response and reconciled fallback evidence required')
    elif source.get('author') != AUTHOR or source.get('kind') not in ('github-pr', 'chatgpt-response'):
        raise ValueError('Actual Teddy Chat response, Teddy PR or authorized API fallback required')
    if not source.get('reference') or not source.get('retrievedAt'):
        raise ValueError('Source reference and actual retrieval time required')
    if source.get('original_sha256') != digest((root / 'original.md').read_bytes()):
        raise ValueError('Original manuscript differs from recorded source')
    published, normalization = publication_body(original, source)
    audit = json.loads((root / 'audit.json').read_text())
    if (audit.get('verdict') != 'PASS' or audit.get('material_errors') != []
            or audit.get('background_complete') is not True or not audit.get('reviewer')
            or not audit.get('sources_checked') or not audit.get('translation_review')):
        raise ValueError('Separate factual and translation review required')
    if (audit.get('article_sha256') != digest(original.encode())
            or audit.get('facts_sha256') != digest((root / 'facts.md').read_bytes())):
        raise ValueError('Review must cover this exact manuscript and factual packet')
    if audit['translation_review'] != {'zh-hans': 'PASS', 'zh-hant': 'PASS', 'ja': 'PASS'}:
        raise ValueError('All three translations require a fidelity review')
    if not 0 < len(original.split()) <= 3000:
        raise ValueError('English body must be nonempty and at most 3000 words')
    if article is not None and body(Path(article).read_text()) != published:
        raise ValueError('Approved Teddy body changed; return corrections to Teddy')
    return {'ok': True, 'date': day, 'author': meta['author'],
            'article_sha256': digest(published.encode()),
            'original_sha256': digest(original.encode()),
            'publication_normalization': normalization,
            'words': len(published.split())}


def capture(root, day, original, facts, source, audit):
    datetime.date.fromisoformat(day)
    root = Path(root)
    if root.exists():
        raise ValueError('Preserve existing run; use a distinct revision')
    root.mkdir(parents=True, mode=0o700)
    inputs = {'original.md': Path(original), 'facts.md': Path(facts),
              'source.json': Path(source), 'audit.json': Path(audit)}
    hashes = {}
    for name, source_path in inputs.items():
        data = source_path.read_text()
        save(root / name, data)
        hashes[name] = digest((root / name).read_bytes())
    author = json.loads((root / 'source.json').read_text()).get('author')
    save(root / 'teddy-receipt.json', json.dumps(
        {'date': day, 'author': author, 'hashes': hashes}, indent=2) + '\n')
    return check(root, day)


def main():
    os.umask(0o077)
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('command', choices=('capture', 'check'))
    parser.add_argument('--date', required=True)
    parser.add_argument('--run', required=True)
    for name in ('original', 'facts', 'source', 'audit', 'article'):
        parser.add_argument('--' + name)
    args = parser.parse_args()
    if args.command == 'capture':
        if not all((args.original, args.facts, args.source, args.audit)):
            parser.error('capture requires --original --facts --source --audit')
        result = capture(args.run, args.date, args.original, args.facts, args.source, args.audit)
    else:
        result = check(args.run, args.date, args.article)
    print(json.dumps(result, indent=2))


if __name__ == '__main__':
    main()
