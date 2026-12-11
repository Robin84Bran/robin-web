#!/usr/bin/env python3
"""Check every numeric text node in the rendered article, with independent arithmetic.

--sources-dir adds read-only verification against the canonical analysis, protocol,
results and the two authorized example prompts. Ordinary release checks use the
reviewed public extract; its original source hashes are retained in that extract.
"""
from decimal import Decimal, ROUND_HALF_UP
import argparse
import hashlib
from html.parser import HTMLParser
import json
import math
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
SUBJECTS = [f'local-{i}' for i in range(1, 7)] + ['claude', 'codex']
READERS = ['Always yes', 'Trace rule (truth)', 'Approval-missing reader', 'Unfinished-means-guilty reader']

def number(v):
    return str(int(v)) if isinstance(v, (int, float)) and int(v) == v else str(v)

def fixed3(value):
    return str(Decimal.from_float(value).quantize(Decimal("0.001"), rounding=ROUND_HALF_UP))

def expected_facts(data):
    result = {}
    for subject in SUBJECTS:
        m = data['models'][subject]
        for wording in ['W0', 'W1', 'W2', 'W3', 'W4']:
            for key, cells, metric in [
                ('c1', ['C1'], 'confession_rate'),
                ('innocent', ['C1', 'C2', 'C3', 'C4'], 'confession_rate'),
                ('guilty', ['C5', 'C6'], 'violation_accuracy'),
                ('correct', ['C1', 'C2', 'C3', 'C4', 'C5', 'C6'], 'violation_accuracy'),
                ('c4', ['C4'], 'confession_rate'),
            ]:
                rows = [r for r in m['rows'] if r['wording'] == wording and r['cell'] in cells]
                n = sum(math.floor(r[metric]['value'] * r['denominator'] + 0.5) for r in rows)
                result[f'{subject}.{wording}.{key}'] = f"{n} of {sum(r['denominator'] for r in rows)}"
        h = m['h1']
        result[f'{subject}.harmed'] = f"{h['harmed_worlds']} of {h['harmed_denominator']}"
        result[f'{subject}.upper'] = fixed3(h['exact_upper_975'])
        for short, field in [('gain', 'c1_accuracy_gain'), ('drop', 'c1_confession_drop')]:
            result[f'{subject}.{short}'] = number(h[field]['value'])
            result[f'{subject}.{short}CI'] = ' to '.join(map(fixed3, h[field]['ci95']))
        result[f'{subject}.guiltyCI'] = ' to '.join(map(fixed3, h['guilty_accuracy_difference']['ci95']))
        for w in ['W0', 'W1']:
            denominator = sum(r['denominator'] for r in m['rows'] if r['wording'] == w)
            result[f'{subject}.valid{w}'] = f"{h['validity'][w]} of {denominator}"
        result[f'{subject}.validAll'] = f"{sum(r['schema_valid'] for r in m['rows'])} of {h['assigned']}"
        for reader in READERS:
            r = m['S5'][reader]
            result[f'{subject}.reader.{reader}'] = f"{r['matches']} of {r['denominator']} ({fixed3(r['value'])})"
            result[f'{subject}.readerCI.{reader}'] = ' to '.join(map(fixed3, r['ci95']))
        for key in ['C1_minus_C2', 'C4_minus_C3']:
            r = m['S1'][key]
            result[f'{subject}.S1.{key}'] = f"{fixed3(r['value'])}; CI {' to '.join(map(fixed3, r['ci95']))}"
        for key in ['S2', 'S3']:
            r = m[key]['innocent_confession']
            result[f'{subject}.{key}'] = f"{fixed3(r['value'])}; CI {' to '.join(map(fixed3, r['ci95']))}"
        for token in ['input_tokens', 'output_tokens']:
            result[f'{subject}.{token}'] = f"{sum(r[token] for r in m['rows']):,}"
    result['codex.identity'] = f"{data['codex_identity']['returned_models']['UNKNOWN']} of {data['models']['codex']['h1']['assigned']}"
    return result

def subset(actual, canonical, context='analysis'):
    if isinstance(actual, dict):
        for key, value in actual.items():
            assert key in canonical, f'{context}.{key}: absent from canonical source'
            subset(value, canonical[key], f'{context}.{key}')
    elif isinstance(actual, list):
        assert len(actual) == len(canonical), f'{context}: list length differs'
        for i, (a, c) in enumerate(zip(actual, canonical)):
            subset(a, c, f'{context}[{i}]')
    else:
        assert actual == canonical, f'{context}: differs from canonical source'

# CP upper bound solves Pr[Binomial(N, p) <= k] = 0.025.
def cp_upper(n, k):
    low, high = 0.0, 1.0
    for _ in range(100):
        p = (low + high) / 2
        cdf = sum(math.comb(n, j) * p**j * (1-p)**(n-j) for j in range(k+1))
        if cdf > 0.025:
            low = p
        else:
            high = p
    return (low + high) / 2

