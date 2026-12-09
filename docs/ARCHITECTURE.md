## CR-059 / RES-023 / DATA-045 / UI-053：Quality 100 V4稳定质量评级（2026-12-09）

Accepted，用户提供V4文案，要求按名单/标准修改、长期记录并部署。详细十板块与末尾代码清单完全一致：100只，S39/A54/B7。以完整名单为准，相对CR-058为6进6出；不能把文案中历史“只换ONON/EXPE”误当本仓库差异。新增BRK.B/GWW/HOOD/MU/NVDA/TSLA；移出CL/GE/MCO/ONON/SANM/ZTS。ONON仅保留历史/候补说明，不纳入当前100或自动建立新池。持仓/活跃/隐藏高风险归属不变。

公司质量评级采用独立quality_rating=S/A/B，CSV为唯一成员和评级入口；quality_class=Q/R/C退为旧快照历史字段，不映射成S/A/B，旧快照明确评级待更新。新增评级日期独立于行情日和财务/估值研究日期。S/A/B为用户本轮综合定性评级，不伪称100家公司已完成统一财务审计。C不入质量池，不与旧版C含义混淆。已有融资/治理风险标签与完整性保持独立，不因S评级改为clear。

长期标准写入docs/QUALITY_POOL_POLICY.md及机器可读scripts/quality_pool_policy.json，发布稳定HTML副本reports/quality-pool-policy.html，行情/箱体页头均有独立“选股标准与更新规则”链接，并保留本期报告。固定原则：多年成熟实质业务、自我造血、低谷生存能力；允许季度利润下降、正常资本开支/行业逆风；严格排查融资续命、失控杠杆、重大未整改内控、永久业务损伤和管理层诚信。近期股价/涨跌不决定质量评级，估值与1–3月修复空间独立，不按未知阈值生成低估/合理/高估评级。V4未提供评分公式，旧权重不作当前评级算法。

用户以后明确要求时，按此规范核查候选池；稳定优先，不因普通财报不及预期频繁换股。半年到期提醒及用户确认更新保留，新名单日期2026-12-09/下次2027-06-09；不创建自动换股或外部提醒任务。正文未经独立确认的财务数字保留为用户来源声明，不复制成已核实事实；新增公司的身份、业务、ETF、指标原始值和模型仍须各自核查。

原三项价值指标公式、since 11/20、两口径、v4箱体算法不改。BRK.B查询BRK-B，必须核实B类和A/B经济权益；其保险/综合企业现金流不套工业FCF。金融研究输入与评级解耦，旧公司不因换评级给估值/EPS/治理研究续期。退出专属CSV的5只归档；旧报告及标准版本保留。验收含完整名单与评级、其他归属、旧快照兼容、来源/证券身份、稳定标准链接及构建一致性、双页/八视图/两口径/手机桌面、全回归与真实数据/发布验证，详见OPERATIONS。

## CR-058 / RES-022 / DATA-044 / UI-052：Quality Value 100（2026-12-08）

Accepted，用户提供完整100只名单并要求替换、写明标准及增加指标。严格采用附件100只及Q50/R20/C30，不增加候补；不选中概，持仓/活跃/高风险归属不变。取消旧名单的最低波动与近期强弱筛选，PG可入选；下跌不是自动买入信号。六项研究权重依次25/25/20/15/10/5%，近期股价权重0；没有逐项评分细则时不生成总分。质量、暂时承压与附条件观察不等于安全评级。名单人工研究日2026-12-08、半年复核日2027-06-08，到期提示后由用户确认更新。

新增三项质量池指标，Python计算、前端只展示排序。PE比较采用最近五个已完成财年年末正PE样本中位数（至少3个），明确为年度5点回顾样本，不冒充五年月度/每日中位数；当前PE使用USD每股TTM盈利与最新未复权价。历史年度PE/现金流新增公开StockAnalysis财报整理数据为可追溯研究输入，保留URL、原始表格、日期及哈希；Yahoo日线主源不变。

正常化FCF采用最近5个完整财年的标准FCF（CFO−资本开支）的中位数（至少3年；不剔除负数），换成USD后除以同一上市经济股权的当前市值；标准FCF未扣股权薪酬和并购款；属于历史中位数近似，不是可分配FCFE或未来现金预算，不把并购投资遗漏称为无影响。券商IBKR、保险PGR/CB不套工业现金流，明确不适用并解释客户资金/保险准备金。结构变化与ADR/币种另行标注，缺失不猜。悲观合理价复用现有独立压力情景（估值日起60天有效），显示价格及相对现价差，不把机构目标价或当前价折扣当估值。过期数据保留历史但不参加比较。

新增可选质量分类及研究字段、三个质量页指标视图；旧快照可读。理由仍仅通过页头报告链接提供。移出CSV的质量专属公司研究保留为历史归档；不得给未重核的旧公司续研究日期。ETF仍需发行商实际直接持仓证据，融资与估值状态如实保留，不因入池自动标完整。

