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

    def test_chat_formatting_preserves_reviewed_prose_and_link_destination(self):
        original = ('# A question worth following\n\n'
                    'The evidence still matters **here**\\.\n\n'
                    '- \ue200url\ue202Decision records\ue202https://example.org/source\ue201\\.')
        formatted = ('# A question worth following\n\n'
                     'The evidence still matters **here**.\n\n'
                     '- [Decision records](https://example.org/source).')
        self.original.write_text(original)
        source = json.loads(self.source.read_text())
        source.update(kind='chatgpt-response', reference='fixture-chat-response',
                      original_sha256=m.digest(self.original.read_bytes()),
                      publicationNormalization={
                          'kind': 'chat-ui-markdown-normalization-v1',
                          'originalBodySha256': m.digest(original.encode()),
                          'publishedBodySha256': m.digest(formatted.encode()),
                          'transformCounts': {'rich_link_tokens': 1, 'escaped_terminal_periods': 2},
                      })
        self.source.write_text(json.dumps(source))
        self.review['article_sha256'] = m.digest(original.encode())
        self.audit.write_text(json.dumps(self.review))
        self.capture()
        public = self.root / 'article.md'
        public.write_text(formatted)
        self.assertTrue(m.check(self.run, '2026-12-06', public)['ok'])
        self.assertEqual((self.run / 'original.md').read_text(), original)
        for changed in [formatted.replace('still matters', 'settles the question'),
                        formatted.replace('example.org/source', 'example.org/other')]:
            public.write_text(changed)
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

    def api_source(self):
        source = json.loads(self.source.read_text())
        source.update(author=m.API_AUTHOR, kind='openai-api-response', requestedModel='chat-latest',
            pendingRequestReconciled=True,
            fallbackAttempts=[{'route': route, 'reason': 'Unit test fixture: unavailable', 'timestamp': '2026-12-07'} for route in ('direct-chat', 'safari')],
            response={'id': 'fixture-response-not-a-real-call', 'model': 'fixture-chat-model', 'status': 'completed',
                'output': [{'type': 'message', 'role': 'assistant', 'content': [{'type': 'output_text', 'text': self.original.read_text()}]}]})
        self.source.write_text(json.dumps(source))

    def test_authorized_api_fixture_keeps_distinct_identity(self):
        self.api_source()
        self.assertEqual(self.capture()['author'], m.API_AUTHOR)

    def test_api_body_cannot_be_rewritten(self):
        self.api_source()
        source = json.loads(self.source.read_text())
        source['response']['output'][0]['content'][0]['text'] = 'A different response.'
        self.source.write_text(json.dumps(source))
        with self.assertRaisesRegex(ValueError, 'completed chat-latest'):
            self.capture()

    def test_unreconciled_request_does_not_trigger_api_fallback(self):
        self.api_source()
        source = json.loads(self.source.read_text())
        source['pendingRequestReconciled'] = False
        self.source.write_text(json.dumps(source))
        with self.assertRaisesRegex(ValueError, 'reconciled fallback'):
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