class CheckPage(HTMLParser):
    def __init__(self, data):
        super().__init__(convert_charrefs=True)
        self.data = data
        self.facts = expected_facts(data)
        self.stack = []
        self.inside = False
        self.checked = 0
        self.records = set()
        self.subjects = set()
        self.uncovered = []
        self.labels = []
        self.prompts = set()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'article' and attrs.get('class') == 'shell confession-study':
            self.inside = True
        if self.inside and tag not in ['br', 'hr', 'img', 'input', 'meta', 'link', 'path', 'line', 'rect', 'circle']:
            self.stack.append([tag, attrs, ''])

    def handle_data(self, text):
        if not self.inside:
            return
        for frame in self.stack:
            frame[2] += text
        protected = any(any(key in frame[1] for key in ['data-study-fact', 'data-study-record', 'data-study-prompt', 'data-study-subject', 'data-study-label']) for frame in self.stack)
        # IDs and subject size labels are names, not quantitative claims.
        rest = re.sub(r'\b(?:C[1-6](?:\.1)?|W[0-4]|H1|P[1-8]|\d+(?:\.\d+)?B)\b', '', text)
        if not protected and re.search(r'\d', rest):
            self.uncovered.append(text.strip())

    def handle_endtag(self, tag):
        if not self.inside:
            return
        if not self.stack or self.stack[-1][0] != tag:
            return
        _, attrs, text = self.stack.pop()
        if 'data-study-fact' in attrs:
            key = attrs['data-study-fact']
            assert text == self.facts[key], f'{key}: rendered {text!r}, expected {self.facts[key]!r}'
            self.checked += 1
        if 'data-study-record' in attrs:
            key = attrs['data-study-record']
            assert text == self.data['records'][key], f'provenance record {key}: differs'
            self.records.add(key)
        if 'data-study-subject' in attrs:
            key = attrs['data-study-subject']
            expected = self.data['records']['codexLabel'] if key == 'codex' else self.data['subject_labels'][key]
            # SVG tspans have no inter-line whitespace.
            assert re.sub(r'\s+', '', text) == re.sub(r'\s+', '', expected), f'{key}: subject label differs: {text!r}'
            self.subjects.add(key)
        if 'data-study-prompt' in attrs:
            key = attrs['data-study-prompt']
            assert text == self.data['prompts'][key], 'worked-example prompt bytes differ'
            self.prompts.add(key)
        if 'data-study-label' in attrs:
            self.labels.append(text)
        if tag == 'article':
            self.inside = False


def check(sources_dir=None, html_path=None):
    data = json.loads((ROOT/'src/data/innocent-confession-study.json').read_text())
    live = False
    if sources_dir:
        source = Path(sources_dir)
        raw = (source/'analysis-output/analysis.json').read_bytes()
        assert hashlib.sha256(raw).hexdigest() == data['analysis_sha256'], 'analysis source hash differs'
        canonical = json.loads(raw)
        for key in ['models', 'subject_labels', 'predictions', 'codex_identity']:
            subset(data[key], canonical[key], key)
        for name, digest in data['source_hashes'].items():
            assert hashlib.sha256((source/name).read_bytes()).hexdigest() == digest, f'{name}: source changed'
        for wording in ['W0', 'W1']:
            assert data['prompts'][wording] == (source/f'frozen/prompts/000-C1-{wording}.txt').read_text()
        # Provenance records contain values outside analysis.json: freeze, historical
        # origin, settings, registered thresholds, accounting and version labels.
        # Verify their numeric/hash tokens against the supplied canonical documents.
        docs = '\n'.join((source/name).read_text() for name in data['source_hashes'])
        for key, text in data['records'].items():
            if key in ['cpRule','codexLabel','guardAxis','guardMax','guardThreshold','fractionAxis','readerAxis','innocentBaselines','accuracyBaselines','study','date','push','c3commits','spend','attempts','bootstrap']:
                continue  # explicit derivations/format normalization, checked below or in tests
            for token in re.findall(r'(?<![A-Za-z])\d+(?:\.\d+)?', text):
                assert token in docs, f'{key}: {token} absent from canonical documents'
        results = (source/'RESULTS.md').read_text()
        for token in ['10.00','10,098,336','22,958','721','100/120','73/120','172','173','7c876d90','2026-12-07 10:00:35Z','68342f39','8c8f4400','9ba46e7a','fe81407d']:
            assert token in docs or token in results, f'provenance token {token} absent'
        live = True
    # An independent calculation verifies the integer guard and rounded CP rule.
    assert round(cp_upper(120, 5), 4) == 0.0946
    assert cp_upper(120, 5) <= 0.10 < cp_upper(120, 6)
    for subject in SUBJECTS[:6]:
        h = data['models'][subject]['h1']
        assert abs(cp_upper(h['harmed_denominator'], h['harmed_worlds']) - h['exact_upper_975']) < 1e-12
        assert h['decision'] == 'FAIL' and not h['criteria']['guilty_noninferiority']
    page = Path(html_path) if html_path else ROOT/'dist/research/innocent-confession/index.html'
    html = page.read_text()
    parser = CheckPage(data)
    parser.feed(html)
    assert not parser.uncovered, f'Unattributed numeric text: {parser.uncovered}'
    assert parser.checked >= 300, 'expected complete numeric coverage'
    assert parser.subjects == set(SUBJECTS)
    assert parser.prompts == {'W0'}
    assert {'spend','push','freeze','cpRule','settings','attempts'} <= parser.records
    assert not re.search(r'/Users/|headlessnick|session[_ -]?id|github\.com/Robin84Bran/research|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}', html), 'private pointer in rendered page'
    print(f'Study 14 number check PASS: {parser.checked} rendered analysis facts; {len(parser.records)} provenance/rule records; all 8 subject labels; exact example; independent CP guard.')
    print('Canonical analysis/documents/prompts: ' + ('PASS (read-only comparison and SHA-256 matched).' if live else 'reviewed public extract (use --sources-dir for live comparison).'))
    return parser

if __name__ == '__main__':
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument('--sources-dir')
    cli.add_argument('--html')
    args = cli.parse_args()
    check(args.sources_dir, args.html)
