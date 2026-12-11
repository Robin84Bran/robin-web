import importlib.util
import json
import stat
import tempfile
import unittest
from pathlib import Path

SPEC = importlib.util.spec_from_file_location('broker', Path(__file__).parents[1] / 'bin/teddy_broker.py')
broker = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(broker)


class TeddyBrokerTests(unittest.TestCase):
    def setUp(self):
        storage = tempfile.TemporaryDirectory()
        self.addCleanup(storage.cleanup)
        self.root = Path(storage.name) / 'daily_briefing'
        self.key = 'ouroboros-20261207-action-signal-5-r1'
        self.thread = 'test-chat'
        self.folder, day, lane = broker.location(self.root, self.key)
        broker.prepare(self.folder, self.key, day, lane, 'Write a complete article.', 'One verified fact.')
        self.prompt = (self.folder / 'prompt.md').read_text()

    def reply(self, text='# A story\n\nThe evidence holds.', *, prompt=None, status='completed', truncated=False):
        payload = {'thread': {'id': self.thread}, 'turns': [{'id': 'test-turn', 'status': status, 'items': [
            {'type': 'userMessage', 'content': [{'type': 'text', 'text': prompt or self.prompt}]},
            {'type': 'agentMessage', 'id': 'test-reply', 'text': text, 'truncated': truncated},
        ]}]}
        return {'maxOutputCharsPerItem': 20000, 'response': {'content': [
            {'type': 'text', 'text': json.dumps(payload)}
        ]}}

    def test_crash_after_reservation_cannot_resend(self):
        self.assertEqual(broker.reserve(self.folder, self.key, self.thread)['prompt'], self.prompt)
        self.assertEqual(broker.reserve(self.folder, self.key, self.thread)['status'], 'RECONCILE')

    def test_the_exact_completed_reply_is_reused_verbatim(self):
        original = '# A story\n\nLine with a deliberate escape\\.'
        evidence = self.reply(text=original)
        self.assertEqual(broker.capture(self.folder, self.key, self.thread, evidence)['status'], 'COMPLETE')
        response = self.folder / 'response.md'
        self.assertEqual(response.read_bytes(), original.encode())
        self.assertEqual(stat.S_IMODE(response.stat().st_mode), 0o600)
        self.assertEqual(broker.outstanding(self.root, '2026-12-07'), [])
        self.assertEqual(broker.reserve(self.folder, self.key, self.thread)['status'], 'COMPLETE')

    def test_wrong_request_incomplete_and_clipped_replies_do_not_write(self):
        for evidence in [self.reply(prompt='An unrelated request'), self.reply(status='inProgress'),
                         self.reply(truncated=True), self.reply(text='# A story\n' + 'a' * 19990)]:
            with self.assertRaises(ValueError):
                broker.capture(self.folder, self.key, self.thread, evidence)
        self.assertFalse((self.folder / 'response.md').exists())

    def test_both_lanes_and_done_skip(self):
        key = 'ouroboros-20261207-special-signal-6-r1'
        folder, day, lane = broker.location(self.root, key)
        broker.prepare(folder, key, day, lane, 'Write a Special.', 'A second verified fact.')
        self.assertEqual(len(broker.outstanding(self.root, day)), 2)
        broker.save(self.root / '202612/20261207/publish-state.json', {'actionItem': {'status': 'DONE'}})
        self.assertEqual([p['lane'] for p in broker.outstanding(self.root, day)], ['special-signal-6'])

    def test_fresh_action_and_special_use_the_same_short_willow_default(self):
        for name in ('action-signal-5', 'special-signal-6'):
            with self.subTest(lane=name):
                key = f'ouroboros-20261212-{name}-r1'
                folder, day, lane = broker.location(self.root, key)
                result = broker.prepare(folder, key, day, lane, None, 'Verified facts.')
                prompt = (folder / 'prompt.md').read_text()
                expected = f'Private request ID: {key}\nEdition: {day} HKT\n\n'
                self.assertEqual(prompt, expected + broker.DEFAULT_ARTICLE_REQUEST + '\n\nVerified facts.')
                self.assertIn('Operation Willow Editorial Skill v1.1', prompt)
                self.assertIn('500–3,000 English words', prompt)
                self.assertEqual(broker.prepare(folder, key, day, lane, None, 'Verified facts.'), result)

    def test_default_does_not_replace_a_frozen_packet_or_supply_a_revision(self):
        folder, day, lane = broker.location(self.root, self.key)
        with self.assertRaisesRegex(ValueError, 'Use a new revision'):
            broker.prepare(folder, self.key, day, lane, None, 'One verified fact.')
        self.assertEqual((folder / 'prompt.md').read_text(), self.prompt)
        key = self.key[:-1] + '2'
        folder, day, lane = broker.location(self.root, key)
        with self.assertRaisesRegex(ValueError, 'explicit request'):
            broker.prepare(folder, key, day, lane, None, 'One verified fact.')
        revise = 'Correct only the measurement attribution.'
        broker.prepare(folder, key, day, lane, revise, 'One verified fact.')
        self.assertIn(revise, (folder / 'prompt.md').read_text())
