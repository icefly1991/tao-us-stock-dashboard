import copy
import json
import unittest
from datetime import date, timedelta
from pathlib import Path
from research_governance import build_governance, distress_summary


class GovernanceTests(unittest.TestCase):
    def setUp(self):
        self.coverage = json.loads(Path('scripts/governance_coverage.json').read_text(encoding='utf-8'))
        self.events = json.loads(Path('scripts/governance_events.json').read_text(encoding='utf-8'))
        self.members = {r['code'] for r in self.coverage['rows']}
        self.events['overrides'] = {code: items for code, items in self.events['overrides'].items() if code in self.members}

    def test_evidence_required_no_keyword_only_accusations(self):
        for error in ['date', 'member', 'source', 'duplicate_source', 'future', 'taxonomy']:
            events = copy.deepcopy(self.events)
            event = events['overrides']['SMCI'][0]
            if error == 'date': events['reviewed_at'] = '2020-01-01'
            if error == 'member': events['overrides']['MISSING'] = [event]
            if error == 'source': event['sources'] = []
            if error == 'duplicate_source': event['sources'] += [event['sources'][0]]
            if error == 'future': event['disclosed_at'] = '2099-01-01'
            if error == 'taxonomy': event['legal_status'] = 'guilty_by_keyword'
            with self.assertRaises(ValueError): build_governance(self.coverage, events, self.members)

    def test_complete_unique_coverage(self):
        for coverage in [{**self.coverage, 'rows': self.coverage['rows'][:-1]}, {**self.coverage, 'rows': self.coverage['rows']+[self.coverage['rows'][0]]}]:
            with self.assertRaises(ValueError): build_governance(coverage, self.events, self.members)

    def test_person_company_and_resolved_events_stay_distinct(self):
        result = build_governance(self.coverage, self.events, self.members)
        rows = {r['code']: r for r in result['rows']}
        criminal = next(e for e in rows['SMCI']['events'] if e['kind'] == 'management')
        self.assertEqual(criminal['legal_status'], 'charged')
        self.assertIn('公司不是', criminal['detail'])
        self.assertIn('内部调查结论不替代司法结论', criminal['detail'])
        historical = next(e for e in rows['CVNA']['events'] if e['kind'] == 'controller')
        self.assertEqual(historical['state'], 'historical')
        self.assertTrue(all(e['state'] == 'resolved' for e in rows['TTAN']['events']))
        self.assertEqual(rows['IREN']['events'], [])
        self.assertEqual(rows['IREN']['coverage'], 'screened')
        self.assertEqual(rows['IBIT']['coverage'], 'not_applicable')
        self.assertTrue(all(e['review_due_at'] == (date.fromisoformat(row.get('reviewed_at', self.coverage['reviewed_at'])) + timedelta(days=30)).isoformat()
                            for row in rows.values() for e in row['events'] if e['state'] == 'current'))
        investigation = next(e for e in rows['CVNA']['events'] if e['kind'] == 'enforcement')
        self.assertEqual(investigation['state'], 'resolved')
        self.assertEqual(rows['IONQ']['events'][0]['kind'], 'controls')

    def test_partial_review_scope_cannot_renew_other_companies(self):
        self.assertEqual(set(self.events['reviewed_codes']), self.members)
        for reviewed in [list(self.members)[:-1], list(self.members) + ['HUBG'], list(self.members) + [next(iter(self.members))]]:
            with self.assertRaises(ValueError):
                build_governance(self.coverage, {**self.events, 'reviewed_codes': reviewed}, self.members)

    def test_mixed_review_dates_do_not_renew_previous_company_or_hide_controls(self):
        rows = {r['code']: r for r in build_governance(self.coverage, self.events, self.members)['rows']}
        self.assertEqual(rows['SMCI']['reviewed_at'], '2026-11-06')
        self.assertEqual(rows['ADBE']['reviewed_at'], '2026-12-05')
        self.assertEqual(rows['ACN']['reviewed_at'], '2026-12-08')
        self.assertTrue(all(e['review_due_at'] == '2026-12-06' for e in rows['SMCI']['events'] if e['state'] == 'current'))
        self.assertNotIn('MPWR', rows)
        archive = json.loads(Path('docs/reviews/2026-12-08-quality-removed-history.json').read_text(encoding='utf-8'))
        self.assertEqual(archive['research']['governance_events']['MPWR'][0]['legal_status'], 'disclosed')
        self.assertEqual(next(r for r in archive['research']['scripts/governance_coverage.json'] if r['code'] == 'MPWR')['reviewed_at'], '2026-12-05')
        invalid = copy.deepcopy(self.coverage)
        invalid['rows'][0]['reviewed_at'] = '2099-01-01'
        with self.assertRaisesRegex(ValueError, 'batch date'):
            build_governance(invalid, self.events, self.members)

    def test_survival_risk_not_inferred_from_criminal_or_controls_severity(self):
        rows = {r['code']: r for r in build_governance(self.coverage, self.events, self.members)['rows']}
        for code in ['RZLV']:
            self.assertEqual(rows[code]['distress']['level'], 'major')
        for code in ['GEMI']:
            self.assertEqual(rows[code]['distress']['level'], 'watch')
        for code in ['SMCI', 'CVNA', 'IMSR', 'IREN', 'MCD', 'TTAN']:
            self.assertEqual(rows[code]['distress']['level'], 'not_flagged')
        self.assertEqual(rows['IBIT']['distress']['level'], 'not_applicable')

    def test_resolved_signals_and_missing_coverage(self):
        self.assertEqual(distress_summary('unavailable', [])['level'], 'unknown')
        events = [{'state': 'resolved', 'distress': 'major', 'label': 'Resolved default'}]
        self.assertEqual(distress_summary('screened', events)['level'], 'not_flagged')
        events.append({'state': 'current', 'distress': 'watch', 'label': 'Funding dependency'})
        self.assertEqual(distress_summary('targeted', events), {'level': 'watch', 'reasons': ['Funding dependency']})

    def test_distress_classification_requires_relevant_evidence(self):
        events = copy.deepcopy(self.events)
        events['overrides']['SMCI'][0]['distress'] = 'major'
        with self.assertRaises(ValueError):
            build_governance(self.coverage, events, self.members)
