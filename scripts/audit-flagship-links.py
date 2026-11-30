"""Count distinct inbound sitemap pages, excluding self-links, from a local build."""
import json
import sys
from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urljoin, urlparse
import xml.etree.ElementTree as ET

class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.hrefs = []
    def handle_starttag(self, tag, attrs):
        if tag == 'a':
            self.hrefs.extend(v for k, v in attrs if k == 'href' and v)

origin = 'https://iamrobin.ai'
root = Path('dist')
ns = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
urls = {}
for sitemap in root.glob('sitemap-*.xml'):
    for item in ET.parse(sitemap).findall('s:url', ns):
        urls[item.findtext('s:loc', namespaces=ns)] = item.findtext('s:lastmod', namespaces=ns)
targets = ['/intelligence/aidc101/', '/intelligence/swarm-lab/']
inbound = {target: [] for target in targets}
for url in sorted(urls):
    path = urlparse(url).path
    html = root / path.lstrip('/') / 'index.html'
    parser = Links()
    parser.feed(html.read_text())
    links = {urlparse(urljoin(url, href))._replace(fragment='', query='').geturl() for href in parser.hrefs}
    for target in targets:
        if path != target and origin + target in links:
            inbound[target].append(path)
result = {'sitemap_pages': len(urls), 'counts': {k: len(v) for k, v in inbound.items()}, 'inbound': inbound,
          'lastmod_count': sum(v is not None for v in urls.values()),
          'distinct_lastmod': sorted({v for v in urls.values() if v}),
          'lastmod': urls}
Path(sys.argv[1]).write_text(json.dumps(result, indent=2) + '\n')
print(json.dumps({k: v for k, v in result.items() if k not in ['inbound', 'lastmod', 'distinct_lastmod']}, indent=2))
