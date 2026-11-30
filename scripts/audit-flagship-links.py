"""Count distinct inbound sitemap pages, excluding self-links, from a local build."""
import json
import sys
import subprocess
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin, urlparse
import xml.etree.ElementTree as ET

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.hrefs = []
        self.headings = []
        self.heading = None
        self.language = None
        self.contextual = []
        self.in_related = False
    def handle_starttag(self, tag, attrs):
        attrs_map = dict(attrs)
        if tag == 'html':
            self.language = attrs_map.get('lang')
        if tag in ['h1', 'h2', 'h3', 'h4', 'h5', 'h6']:
            self.heading = ''
        if tag == 'nav' and 'flagship-related' in attrs_map.get('class', '').split():
            self.in_related = True
        if tag == 'a' and self.in_related:
            self.contextual.append(attrs_map.get('href'))
        if tag == 'a':
            self.hrefs.extend(v for k, v in attrs if k == 'href' and v)

    def handle_data(self, data):
        if self.heading is not None:
            self.heading += data
    def handle_endtag(self, tag):
        if tag in ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] and self.heading is not None:
            self.headings.append(self.heading.strip())
            self.heading = None
        if tag == 'nav':
            self.in_related = False

origin = 'https://iamrobin.ai'
root = Path('dist')
ns = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
urls = {}
for sitemap in root.glob('sitemap-*.xml'):
    for item in ET.parse(sitemap).findall('s:url', ns):
        urls[item.findtext('s:loc', namespaces=ns)] = item.findtext('s:lastmod', namespaces=ns)
targets = ['/intelligence/aidc101/', '/intelligence/swarm-lab/']
inbound = {target: [] for target in targets}
english_contextual = []
for url in sorted(urls):
    path = urlparse(url).path
    html = root / path.lstrip('/') / 'index.html'
    parser = Links()
    parser.feed(html.read_text())
    if parser.language == 'en' and parser.contextual:
        english_contextual.append({'url': url, 'headings': parser.headings, 'targets': parser.contextual})
    links = {urlparse(urljoin(url, href))._replace(fragment='', query='').geturl() for href in parser.hrefs}
    for target in targets:
        if path != target and origin + target in links:
            inbound[target].append(path)
# Use the production matcher rather than a second regex implementation.
matched = subprocess.run(['node', '--input-type=module', '-e', """
import { flagshipHeadlines, flagshipLinks } from './src/lib/flagshipLinks.ts';
let input = ''; for await (const chunk of process.stdin) input += chunk;
const records = JSON.parse(input).map(record => ({url: record.url,
  matches: Object.fromEntries(record.targets.map(target => [target,
    flagshipHeadlines('', record.headings.map(h => '## ' + h).join('\\n'))
      .filter(headline => flagshipLinks([headline]).some(link => link.path === target))]))}));
if (records.some(record => Object.values(record.matches).some(headlines => !headlines.length)))
  throw new Error('Contextual link has no matching rendered headline');
console.log(JSON.stringify(records));
"""], input=json.dumps(english_contextual), text=True, capture_output=True, check=True)
result = {'english_contextual_matches': json.loads(matched.stdout), 'sitemap_pages': len(urls), 'counts': {k: len(v) for k, v in inbound.items()}, 'inbound': inbound,
          'lastmod_count': sum(v is not None for v in urls.values()),
          'distinct_lastmod': sorted({v for v in urls.values() if v}),
          'lastmod': urls}
Path(sys.argv[1]).write_text(json.dumps(result, indent=2) + '\n')
print(json.dumps({k: v for k, v in result.items() if k not in ['inbound', 'lastmod', 'distinct_lastmod', 'english_contextual_matches']}, indent=2))