验收：名单/分类逐一相等、其他归属不变、三项公式/异常/币种/金融不适用/60天边界、两口径同一未复权金融比较、旧快照和排序、手机桌面、Python/Node/lint/build/浏览器及真实行情。发布状态与剩余研究缺口见OPERATIONS。

## CR-057 / DATA-043：since基准改为2026-11-20（2026-12-08）

Accepted，用户明确回复“改成since 11/20”，覆盖此前11/26请求。持仓、活跃总表及A/B/C、高质量表全部改用2026-11-20的精确同口径收盘价，显示since 11/20；不替代为相邻交易日，不随跨年滚动。公式仍为(最新收盘/基准收盘−1)×100，括号显示真实基准。Python生成新的可选since_20261120_pct / close_20261120；旧JSON可读但新列缺字段时显示—，绝不把旧11/5结果重标。两口径独立，排序、布局与缺失置后不变。同步类型、校验及边界/浏览器测试；历史发布记录保留原日期。真实行情验证和发布状态见OPERATIONS。

## DATA-042 / CR-056：研究扩展与逐行日期

新增quality-sector-etf-review.json v1，与原ETF研究分别保持完整来源目录和真实核查日；runtime按代码优先质量池证据、回退旧证据。两个scope必须分别匹配CSV原可见公司与quality公司，合并219；不在前端另存映射。VanEck官方发行商白名单扩展不改变直接股权门禁。

analyst-targets rows兼容可选fetched_at，单股更新保持未变行及根级旧全池日期；主表/详情采用行日期或旧fallback，quoted_at独立。governance-review rows兼容可选reviewed_at，root为最近批次，事件30天行政复核基于逐股研究日；未核旧行不因部分更新续期。原快照缺可选字段继续兼容。

governance_coverage.json保存可复现的225可见资产覆盖，配合governance_events.json执行research_governance.py --scope visible；金融/估值仍原人工入口和原生成器，公式仅indicators.py。旧公共金融字段、日常频率、名单和半年元数据不变。四只与隐藏池重合公司的business仅从CSV同步到pool-review，不更新隐藏池财务评级或研究日期。

## DATA-041：独立高质量池（CR-055）

CSV可选quality列：空或quality；缺列视为false，不改变原watchlist/tier/pool含义。dashboard collections兼容增加id=quality；两口径行及金融字段不变。共439唯一证券，100只高质量成员复用同批行情。generate_dashboard同批导出quality-boxes.json，沿用schema_version=4、额外collection_id=quality；不改变箱体指标或过滤。所有箱体导出兼容增加collection_id，旧页继续兼容原v4。

public/data/quality-review.json是静态名单研究元数据，独立于行情生成和其他名单复核文件。构建/开发启动运行scripts/copy_quality_report.mjs，将docs/reviews对应HTML和JSON复制到忽略版本控制的public/reports；线上通过BASE_URL访问，小标题链接新窗口。历史报告不是第二份线上成员映射。未请求自动换股或外部提醒。

# Architecture

## DATA-039 / CR-051：52周边界价格

dashboard.adjustments.{adjusted|raw}.rows[]兼容新增可选high_52w/low_52w: number | null。指标层从同一252条有效日线窗口提取max(high)/min(low)，保留最多8位小数；短历史null，两口径独立，每日随行情生成。前端校验缺失/null或有限正数，兼容旧快照；距高/低百分比后附同口径价格，旧字段缺失时括号—。不从已舍入百分比反推、不请求额外历史、不修改排序或其它JSON。用户本轮明确要求此兼容扩展，详见CR-051及METRIC_DEFINITIONS；CSV/研究日期不变。

## CR-046 / DATA-036：月涨跌与暂隐研究范围

dashboard两口径行兼容新增可选`month_return_pct: number | null`，指标层用上月最后有效交易日同口径收盘作基准；上月无数据为null。旧快照没有此字段仍可加载，前端只展示排序。其它行情、历史、箱体及三档公式不变。

`src/features.ts`集中控制暂隐`pool`/`pool-boxes`，默认false；导航隐藏这两项，旧深链接显示暂停状态，保留可见导航，不挂载旧池内容或获取pool-review/pool-boxes。成员与静态历史资料仍保留。离线回归以测试拦截单独验证可恢复的旧功能，生产默认保持隐藏。

治理公共v1字段不变，当前仅输出实际复核持仓/活跃135成员；根日期不代表保留的其它池公司。人工源私有`reviewed_codes`与显式`--scope visible`共同校验覆盖，不匹配即拒绝生成。恢复全池前需要新一轮覆盖及事件复核，不能沿用本轮局部日期。融资和估值保留未复核行原日期。

