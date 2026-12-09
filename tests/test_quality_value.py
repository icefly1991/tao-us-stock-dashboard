import copy
import json
import unittest
from pathlib import Path
from datetime import date
from data_pipeline.indicators import calculate_quality_value
from data_pipeline.quality_value import add_quality_value_metrics


class QualityValueTests(unittest.TestCase):
    def setUp(self):
        self.entry = {'code': 'X', 'symbol': 'X', 'classification': 'Q', 'reviewed_at': '2026-12-08',
                      'eps_usd': 2, 'reference_price_usd': 100, 'reference_market_cap_usd': 1e9,
                      'usd_per_local': 2, 'cashflow_method': 'median_reported_fcf',
                      'annual_pe': [{'year': 2025-i, 'value': v} for i,v in enumerate([10, 20, 30, -10, None])],
                      'annual_cashflow': [{'year': 2025-i, 'fcf_m': v} for i,v in enumerate([-100, 10, 20, 30, 200])],
                      'sources': [], 'notes': []}
        self.model = {'code': 'X', 'symbol': 'X', 'status': 'available', 'valued_at': '2026-12-08', 'scenarios': {'stress': {'value': 0}}}

    def test_positive_pe_and_negative_cashflow_samples_usd_and_raw_denominator(self):
        r = calculate_quality_value(self.entry, 50, self.model, date(2026,12,8))
        self.assertEqual((r['current_pe'], r['pe_5y_median'], r['pe_sample_count']), (25,20,3))
        self.assertEqual(r['pe_vs_5y_median_pct'], 25)
        self.assertEqual(r['normalized_fcf_usd_m'], 40)
        self.assertEqual(r['normalized_fcf_yield_pct'], 8)
        self.assertEqual((r['pessimistic_value'], r['pessimistic_gap_pct']), (0,-100))

    def test_research_and_model_expire_independently_60_day_boundary(self):
        for today, present in [(date(2027,2,6),True),(date(2027,2,7),False),(date(2026,12,7),False)]:
            r = calculate_quality_value(self.entry, 50, self.model, today)
            self.assertEqual(r['current_pe'] is not None, present)
            self.assertEqual(r['pessimistic_value'] is not None, present)
        self.model['valued_at']='2026-10-02'
        r=calculate_quality_value(self.entry,50,self.model,date(2026,12,8))
        self.assertEqual(r['current_pe'],25)
        self.assertIsNone(r['pessimistic_value'])

    def test_financial_business_excludes_customer_and_float_cfo(self):
        self.entry['cashflow_method']='not_applicable_financial'
        r=calculate_quality_value(self.entry,50,self.model,date(2026,12,8))
        self.assertIsNone(r['normalized_fcf_yield_pct'])
        self.assertEqual(r['current_pe'],25)
        self.assertEqual(r['pessimistic_value'],0)

    def test_earnings_loss_short_samples_invalid_and_wrong_model_identity(self):
        for eps in [None,0,-2,float('nan'),True]:
            self.entry['eps_usd']=eps
            self.assertIsNone(calculate_quality_value(self.entry,50,None,date(2026,12,8))['current_pe'])
        self.entry['annual_cashflow']=self.entry['annual_cashflow'][:2]
        self.entry['annual_pe']=self.entry['annual_pe'][:2]
        self.model['symbol']='OTHER'
        r=calculate_quality_value(self.entry,50,self.model,date(2026,12,8))
        for key in ['current_pe','normalized_fcf_yield_pct','pessimistic_value']:self.assertIsNone(r[key])

    def test_two_price_modes_share_financial_raw_comparison_and_csv_class(self):
        row={'code':'X','symbol':'X','quality_rating':'S','close':50}
        payload={'collections':[{'id':'quality','codes':['X']}], 'adjustments':{'raw':{'rows':[row]},'adjusted':{'rows':[{**row,'close':25}]}}}
        inputs={'schema_version':1,'scope':'quality','rows':[self.entry]}
        add_quality_value_metrics(payload,inputs,{'rows':[self.model]},date(2026,12,8))
        self.assertEqual(payload['adjustments']['raw']['rows'][0]['quality_value'],payload['adjustments']['adjusted']['rows'][0]['quality_value'])
        invalid=copy.deepcopy(inputs);invalid['rows'][0]['symbol']='OTHER'
        with self.assertRaisesRegex(ValueError,'identity'):add_quality_value_metrics(payload,invalid,{'rows':[]},date(2026,12,8))
        with self.assertRaisesRegex(ValueError,'scope'):add_quality_value_metrics(payload,{**inputs,'rows':[]},{'rows':[]},date(2026,12,8))
        for field, value in [('year',2099),('period_end','2099-01-01')]:
            invalid=copy.deepcopy(inputs);invalid['rows'][0]['annual_pe'][0][field]=value
            with self.assertRaises(ValueError):add_quality_value_metrics(payload,invalid,{'rows':[]},date(2026,12,8))

    def test_actual_100_source_coverage_and_archive_not_research_date_refresh(self):
        data=json.loads(Path('scripts/quality_value_inputs.json').read_text(encoding='utf-8'))
        report=json.loads(Path('docs/reviews/2026-12-09-quality-pool.json').read_text(encoding='utf-8'))
        self.assertEqual({r['code'] for r in data['rows']},{r['symbol'] for r in report['rows']})
        self.assertEqual(len(data['rows']),100)
        models={r['code']:r for r in json.loads(Path('public/data/valuation-scenarios.json').read_text(encoding='utf-8'))['rows']}
        results=[calculate_quality_value(r,r['reference_price_usd'],models[r['code']],date(2026,12,9)) for r in data['rows']]
        self.assertEqual(sum(r['current_pe'] is not None for r in results),100)
        self.assertEqual(sum(r['normalized_fcf_yield_pct'] is not None for r in results),95)
        self.assertEqual(sum(r['pe_vs_5y_median_pct'] is not None for r in results),99)
        self.assertEqual(sum(r['pessimistic_value'] is not None for r in results),100)
        self.assertEqual(models['NKE']['valued_at'],'2026-11-06')
