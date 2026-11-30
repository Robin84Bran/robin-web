"""Audit built sitemap pages without network access; duplicates count excess URLs."""
import argparse
from collections import defaultdict
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import xml.etree.ElementTree as ET
from urllib.parse import urlparse

class Metadata(HTMLParser):
    def __init__(self):
        super().__init__()
        self.data = {'title': '', 'desc': None, 'og_desc': None, 'lang': None, 'schemas': []}
        self.title = False
        self.ld = None
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'html': self.data['lang'] = attrs.get('lang')
        if tag == 'title': self.title = True
        if tag == 'meta':
            name = attrs.get('name') or attrs.get('property')
            if name == 'description': self.data['desc'] = attrs.get('content')
            if name == 'og:description': self.data['og_desc'] = attrs.get('content')
        if tag == 'script' and attrs.get('type') == 'application/ld+json': self.ld = ''
    def handle_endtag(self, tag):
        if tag == 'title': self.title = False
        if tag == 'script' and self.ld is not None:
            self.data['schemas'].append(json.loads(self.ld))
            self.ld = None
    def handle_data(self, data):
        if self.title: self.data['title'] += data
        if self.ld is not None: self.ld += data

def duplicate_summary(rows, field):
    groups = defaultdict(list)
    for row in rows: groups[row.get(field)].append(row['url'])
    duplicates = {key: urls for key, urls in groups.items() if len(urls) > 1}
    return {'groups': len(duplicates), 'excess_urls': sum(len(urls)-1 for urls in duplicates.values()), 'duplicates': duplicates}

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--dist', default='dist')
    parser.add_argument('--output', required=True)
    parser.add_argument('--check', action='store_true', help='Fail on duplicates, und diaries or invalid edition metadata')
    args = parser.parse_args()
    root = Path(args.dist)
    urls = sorted({node.text for p in root.glob('sitemap-*.xml') for node in ET.parse(p).getroot().iter() if node.tag.endswith('}loc') and node.text.endswith('/')})
    rows = []
    for url in urls:
        path = urlparse(url).path
        page = Metadata()
        page.feed((root / path.lstrip('/') / 'index.html').read_text())
        rows.append({'url': url, **page.data})
    summary = {field: duplicate_summary(rows, field) for field in ['title', 'desc']}
    summary['pages'] = len(rows)
    summary['und_diaries'] = [r['url'] for r in rows if '/meaning/diary/' in r['url'] and r['lang'] == 'und']
    failures = []
    editions = [r for r in rows if re.search(r'/ouroboros/\d{6}/\d{8}/(?:(?:actions/)?(?:(?:zh-hans|zh-hant|ja)/)?)$', r['url'])]
    for row in editions:
        desc = row['desc'] or ''
        limit = 155 if row['lang'] == 'en' else 80
        articles = [n for s in row['schemas'] for n in s.get('@graph', []) if n.get('@type') == 'Article']
        if not desc or len(desc) > limit or desc != row['og_desc'] or not articles or any(n.get('description') != desc for n in articles):
            failures.append(row['url'])
    summary['edition_pages'] = len(editions)
    summary['edition_metadata_failures'] = failures
    Path(args.output).write_text(json.dumps({'summary': summary, 'rows': rows}, ensure_ascii=False, indent=2) + '\n')
    print(json.dumps({k: ({a:b for a,b in v.items() if a != 'duplicates'} if isinstance(v, dict) else v) for k,v in summary.items()}, indent=2))
    if args.check and (failures or summary['und_diaries'] or summary['title']['groups'] or summary['desc']['groups']):
        raise SystemExit(1)