## 目标

用最少运维组件提供每日趋势看板，同时把行情依赖、计算口径和页面展示分离，便于未来更换数据源或新增指标。

## 组件

```text
scripts/stock_list.csv
        |
        v
yfinance_client.py -- 批量下载原始价格与 Adj Close，派生 adjusted/raw
        |
        v
indicators.py ------ 唯一的指标计算层
        |
        v
summary.py --------- 汇总、来源、时间和错误元数据
        |
        v
public/data/dashboard.json
        |
        v
src/App.tsx -------- 展示、排序、模式切换
        |
        v
Vite dist ---------- GitHub Pages
```

## 数据契约

顶层字段：

- `source`：固定为 `yfinance`。
- `updated_at`：带 UTC 偏移的纽约时间生成时间。
- `data_date`：成功的股票、ETF 或指数中的最新日期，格式 `YYYYMMDD`；仅在没有常规市场数据时才回退到加密资产日期。
- `adjustments.adjusted/raw`：每种口径的 `summary` 和 `rows`。
- `errors`：可选；仅在发生错误时存在。

仓库中的 `public/data/dashboard.json` 是无真实行情的安全占位文件。GitHub Actions 在构建期间生成真实文件并打入 Pages artifact，不把每日行情回写 `main`。

行字段：

- 身份：`code`、`name`、`symbol`、`asset_type`
- 数据：`close`、`history_days`、`adjustment`
- 指标：`today_return_pct`、`distance_ma250_pct`、`ytd_return_pct`、`distance_52w_high_pct`、`distance_52w_low_pct`、`position_52w_pct`

长期指标允许为 `null`，前端不得将其转换为零。

## 失败边界

- 单个 symbol 缺失：按受影响口径记录错误，其他 symbol 继续。
- 整次批量下载失败：两个口径均无可生成行，记录批量错误和逐标的错误。
- 没有任何有效行：生成脚本不覆盖已有 JSON，并返回失败状态阻止空看板部署。
- 前端 JSON 加载失败：显示明确错误状态，不显示伪造数据。

## 扩展点

- 更换数据源：新增客户端并继续输出标准化 `trade_date/close/high/low` DataFrame。
- 新增指标：先写需求与公式，再在 `indicators.py` 实现，更新 JSON 类型和 UI。
- 新增资产：先确认 yfinance symbol 和资产类型，不在前端硬编码映射。

## 分析师目标价独立快照（CR-028 / DATA-029）

`scripts/generate_analyst_targets.py` 每次从 CSV 唯一成员来源读取代码与 symbol，逐只调用 yfinance 分析师目标价接口，原子替换 `public/data/analyst-targets.json`。顶层 `schema_version=1`、`source`、纽约偏移 `fetched_at` 和 `rows`；每行有 `code`、`symbol`、`status=available|unavailable`、`low`、`mean`、`high`，价格缺失为 `null`。任意请求失败则整份旧文件保留。月度手动更新，日常行情生成不修改此文件。

React 单独请求并校验该快照，按 code 和 symbol 对齐三张主表；异常仅影响目标价列。价格与当次 `dashboard.json` 的 `adjustments.raw.rows[].close` 对照，两个价格源可能不同日，因此显示抓取日期及当日行情日期，不能视为同步估值。箱体页与原榜单字段不变。

## 三档情景估值（CR-029 / DATA-030 / UI-029）

CSV成员 + `scripts/valuation_assumptions.json` → `generate_valuation_scenarios.py` 校验身份/日期/三档/来源/融资稀释 → `indicators.calculate_scenario_value` → 原子生成 `public/data/valuation-scenarios.json` → `valuationData.ts` 校验 → `PriceResearchCell.tsx`。月度手动流程生成，无新增schedule或日常行情写入。

快照顶层 `schema_version=1`、`basis=present_value`、纽约偏移 `generated_at`、`coverage`及`rows`；每行 code/symbol/status/currency/valued_at/evidence_date/reason/scenarios。可用行 `scenarios.optimistic/conservative/stress` 各有 value/model/inputs/assumptions/sources；无研究行 scenarios和两个研究日期为null，pending或not_applicable明确区分。值0有效。已核查状态只有通过逐只完整输入后产生，生成时间不替代研究日期。输入错误整份不写，读取错误前端只降级情景列，独立分析师参照仍可读。

三主表原新增目标价列改为主展示情景三价，详情共用机构三价与实际未复权收盘价；React只比较高低/绘制/格式化，不计算价值。原dashboard/history/boxes契约不变。首期未提供真实三价，默认CSV350行全部有明确状态。

## 多列表扩展（CR-001 / DATA-007 / UI-002）

CSV 增加 watchlist、tier：原 42 只标记 watchlist=original，新 100 只标记 tier=A/B/C，9 只兼属两个列表。所有代码仍唯一，共 133 只。旧 CSV 无新增列时默认为原列表。

