import copy
import csv
import json
import re
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from data_pipeline.config import load_watchlist, STOCK_LIST_FILE
from data_pipeline.sector_etf import _load_review
from data_pipeline.indicators import calculate_quality_value
from datetime import date


class QualityPolicyTests(unittest.TestCase):
    def test_current_ratings_match_user_table_and_final_codes_exactly(self):
        text=Path('docs/reviews/2026-12-09-quality-user-framework.md').read_text(encoding='utf-8')
        section=text.split('1. 企业软件及IT服务',1)[1].split('三、相比上一版',1)[0]
        expected={cells[0]:cells[2] for line in section.splitlines() if len(cells:=line.split('\t'))==4 and re.fullmatch(r'[A-Z]+(?:\.[A-Z])?',cells[0]) and cells[2] in ['S','A','B']}
        codes=set(re.findall(r'\b[A-Z]+(?:\.[A-Z])?\b',text.split(' 复制全部',1)[1].split('七、',1)[0]))
        items=load_watchlist(STOCK_LIST_FILE)
        actual={r.code:r.quality_rating for r in items if r.quality}
        self.assertEqual(actual,expected)
        self.assertEqual(set(actual),codes)
        self.assertEqual(len(actual),100)
        self.assertEqual({c for c,r in actual.items() if r=='B'},set('PYPL TXN MU TSLA LULU ULTA HOOD'.split()))
        self.assertEqual(next(r for r in items if r.code=='BRK.B').symbol,'BRK-B')
        self.assertEqual(next(r for r in items if r.code=='ONON').quality,False)

    def test_new_rating_dates_do_not_renew_retained_financial_inputs_or_models(self):
        rows=json.loads(Path('scripts/quality_value_inputs.json').read_text(encoding='utf-8'))['rows']
        added={'BRK.B','GWW','HOOD','MU','NVDA','TSLA'}
        for r in rows:
            self.assertEqual(r['reviewed_at'],'2026-12-09' if r['code'] in added else '2026-12-08')
        valuations={r['code']:r for r in json.loads(Path('public/data/valuation-scenarios.json').read_text())['rows']}
        self.assertEqual(valuations['MSFT']['valued_at'],'2026-11-06')
        self.assertEqual(valuations['ADBE']['valued_at'],'2026-12-05')
        self.assertEqual(valuations['GWW']['valued_at'],'2026-12-09')
        self.assertTrue(all(r.quality_rating_reviewed_at=='2026-12-09' for r in load_watchlist(STOCK_LIST_FILE) if r.quality))

    def test_current_csv_rejects_c_old_mixed_rating_and_bad_dates(self):
        header='code,name,symbol,asset_type,watchlist,quality,quality_rating,quality_rating_reviewed_at,quality_class\n'
        for rating,day,legacy in [('C','2026-12-09',''),('S','2026-02-30',''),('S','2099-01-01',''),('S','2026-12-09','Q'),('','2026-12-09','')]:
            with tempfile.TemporaryDirectory() as directory:
                path=Path(directory)/'input.csv';path.write_text(header+f'X,Test,X,stock,,quality,{rating},{day},{legacy}\n')
                with self.assertRaises(RuntimeError):load_watchlist(path)

    def test_policy_and_report_are_versioned_and_do_not_grade_prices(self):
        policy=json.loads(Path('scripts/quality_pool_policy.json').read_text(encoding='utf-8'))
        metadata=json.loads(Path('public/data/quality-review.json').read_text())
        report=json.loads(Path('docs/reviews/2026-12-09-quality-pool.json').read_text(encoding='utf-8'))
        self.assertEqual(metadata['policy_version'],policy['version'])
        self.assertEqual(report['policy_version'],policy['version'])
        self.assertEqual(metadata['standards_report'],'reports/quality-pool-policy.html')
        self.assertEqual([r['id'] for r in policy['ratings'] if r['eligible']],['S','A','B'])
        self.assertEqual(policy['trade_rating_mode'],'separate_metrics_no_automatic_rating')
        self.assertEqual(len(set(report['priority_research'])),30)
        self.assertEqual(report['rating_counts'],{'S':39,'A':54,'B':7})

    def test_mixed_issuer_snapshots_keep_original_dates_and_reject_wrong_fund(self):
        p=Path('public/data/quality-sector-etf-review.json');data=json.loads(p.read_text(encoding='utf-8'))
        rows={r['code']:r for r in data['rows']}
        self.assertEqual(rows['NKE']['holding']['verified_on'],'2026-12-08')
        self.assertEqual(rows['BRK.B']['holding']['verified_on'],'2026-12-09')
        for field,value in [('fund_snapshot','v4-XLK'),('fund_snapshot','missing')]:
            invalid=copy.deepcopy(data);next(r for r in invalid['rows'] if r['code']=='BRK.B')[field]=value
            with tempfile.TemporaryDirectory() as directory:
                path=Path(directory)/'input.json';path.write_text(json.dumps(invalid),encoding='utf-8')
                with self.assertRaisesRegex(ValueError,'snapshot'):_load_review(path)
        invalid=copy.deepcopy(data);next(r for r in invalid['rows'] if r['code']=='NKE')['holding']['verified_on']='2026-12-10'
        with tempfile.TemporaryDirectory() as directory:
            path=Path(directory)/'input.json';path.write_text(json.dumps(invalid),encoding='utf-8')
            with self.assertRaises(ValueError):_load_review(path)

    def test_hood_short_positive_pe_history_does_not_hide_current_pe_or_invent_median(self):
        row=next(r for r in json.loads(Path('scripts/quality_value_inputs.json').read_text())['rows'] if r['code']=='HOOD')
        metrics=calculate_quality_value(row,row['reference_price_usd'],None,date(2026,12,9))
        self.assertIsNotNone(metrics['current_pe'])
        self.assertLess(metrics['pe_sample_count'],3)
        self.assertIsNone(metrics['pe_5y_median'])
        self.assertIsNone(metrics['pe_vs_5y_median_pct'])
        self.assertIsNone(metrics['normalized_fcf_yield_pct'])
