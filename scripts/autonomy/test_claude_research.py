"""Offline regression checks: no model generation, login or network calls."""
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile
import unittest
from datetime import datetime
from types import SimpleNamespace
from unittest.mock import patch
from zoneinfo import ZoneInfo

import claude_research as cr
from research_handoff import due_research, fingerprint
from workflow import Workflow, atomic, read


class ClaudeResearchTest(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.root = Path(self.temp.name)
        self.now = datetime(2026, 11, 30, 12, tzinfo=ZoneInfo('Asia/Hong_Kong'))
        self.parent = {'kind': 'intelligence', 'status': 'COMPLETE',
                       'verifiedAt': self.now.isoformat(), 'receiptSha256': 'a' * 64,
                       'receipt': {'commit': 'b' * 40, 'routes': ['/intelligence/new-question/'],
                                   'gates': dict.fromkeys(('tests', 'seo', 'mobile', 'githubVerify', 'cloudflare'), True)}}
        self.jobs = {'intelligence:2026-W49': self.parent}
        self.job = due_research(self.jobs, self.now)[0]
        self.job['status'] = 'RUNNING'
        self.jobs[self.job['id']] = self.job
        atomic(self.root / 'autonomy/runtime/jobs.json', {'version': 1, 'jobs': self.jobs})
        self.flow = Workflow(self.root)
        self.folder = self.flow.folder(self.job['id'])
        self.folder.mkdir(parents=True)
        self.packet = self.folder / 'agenda.txt'
        self.packet.write_text('Source evidence and scientific question. ' * 10)
        self.calls = []
        self.model = cr.MODEL
        self.timeout = False
        self.authenticated = True

    def tearDown(self):
        self.temp.cleanup()

    def run_cli(self, command, **kwargs):
        if command[1:] == ['auth', 'status']:
            return SimpleNamespace(returncode=0, stdout=json.dumps({
                'loggedIn': self.authenticated, 'authMethod': 'claude.ai',
                'subscriptionType': 'pro', 'apiProvider': 'firstParty'}))
        self.calls.append(command)
        if self.timeout:
            raise subprocess.TimeoutExpired(command, 600)
        data = {'modelUsage': {self.model: {}}, 'structured_output': {
            'decision': 'CONTINUE', 'review': 'Fixture only. ' * 20, 'nextActions': ['Test the question.']}}
        kwargs['stdout'].write(json.dumps(data))
        return SimpleNamespace(returncode=0)

    def review(self, **kwargs):
        return cr.review(self.root, self.job['id'], 'agenda', self.packet,
                         binary='/fixture/claude', run=self.run_cli, **kwargs)

    def test_new_jobs_use_claude_older_and_complete_jobs_stay_unchanged(self):
        self.assertEqual(self.job['phase'], cr.PHASE)
        self.assertEqual(due_research(self.jobs, self.now), [])
        historical = self.now.replace(day=16)
        self.assertEqual(due_research({'intelligence:2026-W49': self.parent}, historical)[0]['phase'],
                         'PRIVATE_RESEARCH_KICKOFF')

    def test_signed_out_sends_nothing_then_known_not_sent_can_resume(self):
        self.authenticated = False
        self.assertEqual(self.review()['status'], 'NOT_SENT')
        self.assertEqual(self.calls, [])
        self.authenticated = True
        self.assertEqual(self.review()['status'], 'COMPLETE')
        self.assertEqual(len(self.calls), 1)

    def test_public_page_voice_applies_to_new_jobs_and_preserves_legacy_prompts(self):
        self.job['date'] = '2026-12-03'
        atomic(self.root / 'autonomy/runtime/jobs.json', {'version': 1, 'jobs': self.jobs})
        cr.review(self.root, self.job['id'], 'page', self.packet,
                  binary='/fixture/claude', run=self.run_cli)
        current = (self.folder / 'claude-page-r1/prompt.txt').read_text()
        self.assertIn('PUBLIC PAGE VOICE', current)
        self.assertIn('inspiring, positive, sharp and elegant', current)
        self.assertIn('otherwise HOLD', current)
        self.job['date'] = '2026-12-02'
        atomic(self.root / 'autonomy/runtime/jobs.json', {'version': 1, 'jobs': self.jobs})
        cr.review(self.root, self.job['id'], 'page', self.packet, round_number=2,
                  binary='/fixture/claude', run=self.run_cli)
        historical = (self.folder / 'claude-page-r2/prompt.txt').read_text()
        self.assertNotIn('PUBLIC PAGE VOICE', historical)

    def test_api_auth_and_wrong_provider_never_pass_subscription_gate(self):
        def run(command, **kwargs):
            return SimpleNamespace(returncode=0, stdout=json.dumps({
                'loggedIn': True, 'authMethod': 'api_key', 'subscriptionType': 'pro', 'apiProvider': 'firstParty'}))
        self.assertFalse(cr.health('/fixture', run)['ready'])

    def test_actual_model_pin_and_no_tools(self):
        self.assertEqual(self.review()['actualModel'], 'claude-opus-5-5')
        command = self.calls[0]
        self.assertEqual(command[command.index('--tools') + 1], '')
        self.assertIn('--safe-mode', command)
        self.assertIn('--strict-mcp-config', command)
        self.assertIn('--no-chrome', command)
        self.assertNotIn('--dangerously-skip-permissions', command)

    def test_unknown_timeout_and_wrong_model_cannot_be_resent(self):
        self.timeout = True
        self.assertEqual(self.review()['status'], 'UNKNOWN')
        before = len(self.calls)
        for next_round in (1, 2, 3):
            with self.assertRaisesRegex(ValueError, 'reconciliation'):
                self.review(round_number=next_round)
        self.assertEqual(len(self.calls), before)

    def test_wrong_returned_model_is_unknown_not_a_successful_fallback(self):
        self.model = 'wrong-model'
        self.assertEqual(self.review()['status'], 'UNKNOWN')
        with self.assertRaisesRegex(ValueError, 'reconciliation'):
            self.review()
        self.assertEqual(len(self.calls), 1)

    def test_completed_call_reused_changed_packet_not_overwritten(self):
        original = self.review()
        self.assertEqual(self.review(), original)
        self.assertEqual(len(self.calls), 1)
        self.packet.write_text('Changed input. ' * 40)
        with self.assertRaisesRegex(ValueError, 'new round'):
            self.review()

    def test_missing_claim_wrong_source_and_outside_packet_are_rejected(self):
        outside = self.root / 'outside.txt'
        outside.write_text('Outside. ' * 20)
        with self.assertRaisesRegex(ValueError, 'private job folder'):
            cr.review(self.root, self.job['id'], 'agenda', outside)
        self.jobs['intelligence:2026-W49']['receipt']['commit'] = 'c' * 40
        atomic(self.flow.path, {'version': 1, 'jobs': self.jobs})
        with self.assertRaisesRegex(ValueError, 'source-bound'):
            self.review()
        self.assertEqual(self.calls, [])

    def test_new_research_job_cannot_finish_as_only_a_kickoff(self):
        kickoff = self.folder / 'kickoff.md'
        from research_handoff import REQUIRED_SECTIONS
        kickoff.write_text('https://iamrobin.ai/intelligence/new-question/\n' +
                           '\n'.join('## ' + x + '\n' + 'Evidence. ' * 20 for x in REQUIRED_SECTIONS))
        receipt = self.folder / 'finish.json'
        atomic(receipt, {'jobId': self.job['id'], 'kind': 'research',
                         'sourceReceiptSha256': self.job['sourceReceiptSha256'],
                         'packetPath': str(kickoff), 'packetSha256': cr.digest(kickoff.read_bytes())})
        with self.assertRaisesRegex(ValueError, 'Claude review required'):
            self.flow.finish(self.job['id'], receipt)
        self.assertEqual(read(self.flow.path, {})['jobs'][self.job['id']]['status'], 'RUNNING')

    def test_unavailable_claude_does_not_launch_codex_research_solo(self):
        with patch('workflow.claude_health', return_value={'ready': False, 'reason': 'LOGIN_REQUIRED'}), \
             patch('workflow.notify_research'), patch('workflow.subprocess.run') as launch:
            self.flow.worker(self.job['id'])
        launch.assert_not_called()
        self.assertEqual(read(self.flow.path, {})['jobs'][self.job['id']]['reason'], 'LOGIN_REQUIRED')

    def test_old_in_memory_planner_adopts_new_phase_without_bot_restart(self):
        with self.flow.locked() as state:
            state['jobs'][self.job['id']]['phase'] = 'PRIVATE_RESEARCH_KICKOFF'
        with patch('workflow.claude_health', return_value={'ready': False, 'reason': 'LOGIN_REQUIRED'}), \
             patch('workflow.notify_research'), patch('workflow.subprocess.run') as launch:
            self.flow.worker(self.job['id'])
        launch.assert_not_called()
        self.assertEqual(read(self.flow.path, {})['jobs'][self.job['id']]['phase'], cr.PHASE)

    def test_api_credentials_are_excluded_from_child_environment(self):
        with patch.dict('os.environ', {'ANTHROPIC_API_KEY': 'fixture', 'CLAUDE_CODE_OAUTH_TOKEN': 'fixture'}):
            self.assertNotIn('ANTHROPIC_API_KEY', cr.environment())
            self.assertNotIn('CLAUDE_CODE_OAUTH_TOKEN', cr.environment())

    def test_full_research_finish_requires_real_review_bytes_budget_and_live_links(self):
        from research_handoff import REQUIRED_SECTIONS
        kickoff = self.folder / 'kickoff.md'
        game, study, kid = '/intelligence/new-question/', '/research/new-question/', '/research/kid-edition/#new-question'
        kickoff.write_text('https://iamrobin.ai' + game + '\n' +
                           '\n'.join('## ' + x + '\n' + 'Evidence. ' * 20 for x in REQUIRED_SECTIONS))
        reviews = {}
        for stage, decision in {'agenda': 'CONTINUE', 'protocol': 'AGREED', 'results': 'ACCEPTED', 'page': 'ACCEPTED'}.items():
            folder = self.folder / ('fixture-' + stage)
            folder.mkdir()
            packet = folder / 'packet.txt'
            packet.write_text('Fictional test fixture, never a real model review. ' * 10)
            response = folder / 'response.json'
            response.write_text(json.dumps({'modelUsage': {cr.MODEL: {}}, 'structured_output': {'decision': decision}}))
            path = folder / 'receipt.json'
            atomic(path, {'status': 'COMPLETE', 'stage': stage, 'actualModel': cr.MODEL,
                          'sourceReceiptSha256': self.job['sourceReceiptSha256'], 'decision': decision,
                          'packetPath': str(packet), 'packetSha256': cr.digest(packet.read_bytes()),
                          'responseSha256': cr.digest(response.read_bytes())})
            reviews[stage] = {'path': str(path), 'sha256': cr.digest(path.read_bytes())}
        links = f'<a href="{game}">Play</a><a href="{kid}">Kid</a><a href="{study}">Study</a>'
        pages = {'/intelligence/': links, '/research/': links,
                 '/research/kid-edition/': f'<article id="new-question">{links}</article>',
                 game: f'<nav data-learning-path="new-question">{links}</nav>', study: links}
        pages = {r: 'https://iamrobin.ai' + r + ' application/ld+json ' + h for r, h in pages.items()}
        receipt = {'jobId': self.job['id'], 'kind': 'research',
                   'sourceReceiptSha256': self.job['sourceReceiptSha256'], 'packetPath': str(kickoff),
                   'packetSha256': cr.digest(kickoff.read_bytes()), 'claudeReviews': reviews,
                   'builderAgreement': 'AGREED', 'freshCloneRebuild': True, 'researchSpendUsd': 4.0,
                   'commit': 'c' * 40, 'routes': list(pages),
                   'assets': [{'path': 'public/new-question/results.json', 'sha256': cr.digest(b'fixture-results')}],
                   'gates': dict.fromkeys(('tests', 'seo', 'mobile', 'githubVerify', 'cloudflare', 'learningPaths'), True),
                   'learningPath': {'experimentId': 'new-question', 'studyRoute': study}}
        path = self.folder / 'finish.json'
        def fetch(url):
            return b'fixture-results' if url.endswith('results.json') else pages[url.removeprefix('https://iamrobin.ai')].encode()
        for invalid in (float('nan'), 41, -1, True):
            receipt['researchSpendUsd'] = invalid
            atomic(path, receipt)
            with self.assertRaisesRegex(ValueError, 'USD 40'):
                self.flow.finish(self.job['id'], path, fetch=fetch)
        receipt['researchSpendUsd'] = 4.0
        atomic(path, receipt)
        original = pages[study]
        pages[study] = 'https://iamrobin.ai' + study + ' application/ld+json No game return link'
        with self.assertRaisesRegex(ValueError, 'return link'):
            self.flow.finish(self.job['id'], path, fetch=fetch)
        pages[study] = original
        self.assertEqual(self.flow.finish(self.job['id'], path, fetch=fetch)['status'], 'COMPLETE')

        # Byte changes to a genuine receipt's original response cannot pass as acceptance.
        response = Path(reviews['results']['path']).parent / 'response.json'
        response.write_text('{}')
        with self.assertRaisesRegex(ValueError, 'provenance incomplete'):
            cr.validate_reviews(self.job, receipt, self.flow.runtime)


if __name__ == '__main__':
    unittest.main()