可选顶层 collections 为数组，每项包含 id（original/research/A/B/C）、label、codes（含下载失败的代码）及 summaries.adjusted/raw。汇总仍为 watchlist_total/today_up/today_down，总数为成员数量，涨跌数仅统计成功行。原 adjustments 行字段不变，顶层汇总涵盖全部唯一代码。页面根据 codes 筛选行，显示当前列表缺失代码；无 collections 的旧 JSON 回退为原有单列表视图。

## 停牌扩展（CR-002）

CSV 新增 trading_status（active 默认 / suspended）和 status_note。顶层可选 suspended 数组：code/name/symbol/note。该数组仅为身份和已知状态，独立于 adjustments.rows；停牌标的不下载、不生成行情行、不计涨跌/成功/失败数，总数仍保留。前端兼容没有 suspended 的旧 JSON。普通下载失败仍使用 errors，不标记停牌。

## 页面与榜单（UI-004）

默认根 URL 展示原列表；#/watchlist 与 #/research 是两个独立视图，通过原生链接切换，新增分档支持 #/research/A、B、C。hashchange 响应前后退并回到页面顶部。JSON 契约未改。榜单表头在表体横向滚动容器外吸顶，表头表体 scrollLeft 双向同步，列宽共享 .market-grid。五个指标数值升序；不在 React 计算金融指标。

## K 线静态数据（CR-004）

一次 yfinance 批量请求扩展至五年。history.py 校验 OHLC 并聚合周 K，indicators.py 计算区间指标。图表错误单独记录 history_errors，不删除可用榜单。行新增可选 history_available。

生成脚本在榜单 JSON 前导出 data/history/{adjusted|raw}/{code}.json，字段 code/adjustment/updated_at/source/requested_start/actual_start/actual_end/daily/weekly/metrics。daily/weekly 元素 time(YYYY-MM-DD)/open/high/low/close/volume（可 null）。updated_at 与 dashboard 同次生成。CFLT 不生成文件；仓库不提交真实历史行情。

StockCopy/clipboard 提供写剪贴板、旧接口降级和手动复制框。StockHistoryPreview 使用 portal，StockHistoryChart 懒加载 lightweight-charts，按 code/adjustment/updated_at 缓存，失败移除缓存允许重试。页面或口径改变会卸载旧预览；前端只绘图和时间筛选，不计算金融指标。

CR-004 数据质量处理：已验证 Yahoo 的 MNTN/ONON/IOT 含历史 OHLC 矛盾日线。图表不修造价格，跳过并以 skipped_dates 记录、窗口明确提示；受影响周按可用日线聚合，周成交量置 null，避免不完整总量冒充完整周。若最新日异常导致图表最后日期与榜单不同，则图表仍不可用。原榜单计算不变。


