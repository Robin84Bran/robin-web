import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

SPEC = importlib.util.spec_from_file_location('teddy', Path(__file__).parents[1] / 'bin/teddy_editorial.py')
m = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(m)


class TeddyIntegrityTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name)
        self.run = self.root / 'run'
        self.original = self.root / 'draft.md'
        self.original.write_text('# A question worth following\n\nTeddy keeps the ending open.\n')
        self.facts = self.root / 'facts.md'
        self.facts.write_text('Independently checked public facts and links.\n')
        self.source = self.root / 'source.json'
        self.source.write_text(json.dumps({'author': m.AUTHOR, 'kind': 'github-pr',
            'reference': 'https://github.com/example/repo/pull/1', 'retrievedAt': '2026-12-06',
            'original_sha256': m.digest(self.original.read_bytes())}))
        self.audit = self.root / 'audit.json'
        self.review = {'reviewer': 'Codex', 'verdict': 'PASS', 'material_errors': [],
            'background_complete': True, 'sources_checked': ['https://example.org/source'],
            'article_sha256': m.digest(m.body(self.original.read_text()).encode()),
            'facts_sha256': m.digest(self.facts.read_bytes()),
            'translation_review': {'zh-hans': 'PASS', 'zh-hant': 'PASS', 'ja': 'PASS'}}
        self.audit.write_text(json.dumps(self.review))

    def capture(self):
        return m.capture(self.run, '2026-12-06', self.original, self.facts, self.source, self.audit)

    def test_original_passes_and_frontmatter_can_change(self):
        self.capture()
        public = self.root / 'article.md'
        public.write_text('---\ntitle: Page metadata\n---\n' + self.original.read_text())
        self.assertTrue(m.check(self.run, '2026-12-06', public)['ok'])

    def test_technical_rewrite_fails(self):
        self.capture()
        public = self.root / 'article.md'
        public.write_text('A technical agent supplied a replacement ending.')
        with self.assertRaisesRegex(ValueError, 'Approved Teddy body changed'):
            m.check(self.run, '2026-12-06', public)

    def test_facts_cannot_change_after_review(self):
        self.capture()
        (self.run / 'facts.md').write_text('A different price and date.')
        with self.assertRaisesRegex(ValueError, 'Changed editorial evidence'):
            m.check(self.run, '2026-12-06')

    def test_audit_for_different_manuscript_fails(self):
        self.review['article_sha256'] = '0' * 64
        self.audit.write_text(json.dumps(self.review))
        with self.assertRaisesRegex(ValueError, 'exact manuscript'):
            self.capture()

    def test_material_error_holds_release(self):
        self.review['material_errors'] = ['Wrong date']
        self.audit.write_text(json.dumps(self.review))
        with self.assertRaisesRegex(ValueError, 'Separate factual'):
            self.capture()

    def test_missing_translation_review_holds(self):
        self.review['translation_review'].pop('ja')
        self.audit.write_text(json.dumps(self.review))
        with self.assertRaisesRegex(ValueError, 'All three translations'):
            self.capture()

    def test_native_agent_cannot_be_relabelled_teddy(self):
        source = json.loads(self.source.read_text())
        source['kind'] = 'native-codex'
        self.source.write_text(json.dumps(source))
        with self.assertRaisesRegex(ValueError, 'Actual Teddy Chat'):
            self.capture()

    def test_duplicate_registration_does_not_overwrite(self):
        self.capture()
        with self.assertRaisesRegex(ValueError, 'Preserve existing run'):
            self.capture()

    def test_wrong_edition_fails(self):
        self.capture()
        with self.assertRaisesRegex(ValueError, 'Wrong edition'):
            m.check(self.run, '2026-12-07')


if __name__ == '__main__':
    unittest.main()