## 箱体原型的独立数据流（DATA-013）
同批 dashboard.json + history/adjusted/*.json → generate_boxes.py → data/boxes.json → #/boxes。正常数据生成尾部调用箱体导出，也可 --data-dir 指向本地真实快照重跑。
boxes.json v1：schema_version、updated_at、data_date、source、adjustment、universe/count、market_scan_enabled=false、rows、errors。row包含code/name、状态/原因、基本面待复核标记、箱体指标、形成/观察日期、120条日线及单程端点索引/日期/收益/耗时。全批失败不覆盖旧文件并抛错，主流水线不会部署混合版本。
新文件为生成物并忽略提交；不改变原 dashboard.json 字段与自选CSV。前端仅渲染、筛选和排序，价格指标全在 indicators.py。未来外部发现池是研究输入，未审核前不写入自选CSV。

## CR-008 增量契约
boxes.json升级schema_version=2，新增一年/长期背景字段及独立原始形态状态；前端拒绝v1以避免新页面误用未过滤数据。public/data/list-review.json为提交版本的静态名单维护记录（last_updated、report）；两个生成脚本均不写此文件，UI按北京时间日历差实时计算提醒。日期用于名单维护，与行情生成时间分开。


## CR-009：boxes.json v3
新增每只股票的windows数组（60/90/120/252可用窗口）、默认selected_window_days、prior_box/contracting。窗口含完整rounds、cycle_days、latest_cycle_days、pending_start/days/phase、speed_band、maturity、inner_space_pct、efficiency及图表相对一年背景的索引。bars只保存一份近一年日线，窗口不重复携带日线；所有金融计算仍在indicators.py。
高位过滤作用于每个窗口并保留shape_status，前端切换对照不能绕过。前端仅渲染和排序，详情窗口选择不改变表格默认结果。UI仅接受schema_version=3。原dashboard.json、静态list-review.json、CSV无变化。


## CR-010：向后兼容的RSI辅助对象
dashboard.json两口径每行新增可选rsi，boxes.json v3行同样新增可选rsi，来源是对应同批adjusted行而非另算图表窗口。旧数据没有该字段时UI明确缺失；不更改现有版本门槛和其他字段。
对象字段：period=14、value、percentile_ytd、state、percentile_state、sample_count、sample_start、sample_end、as_of。数值缺失为null，日期ISO自然日或null，样本数为整数。state枚举oversold/neutral/overbought/unavailable；percentile_state为low/high/normal/insufficient/unavailable。
RsiCell为三类表格共用显示组件，前端只格式化数值、展示后端状态与样本说明，不计算RSI或百分位。safe public占位行仍为空，真实数据不提交。


## CR-011 增量契约
- CSV新增business，WatchlistItem默认为空字符串；dashboard两口径行、停牌摘要及boxes行透传该字段。前端没有第二份公司映射。
- 每个history/{adjustment}/{code}.json新增可选rsi_history：{period:14, requested_start:YYYY-MM-DD|null, complete:boolean, points:[{time:YYYY-MM-DD,value:number}]}。使用与表格相同的normalize_history收盘序列计算；不从裁切后的K线重新计算RSI。
- requested_start为该标的最新行情日期减两个自然年。points仅包含裁切区间内有效RSI，值保留一位小数；complete表示有效RSI历史到达起点（容许7个自然日假期差）。历史不足不补数据。上市初期预热缺口也计入不足判断。
- 前端悬停/点击后才请求既有history文件，复用其code/adjustment/updated_at校验并核对最后RSI数值；网络失败、旧版本、缺字段不展示曲线，允许重试。不改变旧K线读取方式，旧前端可忽略附加字段。
- 历史OHLC文件若构建失败，表格RSI仍可用，预览会提示暂不可用。没有增加行情请求或数据源。


## CR-012 / DATA-018：箱体v4
boxes.json schema_version=4。全窗口分位边界与穿越；每轮turns四个side/time/index取代peak三点结构；cycle_days改为三单程轮次自然日算术平均，speed_band=qualified/slow/unknown。新增pending_completed_legs、third_leg_progress_pct、window_start/window_end/recognition_method，去除formation/observation字段。只有v4前端可渲染，不把旧v3两单程计数混用。标签match/watch/rejected/slow/broken/breakout/outside/insufficient/excluded；默认只match/watch。既有RSI/business兼容字段保留但候选表不显示。其他JSON/名单元数据不变。

## CR-013 / DATA-019 增量详情数据
boxes v4的bars保留原始volume并新增可选rsi_value:number|null。生成器用同一history文件的rsi_history.points按time关联到一年bars，不重新计算或截断后重置RSI；既有文件code/mode/updated_at校验仍适用。缺rsi_history则逐日null。所有窗口与一年背景共享该序列，React仅裁切绘图。business复用已有行字段，显示详情而非候选列。向后兼容，schema仍4。

## CR-017 独立股票池
WatchlistItem.pool为布尔值，CSV用空值/tradingview；与tier互斥、与持仓可重叠。dashboard.collections增加id=pool，行/金融指标不变；总summary计350唯一成员，各集合summary独立。generate_boxes默认research/boxes.json，新调用pool/pool-boxes.json，两文件均schema_version=4，共享同批history。

pool-review.json初版schema_version=1，已由CR-018升级v2；仍是独立静态文件：reviewed_at、source_snapshot_date、rows（code/grade/tags/reason/business/facts/sources/review_method/runway_months及v2类型字段）、excluded。facts每项含value/unit/start?/end/filed/url，缺失null；审查日期不会因行情刷新变更。前端校验结构/来源协议/重复代码，失败保留行情并明确基本面不可用。
## CR-018：研究契约v2
`pool-review.json.schema_version=2`，新增逐行`category`（枚举）、`category_reason`、`category_method`、非空`category_sources`、`evidence_gap`。`grade`仍是独立四档资金/经营判断，两页交叉筛选；CSV成员与业务、行情指标、boxes v4不变。前端拒绝旧v1和无类型证据的数据，但保留价格表。独立`pool_categories.json`经`apply_categories`生成类型，不参与每日价格/箱体计算。补查事实允许部分空值，换期间时不混入旧数据；行业专门口径关闭通用runway。具体维护见POOL_RESEARCH。
### CR-019 / DATA-023：基本面短语兼容扩展
研究v2行可选`highlights`和`risks`，每组0–3项`{text,method,sources:[{title,url}]}`。text为1–24字符，method限原文提炼/财报规则初筛，sources非空且HTTPS。缺字段兼容旧v2并显示摘要待补充；空数组不等同无风险或公司无优点。`apply_briefs`以`pool_briefs.json`原文摘要优先补充财报事实，每项保留证据；不进入每日行情计算。只改变高风险池主表及箱体单股详情，原dashboard/boxes/history数据契约不变。
### DATA-024 / DATA-025：波幅及重大事项
- dashboard行和boxes v4行兼容增加`volatility_3m`可选对象；指标仅在indicators.py计算，箱体透传复权结果，历史文件契约不变。
- 新独立`governance-review.json` v1：reviewed_at、rows[{code,coverage,filing_date,sources,events}]，事件含kind/label/detail/state/legal_status/severity/disclosed_at/sources。`scripts/governance_events.json`是人工事件源，覆盖文件独立记录查过的报告；生成器拒绝无来源、非法枚举、未来日期、缺成员或重复成员。
- 前端独立加载和校验，失效保留行情并提示风险资料不可用。当前/历史/已解决分离，默认不删标的或改现有基本面等级。所有研究均不随Yahoo每日刷新改日期。

### 生存风险摘要（CR-022）
governance-review v1行新增可选distress={level,reasons}，level为major/watch/unknown/not_flagged/not_applicable；生成器从当前事件的人工distress证据标记聚合，历史/解决排除。React只展示筛选；旧行无摘要按核查待补处理。not_flagged只表示事件初筛未触发。此研究独立于每日行情生成，不改变dashboard/boxes其他契约。

CR-023兼容扩展：`governance-review` 当前事件可带 `review_due_at`（研究日后30天的行政复核日），前端对旧数据用`reviewed_at+30天`提示；逾期不改`state`或`distress`。`pool-review`仍v2，财报默认经营类型统一为`unresolved`，人工类型不变；原等级和数值字段不变。资金复核报告是独立文档，不进入每日行情JSON。

CR-024周度机器层：`weekly-research.json` v1独立于原人工研究，含`scanned_at`、两个原研究日期、234行`pool_rows`（新结构化事实状态、机器等级/理由、数字短语及来源）与350行`company_rows`（SEC新申报、条款关注点、SIC描述）。下载或成员校验失败不写新文件；旧人工风险不因没有申报而解除。周度Actions成功后只提交此JSON到main，再以`workflow_dispatch`启动现有行情工作流重新生成真实行情并部署Pages；若行情生成失败，线上保留旧页面，不把仓库占位行情发布。前端校验失败时保留人工研究并提示周度资料不可用。

CR-025覆盖上述周度运行路径：生产页面不再读取`weekly-research.json`，仓库移除此文件；`pool-review.json`、`governance-review.json`和`list-review.json`仍是各自研究/名单状态来源。SEC扫描只在用户发起的月度更新中按需手动取证，输出artifact而不自动写仓库。每日行情和箱体数据流不变；完整月度流程见[MONTHLY_REVIEW.md](MONTHLY_REVIEW.md)。

CR-026：Yahoo同批下载先检查各标的未截断的最新有内容日线，再按非加密且有可用行情的标的在全体、持仓、活跃、高风险池各至少80%覆盖确定共同市场日。无行情标的按原规则单列错误。非加密的榜单、RSI和历史均截到此日，再生成两个箱体文件；加密仍保留独立最新日。日志记录覆盖及较新日期暂缓数。`data_date`现表示这轮共同市场日，不再是任一非加密标的的最大日期；JSON字段和箱体v4不变。

CR-027仅将三个工作流使用的官方GitHub Actions升级到Node 24运行时版本；`setup-node`仍安装Node 22执行本项目脚本，数据流及JSON契约不变。


## CR-030 / UI-030 / DATA-031：价格研究精简（本地）
用户要求按方案先改再给测试页面，已接受。主表三档合理价与空间，逐档相对同批未复权收盘着色：合理价高于现价绿、低于红、相等或无值灰，0为有效估值。弹窗数字优先、机构独立、原文及参数默认折叠。新增dashboard.adjustments.raw.rows可选scenario_comparison：各档value/raw_close/gap_pct；价差=(value/raw_close-1)*100，只在indicators.py计算；前端核对值及现价匹配，否则显示—。月度研究和每日行情频率不变，真实三价研究仍未完成；本地演示使用独立明确标注的虚构样本，未发布。

CR-030补充（用户确认横排测试）：主表顺序乐观/机构均价/保守/极端保守，档位汉字只放表头，行内只显示价格/空间。机构均价取独立分析师均值，非三档算术平均；每日Python生成可选raw.rows.analyst_comparison（value/raw_close/gap_pct），不更改月度研究快照。缺失仅显示—，状态和详细假设在弹窗内。

## CR-031 / DATA-032 / UI-031：价格来源时效与RSI颜色
2026-10-01用户确认：每个价格清晰来源链接，优先最近资料、有效期60天；实际报价/估值日期，不以抓取或生成日续期。日期未知或>60天退出主表价格/价差/比较色，详情保存历史及来源。机构汇总不得用最新单篇报告日期替整个均值背书，Yahoo当前337只汇总报价日期均未核实。analyst-targets v1兼容新增source_url及quoted_at（null代表未知），不猜测日期。情景值仍来源于模型，链接为各档假设证据。规则见[PRICE_SOURCES.md](PRICE_SOURCES.md)。RSI用户确认超卖红/超买绿/中性灰，表格、历史及箱体副图统一；公式/阈值/名单/每日与月度更新频率不变。价格60天覆盖此前价格30天提醒描述，其它研究提醒不变；本地待发布。

## CR-032 / UI-032：建议价表头与机构时效例外
2026-10-01用户明确要求：表头两行，上行为“建议价”，下行为乐观/机构均价/保守/极端保守。机构均价属统计估算，允许报告日期不明，以月度快照抓取日≤60天展示及比较，并明示抓取日不证明组成报价新鲜；情景三价仍采用实际估值日≤60天。恢复337只已取得的机构参考，不猜测报告日期。用户授权开始逐只计算真实情景价、填入且验证后push；不得以虚构示例或机构三价映射冒充实际情景研究。

CR-032范围补充（用户回复）：本轮覆盖CSV全部344只公司；ETF、指数、VIX与加密资产跳过，四档建议价整组留空。当前六个排除代码为BITX、IBIT、QQQ、TQQQ、VIX、DOGEUSD。此条覆盖此前非公司资产需专门估值的首期计划，原行情仍保留。机构均价按近期抓取快照展示，报告日期未知不再强制隐藏；三档情景价仍按实际复核估值日≤60天。最新完整规则见PRICE_SOURCES.md。


CR-033：App与PriceResearchCell移除机构快照hook及报价展示，三价只读取valuation-scenarios和同批raw行scenario_comparison。analyst-targets.json与已有analyst_comparison字段保留兼容；本次无JSON契约变化。


CR-034 / UI-034（2026-10-02，本地未发布）覆盖CR-033的详情部分：主表建议价仍仅乐观／保守／极端保守；点击公司价格后按需读取一次分析师快照，在详情低／均／高表格保留中性参考及逐价来源，明确非建议买入价和抓取／报告日期，不补三价空白、不参与比较色。↗原为外部来源链接，改为“来源”文字。金融公式、JSON契约、研究日期和7已估值／337待估值／6跳过的覆盖不变。


CR-035 / UI-035（2026-10-02，本地未发布）：按用户要求，价格来源仅放点击后的详情；主表移除“来源”链接及预留空间，保留三档价格／现价空间／必要状态。详情情景原文和分析师低／均／高来源保留。JSON契约、金融公式、研究日期和研究覆盖不变。


CR-036 / DATA-033 / RES-014（2026-10-02，Accepted / In Progress）：用户确认现有格式，要求344公司填价后push，6项排除。按已授权行业模型选择新增equity_dcf，金融机构用扣监管资本／偿债后的股权现金流，不将客户资金加为普通股现金。公式仅indicators.py，独立valuation-scenarios v1增加可选模型枚举及显式输入；旧模型和主行情契约不变。下载财报不等于逐只估值完成，全量研究及发布尚在执行。

## DATA-034：融资风险独立快照

scripts/financing_assessments.json为人工唯一入口；scripts/generate_financing_review.py从CSV补齐成员，并验证代码/symbol、逐维证据/事实日期、研究日期和完整性后原子写public/data/financing-review.json v1。顶层schema_version/generated_at/rows；每行code/symbol/asset_type/level/completeness/reviewed_at/reason及actual/potential/funding。三个维度各summary/detail/as_of/sources。未知日期null、未知证据空列表；clear要求complete、complete要求三维有证据。生成时间不推进逐只研究日期。React只展示筛选，异常快照可重试，不影响行情；两箱体只在单股详情显示。现有dashboard/boxes契约不变。详见FINANCING_RISK.md。

### DATA-034 / CR-040 可比股数补充

financing-review仍v1；actual新增可选comparison（current_shares、previous_shares、current_date、previous_date、period、scope）及share_growth_pct。人工先统一经济股份范围与拆并股；生成器校验实际日期/跨度，并调用indicators.py计算摘要。无comparison的旧行兼容，ETOR不以加权EPS补空。React不计算股数增长。非公司not_applicable契约保留，但UI仅显示“—”。核查仅持仓37公司；其它公司旧记录/待核状态保留，行情/箱体JSON及日期不变。

## OPS-009 / CR-045：每日更新控制

prepare通过NYSE交易日历得到target_date，并只在schedule事件核对线上dashboard.data_date及update-state.json的data_date/revision；一致则跳过checks/build/deploy，其它情况继续。build将DASHBOARD_TARGET_DATE传给生成器，请求end为目标次日，拒绝过期批次及旧个股伪装。独立.cache/target-history存JSON原始完整历史，版本+目标日隔离的Actions缓存使下一次只下载未完成标的，结果仍进入原指标/图表/箱体链路。完成全部生成后导出data/update-state.json（data_date/revision/updated_at），与Pages产物一起原子发布；原有dashboard/history/boxes契约不变。详见DAILY_UPDATE.md。

## DATA-037：行业参考ETF

CSV可选sector_etf经WatchlistItem透传到dashboard行、suspended摘要和boxes v4行。限定11个参考ETF代码或空，非股票仅空；React只展示与链接，无逐公司映射。旧JSON兼容，未核实明示，非公司不适用。核实只覆盖当前持仓/活跃，不重置任何研究日期。


## DATA-038 / CR-049：ETF实际持仓证据

sector_etf不再限于11行业代理，仅允许sector-etf-review v1目录内基金；CSV选择必须与129公司静态证据一致。dashboard行/停牌及boxes v4行兼容增加可选sector_etf_holding（基金名/主题、官方来源、股票symbol/名称/标识、direct_equity、正shares/weight_pct、as_of与verified_on）；boxes同时兼容可选symbol用于展示别名核对。React必须验证证据，旧字段可读但不会推定为持仓。独立public/data/sector-etf-review.json是手工研究静态工件，不随每日行情生成；具体约束见[ETF_HOLDINGS](ETF_HOLDINGS.md)。

## DATA-043：固定日期比较兼容字段

dashboard rows可选since_20261120_pct: number|null与close_20261120: positive number|null，由indicators.py在各口径有效日线上计算（固定2026-11-20精确日期）。不改schema/旧必填字段，旧快照缺字段可读且显示—；前端不反推基准或计算收益，展示持仓、活跃股观察（含A/B/C）和高质量股观察页面并按百分比排序。


CR-054 / UI-050（2026-11-11）将上述since 11/5展示与持仓1024–1279px分组布局扩展至活跃总表及A/B/C分档，沿用DATA-040及已有JSON字段。（历史展示基准现由CR-057覆盖。）

## DATA-044：人工研究输入维护细则

唯一当前研究入口为`scripts/quality_value_inputs.json`；CSV唯一维护quality成员及quality_class。财务研究JSON的分类只作一致性校验，不替代CSV。年度原始值及页面哈希保存在`docs/reviews/2026-12-08-quality-value-evidence.json`，公司原文索引见同日quality-primary-evidence，DCF预算见quality-valuation-budgets。资料URL可以更新，不得只改研究日期续期。输入更新须检查已完成财年、财报币种、ADR和经济股权市值、EPS计价币种、拆并股及TTM分母；新的EPS、股数或汇率需要实际新快照。PE年度样本不是历史时点可得序列，不用于回测。

`calculate_quality_value`只在indicators.py计算；quality_value.py校验名单/分类并将同批未复权价比较结果写入两口径。研究输入0至60天有效，第61天停止PE/FCF比较；悲观价按其自身valued_at单独到期，不借新研究日期续期。名单半年复核与指标60天有效期独立，按现有月度人工研究流程维护；无新增自动名单任务。页面指标详情显示日期、样本、金融不适用、来源与假设；异常JSON拒绝显示，旧快照缺字段提示待核实。新三视图只显示质量页，PE默认升序、FCF及悲观价差默认降序，缺失始终末尾；默认进入仍为52周内进度。

`pe_vs_5y_median_pct`、`normalized_fcf_yield_pct`、`pessimistic_gap_pct`是可选数值字段，百分比数值而非小数比例；`quality_value`保存计算所用原价、当前/中位PE、样本数、USD百万正常化FCF、压力价格、研究/估值日期、来源与限制。`quality_class`为可选Q/R/C，旧JSON继续可读。研究JSON不是行情JSON schema升级；safe dashboard占位不提交真实行情。

## CR-059：评级及分批证据

公司质量评级由CSV的quality_rating=S/A/B和quality_rating_reviewed_at提供，兼容新增到dashboard行；旧quality_class仍可读但不映射/不显示为新评级。财务quality_value_inputs只校验证券身份及完整名单，不依赖旧分类，不因评级变化给旧EPS/FCF/模型续期；缺新评级的旧JSON显示评级待更新。当前PE可以显示而历史正PE少于3个时，中位数比较显示样本不足（本期HOOD），不伪造中位数。

ETF review v1兼容新增fund_snapshots及row.fund_snapshot，按行引用明确同基金的来源、截至日和哈希；未引用时仍沿用原funds结构。root reviewed_on为最近批次，holding.verified_on为各行真实核对日，须不晚于批次且当时源快照不逾30天，保持旧行日期；基金引用错位、来源/身份/份额/日期不一致仍拒绝。旧129历史证据不改。本轮BRK.B展示码、BRK-B查询码、发行商BRK.B及B类标识明确核实，不接受A类或不同证券替代。
