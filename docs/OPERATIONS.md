## CR-061 / UI-055 已发布并线上验证（2026-12-11）

用户看过电脑测试页后明确“部署把”。最终功能提交 `38c6ebb640e16de431c5337fd6fb890263e0dd9d`（含原功能提交9f7bdbb），Actions [48748484737](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/48748484737) prepare、checks/regression、build及deploy全部成功。云端201 Python、4 Node、163 Chromium（一次全过，4.4分钟）及lint/build通过。首轮9f7bdbb / Actions48747048498的两个1024px超长价格边界失败已通过跨字体列宽修复解决，未改测试、时限或部署门禁。

线上update-state.json revision与最终功能提交一致，data_date=20261210，纽约生成2026-12-11T03:57-05:00。行情440成功/1失败/0停牌，880历史文件/0图表错误。失败仅隐藏WEAV，两口径目标日20261210不可用，最后可用20261023；没有将失败推断为停牌。质量100只行情完整，独立箱体100条/0错误，时间与主表一致。持仓46、活跃101、隐藏池234、质量100成员规模不变。

真实线上无mock验收：三列表×七种电脑宽度（1024/1279/1280/1366/1440/1536/1920）×两口径42组，逐行对照生产JSON中的五项/七项指标、检查完整字段清单与可见性、窗口/容器边界、表格及整页无横向滚动、主值至少10px且整股只占一个表格行。质量表18列、持仓/活跃16列逐一相等；悲观合理价差独立列及排序选项均不存在，所有其他列和四档建议价保留。1440px三列表双口径逐项双向排序68次与生产数值、同值代码、缺失置后核对通过；排序不改变可见字段，进入列表与A/B/C分档仍默认52周内进度升序。线上浏览器错误0，截图人工核验通过。

9份静态研究快照、稳定标准JSON与仓库逐文件相等；没有因发布或行情刷新续期研究/评级日期。变更文件：App.tsx、index.css、布局与价值指标浏览器回归，以及AGENTS、PROJECT_RULES、REQUIREMENTS、CHANGE_REQUESTS、COLUMN_RULES、CHANGELOG、OPERATIONS。金融计算、JSON契约、CSV成员/评级、原始压力情景模型、since 11/20与两口径均不变；仅删除主表独立悲观价差展示，原始字段保留兼容。

线上证据：.cache/verify-cr061-online.mjs、.cache/cr061-online-result.json、.cache/cr061-online-*.png。当前确认范围为电脑/笔记本，窄笔记本允许括号价格及四档价格在其单元格内分小行，整股仍是一行；更窄移动屏回退不代表电脑同屏验收，既有研究完整性限制与WEAV数据缺口如实保留。后续文档提交以[skip ci]同步本次结果，不改变本次页面功能版本。

## CR-061 / UI-055 发布执行（2026-12-11）

用户查看电脑全列同屏测试页后明确“部署把”，授权发布当前版本；本段覆盖下方待用户确认状态。首个功能提交9f7bdbb / Actions48747048498通过201 Python、4 Node及lint/build，浏览器161/163通过，两个1024px大金额边界因云端字体的括号价格宽度79–80px超过75–76px而失败，build/deploy按门禁跳过。已按实际字体增大该窄笔记本价格列到82px，利用外边距及列间距补足宽度，不删列、不裁切、不缩小字号、不改测试/超时/生产门禁，重新完整验证。提交及推送main，保持原云端完整测试、真实行情生成与Pages部署门禁；部署后以功能提交的revision及真实页面核对18/16完整列、无横向滚动、默认/双向排序，仅删除悲观独立列，记录最终结果。

## CR-061 / UI-055 电脑全列同屏测试页（2026-12-11，待用户确认，未部署）

用户要求每股一个紧凑表格行，明确只删除“悲观合理价差”独立列；随后否决测试版把右侧列放进横向滚动区的处理，并明确主要使用电脑/笔记本。当前版本在1024px起使用完整窗口与自适应列宽，让所有保留列同屏，不横向滚动，不隐藏或裁切列；质量表18列、持仓/活跃各16列均按完整清单核对。窄笔记本括号价格可在自身单元格第二行、四档建议价在自身单元格2×2展示，整股仍是一个表格行。更窄移动屏回退不作为本轮电脑同屏验收结果。

唯一移除：悲观合理价差独立列及对应排序选项。业务/ETF、融资三维信息、收盘/今日/本月、全部保留趋势指标、PE/FCF、since、四档建议价、波幅、RSI及52周位置均保留；代码与价格不截断，完整名称保留。默认52周内进度升序、双向排序、JSON契约、Python计算、名单/评级、研究日期、两口径及原始压力情景模型不变。改动为App.tsx、index.css、相关浏览器测试及需求/规则/维护文档。

测试页：http://127.0.0.1:5173/tao-us-stock-dashboard/#/quality （同机本地，可导航持仓/活跃）。.cache/cr061-preview-server.mjs以隐藏Node进程仅监听127.0.0.1:5173；PID位于.cache/cr061-preview-server.pid，日志在.cache/cr061-preview-server.log/.err。只读生产data_date=20261210快照缓存在.cache/cr061-preview-data；历史图按需只读取生产，未改public/data占位与研究日期。

真实数据预览：三列表×七种电脑宽度（1024/1279/1280/1366/1440/1536/1920）×两口径42组通过。质量100、持仓46、活跃101；完整18/16列在容器及窗口内、表格与整页均无横向溢出、整股单行、数值主值至少10px、悲观独立列及排序移除、所有其他列可见通过。最长股票代码/大金额及括号价格边界另有回归。整体最大行高165px（长风险/研究子信息影响，常规股票行更矮），无纵向分组大块；浏览器错误0。截图已人工检查。证据：.cache/cr061-preview-result.json、cr061-preview-*.png、cr061-check-preview.mjs。

工程验证：201 Python、4 Node、lint/build通过。浏览器本轮163项完成覆盖验证：全量首轮147项通过，两项箱体首次page.goto超时及一项research过渡期溢出检查失败，触发max-failures后另有1项中断、12项未跑；随后补跑15项14项通过，唯一首箱体仍有冷启动超时，再以原30秒超时本机重试一次后通过（Playwright明确标记flaky）；被中断的research/A基准专项也单独通过。其余保留/删除列、排序、布局、since、旧快照、详情和风险回归通过。不得把该记录表述为无flaky的一次全过；本机箱体首导航冷加载仍是环境限制。生产测试配置、时限和部署门禁均未改；.cache/cr061-direct.config.ts仅用于本机Chrome启动参数。用户确认后发布仍须跑原云端完整门禁。

发布状态：没有commit/push/部署，线上仍是CR-060。用户必须先确认这版电脑测试页，再授权发布。

## CR-060 / UI-054 已发布并线上验证（2026-12-10）

用户明确授权“发布吧”。功能提交 `aaa2546549ccfa8b41efd09415d6d713d86c82dc`，Actions [48737075821](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/48737075821) prepare、checks/regression、build及deploy全部成功。云端201 Python、4 Node、151 Chromium（一次全通过，3.1分钟）及lint/build通过，覆盖下方本地待发布状态。

线上data/update-state.json revision与功能提交一致，data_date=20261210，纽约生成2026-12-11T02:37-05:00。440行情成功/1失败/0停牌，880历史文件/0图表错误。失败仅隐藏池WEAV：两口径目标日20261210缺失，最后可用20261023；没有推断停牌或把失败写成成功。质量池100只行情完整，独立箱体100条、0错误，与主表时间一致。持仓46、活跃101、隐藏池234及质量100的成员规模不变。

真实线上无mock检查：三列表×七宽度（320/390/768/1024/1279/1440/1920px）×两口径42组；每组逐行核对五项/八项指标与生产JSON、全部字段可见、容器内边界/无横向滚动、MetricLine字体至少10px。390/1440px下三列表两口径逐项双向排序共144次核对，排序不改变可见字段；缺失置后、同值代码排序、进入列表及A/B/C分档恢复52周内进度升序均通过。指标选项控件已移除；质量100只全部八项同时显示。浏览器错误0，桌面/手机截图核验通过。

9份静态研究快照及稳定标准JSON逐文件与仓库一致，原评级/研究日期没有因发布或行情刷新续期。JSON契约、金融公式、数据源、原有since 11/20及两口径均不变；本次改动文件为App.tsx、index.css、相关浏览器测试与需求/列规则/发布文档。临时线上证据：.cache/verify-cr060-online.mjs、.cache/cr060-online-result.json、.cache/cr060-online-*.png。仍保留既有研究覆盖限制；质量页完整字段分组增加每股纵向占用。

发布时本机Git代理127.0.0.1:10808不可用，使用仅对命令生效的 `git -c http.proxy= -c https.proxy=` 完成同步与推送，没有改全局代理。后续文档提交使用[skip ci]记录本次结果；页面功能版本以上述功能提交为准。

## CR-060 / UI-054 发布执行（2026-12-10）

用户本轮明确授权“发布吧”。沿用2026-12-09已完成的本地验证，提交并推送main，由既有部署流程执行全回归、真实行情生成及Pages部署，完成后记录Actions及线上验收结果。没有改变部署门禁、数据口径或人工研究日期。

## CR-060 / UI-054 本地实现与验证（2026-12-09，未发布）

取消行情主表的指标切换选项；持仓/活跃五项趋势指标固定显示，质量页同时增加三项价值指标。排序仅影响行顺序，进入列表及分档仍默认52周内进度升序，缺失/停牌置后。质量页采用手机两栏、768px起四栏的带标签分组，字段名可双向排序，公共排序选择器覆盖全部排序字段。保留各项价值详情、52周高低价、since 11/20和两口径。

变更文件：src/App.tsx、src/index.css、tests/browser相关回归，以及AGENTS、REQUIREMENTS、CHANGE_REQUESTS、COLUMN_RULES、CHANGELOG。本轮不改变金融计算、CSV成员/评级、研究日期或JSON契约；纯展示与交互修改，未刷新真实行情，线上数据日期与生产研究覆盖沿用CR-059记录。

验证：Python 201项通过（Windows用 `.venv/Scripts/python.exe -X utf8 -m unittest discover -s tests -v`；未指定UTF-8时原有两项测试会按GBK误读中文JSON）；Node 4项通过；lint及build通过。Chrome全回归151项中148项首轮通过，3项箱体测试首次page.goto等待load超时，随后 `--last-failed --workers=1` 全部通过（3/3），最终失败清单为空。覆盖320/390/768/1024/1279/1440/1920px、双口径、五项/八项固定展示、每项双向排序、导航默认值、旧快照、缺值、金融不适用、停牌和单行数值边界。新增390/1440px八项同时可见、排序时字段集合恒定和字段名排序专项；桌面/手机截图人工检查通过，临时证据在.cache/cr060-quality-{390,1440}.png。

环境说明：本机Playwright下载版Chromium不存在，使用已安装Chrome（PLAYWRIGHT_CHANNEL=chrome）验证。没有修改生产门禁或测试超时来规避加载问题。尚未commit/push/部署，线上仍为CR-059；质量页一次显示更多字段，单只标的纵向占用增加。

## CR-059 / RES-023 / DATA-045 / UI-053 已发布并线上验证（2026-12-09）

功能提交83969f80a800ae88d729a1cd7d0e5df47242b0ca，Actions [48402518509](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/48402518509) prepare、checks/regression、build及deploy全部成功；201 Python、4 Node、149 Chromium及lint/build通过。本段覆盖前述待部署记录。

线上版本标记与功能提交一致，data_date=20261208、纽约生成2026-12-09T15:57-05:00；440行情成功，失败1，明细：WEAV：adjusted: Ticker 'WEAV' has no usable daily bars.；WEAV：raw: Ticker 'WEAV' has no usable daily bars.。质量100行情及100独立箱体结果全部可用、箱体0错误、版本/数据日与主表相同；原持仓46/活跃101/高风险234归属及since 11/20保留。

真实网站无mock核验100只与用户V4清单、S39/A54/B7筛选、质量行情及箱体标题区两个独立链接、本期报告100条、稳定标准页与机器规则JSON一致；全部研究静态快照逐文件与仓库相等。七屏宽×两口径×三价值视图42组，每组100行逐行数值、since基准价和布局/字号检查通过，MetricLine>=10px，无横向溢出，浏览器错误0；PG/NKE两口径线上历史基准与公式一致。

质量评级与交易吸引力分开展示，未用无定义阈值生成自动等级；S/A/B和财务/融资/治理完整性分离。当前PE100、五年年度中位数比较99（HOOD样本不足）、FCF95（5只金融/保险不适用）、压力价100、ETF99（LOGI待核），融资6完整/94部分，已知研究缺口如实保留。标准唯一维护入口quality_pool_policy.json，QUALITY_POOL_POLICY/UPDATE及AGENTS记录未来执行规则；新名单2026-12-09/2027-06-09确认更新，无自动换股，旧研究不续期。

变更及JSON兼容影响见下方本地记录与CR-059：评级/日期/稳定标准元数据和ETF分批快照为兼容扩展，旧Q/R/C不映射；价格、箱体、复权和since公式不变。当前PE在历史样本不足时独立显示，比较仍null。本次真实行情由云端生成，安全占位未写回。

## CR-059 / RES-023 / DATA-045 / UI-053 本地验证（2026-12-09，待发布）

用户新V4文案完整表格和末尾代码一致，100只S39/A54/B7；相对上一版6进6出，完整名单优先于文中历史“仅换ONON/EXPE”。CSV441唯一标的，持仓46、活跃101（30/36/35）、高风险234逐项保持。新增BRK.B/GWW/HOOD/MU/NVDA/TSLA，其中仅BRK.B/GWW/TSLA为新CSV；移出CL/GE/MCO/ONON/SANM/ZTS，ONON其他归属保留，5只专属退出研究归档。

稳定标准以scripts/quality_pool_policy.json为唯一内容入口，生成docs/QUALITY_POOL_POLICY.md及reports/quality-pool-policy.html/.json；执行流程docs/QUALITY_POOL_UPDATE.md，AGENTS与MONTHLY_REVIEW均指向它。两质量页标题区有独立“选股标准与更新规则”链接，保留本期报告、历史报告及半年用户确认更新。新名单2026-12-09/2027-06-09；不注册自动换股。标准明确成熟业务、自我造血、正常逆风容忍及重大财务风险门禁，稳定优先、价格不改质量评级，未知阈值不生成自动交易吸引力等级。

评级新增quality_rating/quality_rating_reviewed_at；旧quality_class只兼容读取，页面不把Q/R/C映射为S/A/B。S/A/B是用户明确给出的定性选择，不代表全量审计；融资和治理完整性独立。原94金融输入的日期/数值不续期，新6只真实获取财报整理表和Yahoo信息，3个新CSV公司取得原文、封面实发股数、部分资金事实和独立模型；全部原公司模型日期保持。质量池当前PE100、五年年度PE比较99（HOOD正PE年度样本不足）、FCF95（BRK.B/HOOD/IBKR/PGR/CB不适用）、压力情景100、分析师100。融资6完整/94部分，不把新增S评级改成clear。

ETF99，LOGI待核；新增6只核对新发行商文件，其余94原记录/日期不变。兼容fund_snapshots/row.fund_snapshot支持同基金分批真实来源，严格检验基金/身份/份额/日期/哈希；旧129历史证据原样保留。BRK.B显示、BRK-B查询、发行商BRK.B和B类标识084670702及公司1:1500经济权益说明已核对；不混A类。可见222公司212已核/10未核，治理228资产，旧研究日期保留。

回归201 Python、4 Node、149 Chromium、lint/build通过；真实行情data_date20261208、纽约2026-12-09 15:44，440成功/1失败（隐藏WEAV），880历史文件/0图表错误；活跃101与质量100扫描均0错误，隐藏池233/1。七尺寸两口径八视图112组逐行数值/单行/边界及MetricLine字号>=10px、S39/A54/B7筛选、箱体100结果、报告100条及稳定标准页通过，浏览器错误0。since 11/20精确两口径公式未变，旧快照/坏评级/混合字段/错基金引用及稳定链接白名单有回归；DST测试使用固定研究无关名单，保留实际评级未来日期门禁。

主要变更：CSV/评级输入与源快照、quality_pool_policy.json/标准生成器、QUALITY_POOL_POLICY/UPDATE、QualityListInfo/App/dataValidation、数据层配置/质量财务接入/ETF快照、各人工研究入口及本期docs/reviews。JSON兼容可选评级、日期、标准元数据及基金快照引用；不提升行情schema、不更改金融比较/箱体公式或复权口径；当前PE在历史不足时独立保留，比较仍null。真实行情不写回安全占位。

发布授权：用户本轮明确要求改后部署。实际发布、版本及线上验证以随后发布记录为准；当前研究限制如上，文案未核实的具体金额/增长率未冒称已核实事实。

## CR-057 / CR-058 已发布并线上验证（2026-12-09）

功能提交ff1be36bd06950d1a746ee55e6078075761e9360已push；[Actions48378639597](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/48378639597) prepare、checks/regression、build和deploy全部成功。195 Python、4 Node、145 Chromium及lint/build通过。本段覆盖此前“未部署”本地记录。

线上已确认update-state.revision与功能提交相等；data_date=20261208、纽约updated_at=2026-12-09T13:57-05:00；行情成功442、失败1。失败明细：WEAV：adjusted: Ticker 'WEAV' has no usable daily bars.；WEAV：raw: Ticker 'WEAV' has no usable daily bars.。质量100只均有行情与独立箱体结果，箱体0错误，数据/版本/日期与主表一致；研究静态JSON逐文件与仓库相等，旧2026-12-05报告链接保留。

真实网站无mock验证：七屏宽320/390/768/1024/1279/1440/1920×两口径×三新增视图共42组，每组100行逐行since及金融指标数值一致，无横向溢出/裁切，MetricLine实际字号>=10px；Q/R/C筛选50/20/30，持仓/活跃及A/B/C均显示since 11/20，PG/NKE两口径线上历史精确基准和收益公式相等。质量箱体100结果、报告100条及页头链接通过，浏览器错误0。名单归属持仓46/活跃101/高风险234/质量100；非质量归属不变。

覆盖与限制仍为PE100、FCF97（IBKR/PGR/CB不适用）、压力估值100、ETF99（LOGI待核）。融资4完整/96部分，未完成的净融资工具、偿债与可用资金等缺口继续展示，不因上线改成clear；研究/模型日期和半年确认更新规则保持。JSON兼容新增字段，真实行情由云端生成，安全占位不回写。

## CR-057 / CR-058 本地完成验证（2026-12-08，未部署）

用户确认since改为11/20；附件Quality Value 100替换已完成。关联DATA-043/044、UI-052、RES-022。CSV当前443唯一代码，高质量100（Q50/R20/C30），持仓46、活跃101（30/36/35）和高风险234的成员/归属逐项保持。新质量成员39、退出39，其中36新增CSV、32质量专属退出CSV；退出的研究与原成员行保存在2026-12-08-quality-removed-history.json，2026-12-05报告及历史链接继续可访问。

所有原since列改用2026-11-20精确同口径收盘；Python生成since_20261120_pct / close_20261120，不从旧11/5重标、不使用相邻交易日、不随跨年滚动。旧快照仍可读，新字段缺失显示—。真实884行（442只×两口径）逐一对照各自历史文件的11/20收盘及收益公式，全部一致。

质量页新增三个指标视图及Q/R/C筛选：当前PE相对五个完整财年年末正PE中位数；最近五个完整财年标准FCF中位数/同股权当前市值；悲观合理价及相对未复权现价差。五年年度PE样本不是日/月度中位数，至少3个有效样本；标准FCF未扣SBC或并购款，包含负数，不是可分配FCFE。IBKR/PGR/CB不套工业FCF，明确不适用。100只PE比较、97只FCF收益率、100只压力估值有效；两口径金融比较均使用同批未复权价。研究输入60天有效，压力模型单独按valued_at到期；名单半年到期2027-06-08，由用户确认更新，无新增自动名单或提醒任务。

公开StockAnalysis年度表格、Yahoo EPS/市值快照、原始年度输入、URL及哈希见quality-value-evidence和quality_value_inputs；新增36公司及PYPL原文索引见quality-primary-evidence。37组新/重做估值预算明确未来股东现金、持续经营、偿债、监管资本、再投资与稀释条件，不从现价/机构价打折；其余5组保留11/06、58组保留12/05。37组预算不代表完整偿债/融资尽调。质量池融资4完整/96部分，未知不改clear；新36原文取得并初筛，股本增长、潜在工具净余额及受限资金/12/24月偿债仍有缺口。新36融资资金轴as_of与实际年度现金流期末一致，不以较新的SEC申报期续期该数字。

ETF核实99，LOGI尚未找到合格的美股行业ETF直接持仓证据，明确待核实；未以不同海外证券/衍生品填充。独立质量持仓快照及原始行/哈希留档；原129公司历史快照不改。可见224公司214已核实/10未核实，治理覆盖230资产（含6非公司），旧公司研究日期保持，MPWR原事件和12/05日期归档而非删除历史风险。分析师100有参考，未知原报告日保留null，逐行抓取时间保留真实时区。

验证：195 Python、4 Node、145 Chromium完整回归及lint/build通过。实际生成data_date=20261208、纽约updated_at=2026-12-09 01:08；442行情成功/1失败（隐藏池WEAV，最后可用20261023），884历史文件/0图表错误；活跃101与质量100扫描均0错误，隐藏池233成功/1错误。质量7宽度320/390/768/1024/1279/1440/1920×两口径×八视图共112组，每组100行，逐行数字、边界、单行与实际MetricLine字号>=10px全部通过；Q/R/C筛选50/20/30、箱体七尺寸100结果、报告100条及来源、0浏览器错误。后续增加财年末/重复年度校验，真实数据全部字段重现完全一致。

主要变更：scripts/stock_list.csv、quality_value_inputs.json、data_pipeline/indicators.py与quality_value.py、config/yfinance_client/generate_dashboard；人工融资/治理/估值入口及其public/data研究快照；src/App、QualityValueCell、dashboardData/dashboardSort/dataValidation；copy_quality_report、相关Python/浏览器回归与本轮docs/reviews。需求、列规则、指标/架构、CR、CHANGELOG及AGENTS同步。JSON兼容新增可选质量字段和11/20字段，不提升行情schema；公共安全占位未写入真实行情。

发布状态：本轮未commit/push/部署。前一轮CR-056功能503bd3f / Actions47625736524已确认云端成功；该结论不代表本轮CR-057/058已上线。剩余风险为Yahoo上游供给、金融近似/条件假设、LOGI ETF与融资三维研究缺口，均保留在页面/报告中。

## CR-056 / RES-021 / DATA-042 本地修正验证（2026-12-05任务，待发布）

用户指出CR-055页面已上线但ETF、业务、风险和价格大量缺失。复核初始缺口为业务88泛化、ETF/治理90未覆盖、融资/情景估值/分析师88未覆盖，另CMG/DOCU估值2026-10-02超60天。本轮不是页面样式修补：细化100业务、补全100发行商实际持仓、取得100分析师汇总、建立/重做90组逐公司条件现金流预算，10组仍有效旧模型保留2026-11-06日期。原件来源及缺口见quality-columns.md和三份quality-*-evidence.json；入选报告补充MPWR及字段研究说明。

金融核实边界：融资10条保留原完成记录、90条部分核实，74条新增合格实发股数比较；未完整重建净工具余额、受限/母子资金及12/24月偿债，所以没有把partial改成clear或声称全量完成尽调。90组价格是研究者独立FCFE/股数/融资/折现预算，不是已披露预测或市场价折扣，条件不成立须重做。FX、TSM ADS、NVO A/B和IBKR上市A类/非控股/客户资金分别处理；普通股最坏可能归零，压力档不是保证底价。

ETF独立quality-sector-etf-review.json核对100（新增90、重核10），原129历史证据文件不改；运行时重合股优先新快照且CSV仍唯一选择基金。219可见公司210有证据、原9未找到不变。新增VanEck官方来源同时通过前后端白名单，记录原始行和哈希；AEM交叉挂牌同类股不与不同ADR混同。业务变化仅同步隐藏池重合CMG/DOCU/MCD/NKE的business，其财务评级/研究日期不改。

治理可见覆盖225资产，旧135条全部事实/事件/到期日期不变，仅加原真实reviewed_at；新90条读入本轮文档来源，MPWR Q3税务内控缺陷截至9/30未整改，controls/disclosed/elevated，不推断造假或生存危机。公开根日期为最近批次，逐行日期独立；机构参考可选逐行fetched_at保留其他339行与旧全池抓取日，quoted_at仍null，不伪造报告日。兼容可选字段与新ETF文件，不改金融公式、名单、更新频率或半年元数据。

验证189 Python、4 Node、lint/build通过；135 Chromium完整通过，新增VanEck白名单/仿冒主机断言后对应10项再验通过；融资/估值/治理原生成器复现全部rows一致，估值--require-complete为433 available/0 pending/6不适用（这不是433家公司现价或全面尽调保证）。质量池100三档及分析师价均有明确来源/模型，90估值日2026-12-05、10为11/06；融资100均有记录、90仍partial。

真实行情隔离.cache/cr056-real/data：data_date20261204、updated_at纽约2026-12-06 02:43；437成功/2失败（原活跃SITM不足2根、隐藏WEAV缺目标日），874历史文件/0图表错误；活跃100/1错误、隐藏233/1错误、高质量100/0错误。质量100行全部4价非空/ETF证据100，70组两口径五视图七尺寸逐行since数值、单行、至少10px字号及全部单元格边界通过，箱体七尺寸100扫描结果及报告100卡片、0浏览器错误。测试源码和HTML变动时的Vite导航打断已在稳定源码下重验，不放宽断言。

全439成员/身份/归属及非本池CSV字段逐项与发布基线一致；原129ETF历史及名单半年日期保留。功能待push和线上验证，以下旧本地/线上状态以最新发布记录为准。

## CR-055 / UI-051 / DATA-041 已发布验证（2026-12-05任务）

功能提交af4a79894ae097c1a0d266dae26d50fbf207eaa9已push；[Actions47619155443](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/47619155443)的prepare、checks、build、deploy全部成功。云端187 Python、4 Node、132 Chromium、lint及build全部通过。此前“本地实现/尚未发布”均为阶段记录，以本段为最终状态。

线上[高质量股观察列表](https://icefly1991.github.io/tao-us-stock-dashboard/#/quality)和[高质量股箱体观察](https://icefly1991.github.io/tao-us-stock-dashboard/#/quality-boxes)已可访问；两页小标题链接[100只入选理由与研究报告](https://icefly1991.github.io/tao-us-stock-dashboard/reports/2026-12-05-quality-pool.html)。update-state.revision与功能提交一致，data_date20261204、updated_at纽约2026-12-06 01:47（来自实际发布元数据，区别于本地任务日期）。线上持仓46、活跃101、隐藏高风险234、高质量100；新池两口径均100可用，箱体100扫描/0错误，报告100卡片，研究2026-12-05/半年复核2027-06-05未推进。

云端行情437成功/2失败、874历史文件/0图表错误。SITM原活跃成员本批历史不足两根，活跃箱体100成功/1错误；WEAV隐藏池仍缺目标日（最后可用20261023），高风险箱体233成功/1错误。两项均沿用普通单只失败规则，未伪装成功、停牌或以旧价填新价；高质量池不含这两只，行情及扫描100/100成功。新页错误提示只统计本集合，其他页缺失提示保留。

线上复验：真实100行、两口径、五视图、320/390/768/1024/1280/1440/1920共70组逐行since数值、所有单元格/页面边界、单行与实际字号至少10px；since升降排序、高质量箱体七尺寸全部100结果、报告100卡片及0浏览器错误通过。静态原7份研究文件及新quality-review共8份逐JSON对比一致；报告JSON与已确认研究快照一致，行情未刷新研究日期。证据.cache/cr055-live.log、cr055-live-assets.log及cr055-live-quality/boxes截图（不入Git）。

契约兼容扩展与未完成专项核查范围见CR-055、COLUMN_RULES；未创建自动换股或外部提醒。页面到期提示后由用户确认更新。当前无需用户操作账号或密钥。

## 2026-12-05 · CR-055 / UI-051 / DATA-041 本地验证（尚未push/部署）

用户确认RES-020的100只名单，要求仿照活跃列表新增行情页与箱体页，并仅在小标题区链接入选理由。已实现#/quality、#/quality-boxes及报告静态发布副本；CSV quality=quality唯一管理成员，与旧集合可重合。原351行所有身份、名称、归属、业务、ETF字段逐项不变，追加88只，共439唯一证券；原持仓46、活跃101、高风险234不变。

兼容影响：dashboard新增quality集合；quality-boxes.json沿用v4，所有箱体输出兼容增加collection_id，质量页强制核对quality身份；不改原指标、箱体算法、旧字段、静态研究日期或更新频率。quality-review.json单独保存2026-12-05/2027-06-05；北京时间到期仅在页面提示，用户确认后手动研究更新，未注册外部提醒或自动换股。报告由copy_quality_report.mjs在dev/build/pretest复制，源文件在docs/reviews，未在前端另存成员映射。新页估值与融资覆盖含未覆盖成员，未核实不显示为已完成。

验证：187 Python、4 Node、lint及build通过；完整132 Chromium通过（本机Chrome、原配置断言/时限/并行数，临时配置仅复用独立Vite服务避免Windows服务进程退出等待）；最终覆盖摘要修正后45项相关浏览器再验通过。新页报告链接、独立集合/缺数据错误、错池拒绝、两口径/五视图、since排序/缺值/停牌、半年北京时间边界、元数据坏日期/链接及重试均覆盖。

真实行情：隔离输出.cache/cr055-real/data，data_date=20261204、updated_at纽约2026-12-05 15:16。438成功/1失败（隐藏池WEAV缺目标日，最后可用20261023），876历史文件/0图表错误；活跃101/0错误，隐藏池233/1错误，高质量100/0错误。质量集合两口径均100，箱体100只全部有扫描结果，4只已验证+1只待观察；不会为凑100候选改变箱体过滤。

真实页面：质量100行、两口径、五视图、320/390/768/1024/1280/1440/1920共70组逐行since数值、全部单元格边界、单行及至少10px字体验证；质量箱体七尺寸全部100扫描结果、报告100卡片可达、0浏览器错误，截图已目检。原静态研究快照未修改。仓库dashboard安全占位未覆盖，真实数据仅在忽略目录。

限制：半年是研究复核周期；入池不代表现价合适或已经完成ETF/融资/治理/估值全部专项核查。真实质量池融资三维核实10、部分2、待核88；新增公司缺失保持待核。WEAV仍是既有上游缺价，未猜停牌。当前功能尚未发布，不能把本轮本地证据当作线上状态。

# Operations Guide

## 2026-12-05 / NFR-003：部署回归中的静态价格样例过期修复

用户选择方案一，仅修复测试日期依赖。12/01至12/05共18次连续失败；抽查[12/01首轮](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/46621272492)及[12/05最新轮](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/47546730318)，均为dashboard建议价比较测试期望below、实际equal（乐观 · 已过期），115项浏览器用例通过，数据build/deploy被跳过。样例valued_at固定2026-10-01，执行日进入纽约12/01即超过60天。最后实际发布为[11/27](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/46047840354)，构建数据日20261127；11/28最后绿色run仅prepare成功、其它阶段跳过。

修复将建议价有效展示测试的浏览器时间固定为2026-10-01T16:45:00Z，仅作用于该用例，保留全部原断言。新增两个页面用例使用2026-12-01T04:59:59Z和05:00:00Z，分别是纽约11/30最后一秒（距估值60天）及12/01午夜（61天）；浏览器仍为Asia/Shanghai，验证日期按纽约计算。覆盖有效价格/涨幅/比较色、过期主表三价及价差退出、详情历史价格/中性色/原文来源保留。既有纯函数边界、名单日期和ETF过期用例保留，审查其它测试未发现需用真实日期维持的价格比较断言。

本地过程：首次定向5项断言通过，但仓库webServer在Windows退出等待，手动终止；全套改用.cache/playwright-date-fix.config.ts连接独立Vite 4174，继承原测试、30秒超时、零重试、Asia/Shanghai及桌面Chromium配置，只关闭自动webServer管理并更改本地端口。初版将时钟放在dashboard的beforeEach，全套116通过/2失败（复制提示、K线弹窗）；最终收窄至仅价格比较用例，重新执行完整回归。此临时配置和本机Chrome通道不提交，仓库CI及部署门禁不变。

最终本地验证：183项Python、4项Node、lint及TypeScript/build通过；最终代码完整118项浏览器回归中116通过、2项1920px布局用例因Execution context was destroyed中断，原断言单独复跑2/2通过（5.9秒、正常exit 0）。全部118项已逐项验证，但不声称单次全套无失败；导航中断证据保留于.cache/date-fix-{watchlist,research}-navigation-error.md。临时本地Vite已停止。生产源码、60天规则、金融公式、JSON契约、CSV及所有人工研究日期均无变更；本轮为测试与文档修改，未运行真实Yahoo生成或push部署，不能声称线上恢复。

### NFR-003 最终发布验证（2026-12-05）

修复提交6ede6f84e1fea88f28e412c7ef783ed71ffbd9f3已push到main，[Actions 47558340234](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/47558340234)的prepare、checks/regression、build、deploy全部success，覆盖上文“未push部署”的本地阶段状态。云端183项Python、4项Node、lint、TypeScript/build及118项Chromium回归全部一次通过（浏览器2.0分钟、正常结束），部署门禁和零重试策略未改动。

真实Yahoo第一轮生成成功：目标/实际data_date均20261204，350只行情成功、1只失败、0停牌；失败为隐藏池WEAV缺目标日，最后可用20261023，不推断停牌、不删除成员。700份历史文件、0图表错误；活跃箱体101处理/0错误，隐藏池233处理/1错误（WEAV）。不能称全CSV零失败。

线上HTTP200实读核验：update-state.revision精确匹配6ede6f84，dashboard与marker的data_date均20261204，updated_at纽约2026-12-05 14:17（-05:00）。两口径各350行，持仓46及活跃101成员全部有本批行情。7份静态JSON（analyst-targets、financing-review、governance-review、list-review、pool-review、sector-etf-review、valuation-scenarios）与仓库解析后完全一致，名单和研究未续期；JSON契约及生产60天规则不变。本地核验脚本.cache/verify-date-fix-release.py和结果.cache/date-fix-release-verification.json。剩余限制是Yahoo/WEAV上游行情缺失；发布成功不代表未来上游请求永久可用。

## UI-048 / CR-052：52周高低百分比及价格单行（2026-11-08）

**已发布并线上验证**：a0f1fc6 / [Actions42541465983](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/42541465983)的prepare/checks/build/deploy全部成功。云端181 Python、4 Node、109 Chromium及lint/TypeScript/build通过，浏览器正常结束。真实行情350成功/1失败（隐藏池WEAV目标日20261106缺行情、最后20261023），700历史文件/0图表错误，活跃箱体101/0、隐藏233/1；不称全CSV零失败。

线上revision=a0f1fc6032ffc571b5a33472b92ec97dd643e02c，data_date20261106，纽约updated_at=2026-11-08 19:45（-05:00）。持仓46行/活跃101行、1440/1024/390px、两口径、进度/距高/距低三视图共36组逐行检查通过：文字与JSON完全匹配，完整百分比及括号价格在同一行，实际文字矩形不超容器、页面与表格无横向溢出。线上本批文字实测最小字号10px（1440为12px），桌面/手机截图已检查。72个文档本地文件链接通过；JSON契约及其它研究/名单日期无影响。剩余上游限制仍为隐藏池WEAV缺行情；本地Windows runner退出等待由本次云端正常结束补齐验证。

用户要求“全部改成一行”，覆盖CR-051窄列可换行选择。App将背景列及对应主指标百分比与括号价格合成MetricLine；桌面优先分配更宽列，MetricLine用ResizeObserver按实测可用宽度适配完整字号，随内容/口径和宽度变化重新测量。不修改字符串/精度，不裁切、省略或隐藏，手机仍为原字段分组。新增src/MetricLine.tsx，修改App.tsx/index.css及layout.spec.ts；需求/CR/列规则/AI入口/CHANGELOG同步，无新依赖或架构决策，JSON/公式/名单/研究日期均不变。

本地181项Python、lint/TypeScript/build通过；Chrome全套109项逐项通过，布局回归覆盖三主表五指标/两口径、320/390/768/1024/1440/1920，加入123456.78高价、0.000123低价及98765.4%长百分比，检查完整文字实际边界与单行高度、单元格和页面无溢出。1440/1024/390截图已检查，1024高低两列均一行。Windows本地runner仍在全部用例输出后等待退出，手动停止，不将其称为正常退出；最终以云端正常结束验证。纯展示修改不在本地刷新行情，push后由现有Actions完成真实行情与部署验证，结果另行补记。

## CR-051 / UI-047 / DATA-039：52周高低点价格（2026-11-08）

**已发布并线上验证**：40ca87d / [Actions42471223891](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/42471223891)，prepare/checks/build/deploy全部成功；云端181 Python、4 Node、109 Chromium及lint/TypeScript/build通过，浏览器正常成功退出。真实行情350成功/1失败（隐藏池WEAV目标日20261106不可用，最后20261023），700历史文件/0图表错误；活跃箱体101/0，隐藏箱体233/1（同一WEAV），不声称全CSV零失败。

线上revision=40ca87d2e307cebab795edecee7c233c5c0257c4，data_date20261106，纽约updated_at=2026-11-08 05:27（-05:00）。持仓46行/活跃101行，1440/1024/390px、两口径和进度/距高/距低三视图共36组复验通过；所有出现高/低百分比的单元格与同批JSON逐行匹配，包括短历史—、对应主指标泡泡及括号价格，页面/表格无横向溢出，桌面和手机截图已检查。示例GEMI未复权距高-85.7%（$17.23）、距低+6.5%（$2.31）。77个受影响文档本地文件链接检查通过。JSON仅增加可选字段，其它研究/名单日期不变；剩余上游限制为隐藏池WEAV缺行情，本地Windows runner退出等待已由云端正常成功结束验证补齐。

同一252条窗口的最高high/最低low由indicators.py直接输出为可选high_52w/low_52w，两口径独立，最多8位小数；前端在对应百分比后加括号价格，背景列与主指标泡泡一致，旧字段缺失括号—，短历史/停牌整体—。相关代码为indicators.py、App.tsx、dashboardData.ts、dataValidation.ts、index.css；测试增加滚动窗口边界、两口径、缺值/旧快照、指数/加密单位与错误字段校验。需求/CR/逐列索引/指标/架构/AI入口及CHANGELOG同步。按背景边界列数量分配略宽列，窄屏原分组布局保留，不裁切或隐藏字段。

本地181项Python、lint、TypeScript/build通过；Chrome全套109项逐项通过，随后针对最终列宽复验32项布局/括号价格用例逐项通过（含320至1920px/五视图/两口径/暂隐池恢复回归）；1440/1024截图目视核验。首轮测试期间热更新导致3个用例导航错误，停改后全套复跑均通过；Windows runner同前次在结果全部输出后等待退出，停止测试进程，不把进程停止报为正常成功退出。最终云端checks正常结束方可认定发布验收完成。

JSON仅兼容新增high_52w/low_52w，旧快照可读；百分比公式、排序、252条要求、CSV、箱体及人工研究/名单日期不变，无新依赖。此次数据层变化由push触发Actions完成真实行情生成及部署验证，最终结果另行补记。

## UI-046 / CR-050：52周进度距高点列（2026-11-08）

**已发布并线上验证**：功能提交204043d，[Actions 42468546006](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/42468546006)的prepare/checks/build/deploy全部成功。云端180 Python、4 Node离线检查、107 Chromium及lint/TypeScript/build通过，浏览器正常成功退出。真实行情350成功/1失败（隐藏池WEAV目标日20261106不可用、最后20261023），700历史文件/0图表错误；活跃箱体101/0，隐藏池箱体233/1（同一WEAV缺行情），不称全CSV零失败。

线上update-state revision完整匹配204043dd97090dd7f5302510241a21f22929613a，data_date=20261106，updated_at纽约2026-11-08 04:50（-05:00）。持仓/活跃在1440/390px、复权/未复权共8组检查通过：距高点与同批JSON一位小数完全一致（持仓GEMI -85.7%、活跃LMND -60.4%），页面与表格均无横向溢出，桌面和手机截图已检查。无名单或研究日期变化，JSON契约无影响。剩余上游限制为隐藏池WEAV缺行情；本地Windows测试runner等待退出不影响本次已成功完成的云端回归。

在距52周低点旁增加距52周高点，复用distance_52w_high_pct；共用指标列表同步表头、普通行与停牌占位，网格数增1。变更源文件为src/App.tsx、src/index.css及tests/browser/sorting-month.spec.ts；需求、CR、逐列索引、指标定义、AGENTS和CHANGELOG同步。既有REQ-004文档整理随本轮保留并提交，历史验证不冒充本轮新研究。

本地验证：仓库.venv Python 180项通过，npm.cmd run lint及npm.cmd run build通过（含TypeScript与测试类型检查），130个受影响文档本地文件链接存在，git diff --check通过。默认Playwright Chromium无法正常启动，改用已安装Chrome（PLAYWRIGHT_CHANNEL=chrome，trace=off），全套107个用例均逐项通过，覆盖三主表五指标/两口径及320/390/768/1024/1440/1920px，新增列双向排序/同值/缺失/停牌占位和表头切换亦通过；Windows本地runner在全部用例输出后仍等待退出，不能称该进程已成功退出。1440/1024/390截图已目视核验，无字段丢失或横向溢出，1024文字随列宽正常换行。

无数据层、symbol或依赖变化，本地不重新抓行情，不推进名单、估值或任何研究日期；JSON契约影响为无。推送后由现有Actions执行真实行情生成及Pages部署，发布前不得把本地截图称为线上验证。Git本机代理失效，使用单次git -c http.proxy= -c https.proxy=连接，不修改用户全局代理设置。生产结果另行补记。

## 当前生产基线

- 仓库：`https://github.com/icefly1991/tao-us-stock-dashboard`
- 页面：`https://icefly1991.github.io/tao-us-stock-dashboard/`
- Pages Source：GitHub Actions，已启用
- 2026-09-15 [首次端到端验证](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/34970500432)：10 个 Python 测试通过，42/42 个标的成功，复权与未复权各 42 行，失败 0，`data_date=20260915`，构建与部署成功

该基线只证明当次发布成功。排障时必须查看最新工作流和页面 `data_date`，不能据此假设 yfinance 永久可用。

## 首次部署或仓库迁移

1. 将代码推送到名为 `tao-us-stock-dashboard` 的 GitHub 仓库。
2. 进入 `Settings -> Pages`，把 Source 设为 `GitHub Actions`。
3. 进入 `Actions -> Deploy Dashboard`，手动运行一次。
4. 确认 Generate、Python tests、Build frontend、Deploy 四个阶段均成功。

项目不使用行情密钥，不需要配置 GitHub Secrets。

当前仓库已经完成上述步骤；日常不需要用户手工运行。

## 谁负责什么

- 用户：确认标的和含糊代码；批准指标、数据源、频率和页面方向变化；处理仓库账号权限、付费服务或敏感凭据。
- AI/开发者：维护代码、测试、文档、工作流；验证 symbol 和真实数据；排查失败并提交修复。
- 自动化：工作日收盘后获取数据、测试、构建并部署。

## 添加或修改标的

1. 编辑 `scripts/stock_list.csv`。
2. 特殊资产先在 yfinance 验证查询 symbol。
3. 运行 `python scripts/generate_dashboard.py`。
4. 检查终端失败数及 JSON 的 `errors`。
5. 运行 Python 测试、lint 和 build。
6. 更新 `docs/CHANGELOG.md`；若改变既有规则，先建立 CR。

## 常见问题

### 某只标的不显示

- 检查 `symbol` 是否为 yfinance 使用的代码。
- 检查是否刚改名、换代码或退市。
- 查看数据生成日志及 `dashboard.json.errors`。
- 至少两条有效日线才会显示；历史不足 250/252 条只会让长期指标为空，不会删除整行。

### 当天数据没有更新

- 比较页面的 `data_date`，不要只看 `updated_at`。
- 美国节假日没有新日线；GitHub 定时任务也可能延迟。
- yfinance 上游日线可能在收盘后延迟可用，可稍后手动重跑工作流。

### 全部下载失败

- 查看 GitHub Actions 是否能访问 Yahoo 数据源。
- 检查 yfinance 版本升级或上游限流错误。
- 不要用空数据覆盖有效 JSON；当前生成脚本会保留旧文件。

### GitHub Pages 空白或资源 404

- 仓库名称必须与 `vite.config.ts` 的 `base` 一致。
- Pages Source 必须设置为 GitHub Actions。
- 检查前端构建和 Pages artifact 上传步骤。

## 发布前检查清单

- [ ] `python scripts/generate_dashboard.py`
- [ ] 成功/失败标的数量符合预期
- [ ] `python -m unittest discover -s tests -v`
- [ ] `npm run lint`
- [ ] `npm run build`
- [ ] 页面能切换复权模式和五个长期指标
- [ ] 缺失指标显示“—”并排在末尾
- [ ] CHANGELOG 已更新
- [ ] `AGENTS.md` 的一次读懂摘要已与正式需求同步

## 多列表验证

DATA-007 / UI-002：生成时下载 133 个唯一代码，原列表 42、新列表 100、A/B/C 为 30/35/35。检查 collections 的代码和 summaries，以及页面两种口径下的列表切换。失败代码不删除或猜测替换，按 errors 排障。Windows 可使用 .venv\Scripts\python.exe 和 npm.cmd 执行命令。

### 2026-09-18 多列表生产验证

[运行 35295285660](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/35295285660) 已成功部署 ec2ed60。13 项 Python 测试、lint、build 通过，成功 131、失败 2（PSTG、CFLT），两口径各 131 行，data_date=20260917。原列表 42/42、新列表 98/100，A/B/C 分别 30/30、33/35、35/35。PSTG 的 P 映射已准备但待 CR-002 用户确认；CFLT 保留为缺失成员（已收购停止交易）。本地请求因 Yahoo 限流 0 成功 / 133 失败，data_date 不可用，未覆盖占位文件；真实验证以云端运行及线上 JSON 为准。

2026-09-18 验证：[运行 35319942727](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/35319942727)，功能提交 dfa84c7；14 项 Python 测试、lint、build、Pages 部署通过。真实数据成功 132、失败 0、停牌 1；两口径各 132 行，data_date=20260918。PSTG 使用 symbol=P，CFLT 独立 suspended 元数据。新列表 99 只有行情 + 1 只停牌，原列表 42 只有行情。

本次变更文件：AGENTS.md、README.md、docs/ARCHITECTURE.md、docs/CHANGELOG.md、docs/CHANGE_REQUESTS.md、docs/DECISIONS.md、docs/REQUIREMENTS.md、docs/OPERATIONS.md、public/data/dashboard.json（仅安全占位与停牌身份）、scripts/stock_list.csv、scripts/data_pipeline/config.py、scripts/data_pipeline/summary.py、scripts/data_pipeline/yfinance_client.py、scripts/generate_dashboard.py、src/App.tsx、tests/test_collections.py。需求 DATA-008/UI-003；JSON 仅新增可选 suspended，原行情行和金融公式不变。风险：停牌配置需按核实结果维护，上游可用性仍取决于 Yahoo；普通取数失败不会被标记为停牌。

## UI-004 浏览器回归

安装临时浏览器检查依赖（不影响生产依赖）：`npm.cmd install --prefix .cache/browser --cache .cache/npm playwright --no-audit --no-fund`。本机须有 Edge。启动 `npm.cmd run dev -- --host 127.0.0.1 --port 5174` 后运行 `node tests/ui-regression.cjs`。可以用 DASHBOARD_TEST_URL 指定其他地址。测试从占位 JSON 生成明确标记的合成数据，仅拦截浏览器请求，不写入产品数据；验证 5 个列表 × 2 口径 × 5 指标的完整排序、缺失和停牌、链接/刷新/前后退、390/768/1440 布局、首行无重叠、滚动吸顶和横向列对齐。

UI-004 已发布：[运行 35327105376](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/35327105376)，功能提交 844a8b6。14 项 Python 测试、lint/build、Pages 部署通过。浏览器合成数据回归覆盖 50 组排序、链接刷新/前后退、390/768/1440 吸顶与横向对齐。线上真实数据复核原列表 42、新列表 99 行 + 1 停牌，5 个指标升序；390/1440 首行完整可见且标题表头持续吸顶。云端成功 132、失败 0、停牌 1，data_date=20260918。

本次 UI-004 文件：src/App.tsx、src/index.css、tests/ui-regression.cjs、AGENTS.md、README.md、docs/REQUIREMENTS.md、docs/CHANGE_REQUESTS.md、docs/DECISIONS.md、docs/ARCHITECTURE.md、docs/CHANGELOG.md、docs/OPERATIONS.md。JSON 契约和金融公式不变；hash 链接无需额外服务器路由。无已知阻塞，手机宽度仍使用横向滚动浏览完整指标。

## 复制与 K 线检查（CR-004）

测试：`python -m unittest discover -s tests -v`（当前 21 项）、`npm run lint`、`npm run build`。本地 Vite 5174 启动后运行 `node tests/ui-regression.cjs` 和 `node tests/history-ui-regression.cjs`，使用合成数据拦截检查，不写入生产行情。后者覆盖持仓 43/OSCR 观察归属、复制及失败手动降级、悬停/固定/Esc/焦点返回、缓存、周日切换、口径、版本校验、重试、停牌无图表和手机窗口边界。

生成脚本新增 Chart files / Chart errors 日志；预期 133 个非停牌标的、两口径合计最多 266 个图表文件。图表失败独立记录，不影响有效榜单行；K 线文件 version（updated_at）必须与 dashboard 一致，避免不同发布批次混用。历史文件仅在工作流生成，不提交仓库；本地预览同步同一发布批次的 dashboard 和 history 文件。

EIKN 代码依据：[Nasdaq 上市记录](https://www.nasdaqprivatemarket.com/company/eikon-therapeutics/)，[Yahoo](https://finance.yahoo.com/quote/EIKN/)。实际取数验收以本次生成记录为准。


### 2026-09-19 CR-004 发布验收

[运行 35365878362](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/35365878362)，功能提交 5494105：21 项 Python 测试、lint、build、Pages 部署通过。data_date=20260918；榜单成功 133、失败 0、停牌 1。持仓 43（移出 OSCR，加入 EIKN/TTAN），观察列表 100（OSCR 保留）。

图表成功 130 只、两口径共 260 文件；6 个口径级错误对应 MNTN/ONON/IOT 三只股票：源数据最新日 OHLC 不一致，过滤后末日与榜单不同，因此显示暂不可用，不展示旧日冒充当前。原榜单指标未修改。此为剩余上游数据限制，后续每日生成会重新检查。

浏览器合成数据回归通过：原 50 组排序/吸顶/导航检查，以及复制、悬浮/固定、日周切换、复权、失败重试、版本拒绝、缺失提示、移动端边界。真实数据另验本地 5175 与生产页面的 EIKN/TTAN 图表、43 只持仓、OSCR 观察列表归属、MNTN 不可用提示及手机窗口；260 份历史 JSON 同步本地前逐份校验版本/代码/口径。

关联需求 DATA-009/UI-005/UI-006、CR-004、ADR-010。JSON 契约：榜单行新增可选 history_available，独立 data/history/{adjusted|raw}/{code}.json 新增 OHLCV 日/周线、实际区间、区间指标及 skipped_dates；原指标公式不变。实际行情及历史文件不提交仓库。

变更文件：scripts/stock_list.csv、scripts/data_pipeline/{config,indicators,history,yfinance_client}.py、scripts/generate_dashboard.py、src/{App,StockCopy,StockHistoryPreview,StockHistoryChart,icons}.tsx、src/clipboard.ts、package.json/package-lock.json、.gitignore、public/data/dashboard.json（安全占位）、tests/{test_collections,test_history}.py、tests/history-ui-regression.cjs，以及 AGENTS.md、README.md 和 docs 下需求、CR、ADR、架构、指标、变更日志、运行文档。


## 2026-09-19 CR-005 验收

需求 UI-007/DATA-010：名称纯文本，仅代码复制；观察列表移除 CFLT。持仓 43、观察 99（30/34/35），唯一代码 133，无停牌成员。JSON 结构和指标公式不变，通用停牌支持继续保留。

[生产运行 35373688987](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/35373688987)，提交 ee880f8：21 项 Python 测试、lint、build、Pages 部署成功。真实 yfinance 榜单成功 133、失败 0、停牌 0，data_date=20260918。K 线 262 文件，ONON/IOT 最新 OHLC 源数据不一致导致 4 个口径级错误，窗口明确暂不可用；MNTN 本次已恢复。

本地浏览器通过原 50 组排序/吸顶/导航与复制/K 线回归；真实本地页面确认 99 只观察、43 只持仓、名称无按钮、代码按钮保留、TTAN K 线正常。季度复核文档仅是研究规范和待配置模板，未注册自动任务，未应用建议的主观增删/分档。

变更文件：src/App.tsx、scripts/stock_list.csv、public/data/dashboard.json（安全占位）、tests/test_collections.py、tests/history-ui-regression.cjs、AGENTS.md、docs/{REQUIREMENTS,CHANGE_REQUESTS,CHANGELOG,DECISIONS,OPERATIONS,LIST_REVIEW}.md。研究代表性公司资料截至 2026-09-19，非全名单逐只尽调或当前估值审核。

线上另验名称按钮移除、观察 99/无停牌、TTAN 真实 K 线；首次图表网络加载超时，重试通过。最新 262 份历史文件已逐份校验同批版本并同步本地。

## DATA-011 名称数据修复

原因：CSV 中大量新增股票的 name 被初始化为 ticker；不是 React 重复渲染。数据源核实于 2026-09-19：[Nasdaq 股票目录](https://www.nasdaqtrader.com/dynamic/SymDir/nasdaqlisted.txt)、[其他交易所目录](https://www.nasdaqtrader.com/dynamic/SymDir/otherlisted.txt)。移除证券类别后保留公司名称；RH 现名确实与代码相同，显示 RH (formerly Restoration Hardware)，依据 [RH FAQ](https://ir.rh.com/resources/faq)。名称仅改 CSV，不增加行情请求、前端映射或 JSON 字段。

DATA-011 验收：补齐 91 条名称。21 项 Python 测试、lint/build 通过；本地与线上浏览器逐行检查两页面/两口径，133 条名称非空且不重复代码，持仓 43/观察 99、名称无复制按钮。生产运行 [35375181062](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/35375181062)，提交 c1c9951：真实行情 133 成功、0 失败、0 停牌，data_date=20260918；262 个 K 线文件，4 个口径级源数据错误沿用明确不可用提示。变更文件 scripts/stock_list.csv、AGENTS.md、docs/REQUIREMENTS.md、docs/CHANGELOG.md、docs/OPERATIONS.md；JSON 契约不变。长名称按现有布局省略，鼠标停留可查看完整名称；名称未来变更需维护 CSV。


## 2026-09-19 CR-006 名单更新

DATA-012/RES-003：按用户要求排除中概，边界 AOSL 因中国经营敞口从严排除。移除 FUTU/TIGR/LI/XPEV/BILI/ACMR/AOSL，增加观察 FIG/FSLY/POWL/HUT/WULF/ASTS/IONQ/CRSP。观察 100（30/35/35），持仓 43，交集 10，唯一代码 133。FIG 仅加观察归属，不新增重复行。

[生产运行 35420819068](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/35420819068)，功能提交 7a3399a。21 项 Python 测试、lint/build、50 组排序/吸顶/导航及复制/K 线浏览器回归通过；真实 yfinance 133 成功、0 失败、0 停牌，data_date=20260918，266 个 K 线文件、图表错误 0。之前 ONON/IOT 等图表不可用是历史数据源状态，本批已恢复。

变更文件：scripts/stock_list.csv、public/data/dashboard.json（安全占位）、tests/test_collections.py、AGENTS.md、docs/{REQUIREMENTS,CHANGE_REQUESTS,CHANGELOG,LIST_REVIEW,OPERATIONS}.md、docs/reviews/2026-09-19-ex-china.md。JSON 契约、榜单公式、数据源与更新频率不变。详细业务依据、波动证据、分类边界见研究记录。定时复核任务尚未注册，不因模板更新声称自动执行。

CR-006 最终复核：本地 5175 与线上页面均通过 100 只观察/43 只持仓、七只剔除、八只新增和两口径全部 16 个新成员 K 线及手机边界检查。266 份历史文件已逐份核验版本/代码/口径并同步本地；同批 60 日波动及流动性代理统计存入研究记录。

## 2026-09-19 UI-008 本地验证

52 周位置视图新增距 52 周低点列。变更文件：src/App.tsx、src/index.css、tests/ui-regression.cjs、AGENTS.md、docs/{REQUIREMENTS,CHANGELOG,OPERATIONS}.md。直接读取现有字段，JSON 契约、公式、数据源及排序均不变。

21 项 Python 测试、lint、build、开发页面浏览器回归通过；50 组列表/口径/指标检查新增列数及百分比（含缺失），390/768/1440 下同时验证原七列和新增八列的首行、吸顶及横向对齐。本地 5175 已构建并恢复原有真实行情及配套历史文件，行情日期 20260918；本次未重新抓取行情，未发布线上。无新增已知风险。

## 2026-09-19 UI-009 / DATA-013 箱体原型本地验收

入口：http://127.0.0.1:5175/tao-us-stock-dashboard/#/boxes 。未发布线上。对应 CR-007 / RES-004；范围扩展方案见 BOX_DISCOVERY.md。

变更文件：src/{App,BoxScreener}.tsx、src/index.css、scripts/generate_boxes.py、scripts/generate_dashboard.py、scripts/data_pipeline/indicators.py、tests/{test_boxes.py,boxes-ui-regression.cjs}、.gitignore、AGENTS.md、docs/{REQUIREMENTS,CHANGE_REQUESTS,METRIC_DEFINITIONS,ARCHITECTURE,CHANGELOG,BOX_DISCOVERY,OPERATIONS}.md。本工作区还保留上一项UI-008变更，未覆盖。

验证：26项Python测试通过，覆盖宽箱体重复单程、冻结边界不受后续价格影响、单边下跌、短/零宽历史和版本错误不覆盖；lint/build通过。独立页面真实100只回归通过：筛选、搜索、空/错误状态、CRWV对照、日线/穿越、链接导航和390/768/1440布局；旧页面50组路由/口径/指标及7/8列吸顶/横向对齐通过。已查看桌面与手机截图，产物位于.cache/browser/boxes-*.png。

本地复用此前经生产验证、同版本的真实yfinance快照重新派生：data_date=20260918，箱体100成功、0失败，0形态全部达标；NBIS/COHR/SITM三项达标，均因往返次数不足保留为待观察。26日线相关单元测试使用合成数据，浏览器箱体回归使用上述真实快照；不混称实时抓取。

另外尝试运行真实 generate_dashboard.main()，输出隔离至.cache/boxes-live-check/data，55秒内未完成，已终止；本次新下载成功/失败数未知，未把它写成成功。日志.cache/boxes-live-check.log。有效预览数据保留，未用失败结果覆盖。未重新发布云端生成验证。

契约：新增独立 data/boxes.json schema_version=1，原dashboard.json不变；原CSV/指标不变。生成脚本已接入现有日更流程，但本地改动尚未部署，因此不能声称已启用自动箱体更新。全市场定期发现、联网业务尽调仍未启用；当前所有候选基本面标待专项复核。

剩余限制：固定分位箱体是可解释近似，可能漏掉新形成/漂移箱体；穿越是底/顶20%区域间收盘路径，不是精确最低到最高收益；仅最近一个120日窗口，未做滚动收益回测，不声称未来可盈利或可无条件扛跌。

## 2026-09-19 CR-008 最终本地验证
UI-010 / DATA-014 / RES-005 已实现。本地 http://127.0.0.1:5175/tao-us-stock-dashboard/#/boxes 与 #/research 均显示名单维护日期；未发布线上。

变更文件：src/{App,BoxScreener,ListReviewNotice}.tsx、src/index.css、scripts/data_pipeline/indicators.py、scripts/generate_boxes.py、public/data/list-review.json、tests/{test_boxes.py,boxes-ui-regression.cjs,list-review-ui.cjs}、AGENTS.md、docs/{ACTIVE_LIST_UPDATE,LIST_REVIEW,BOX_DISCOVERY,REQUIREMENTS,CHANGE_REQUESTS,METRIC_DEFINITIONS,ARCHITECTURE,CHANGELOG,OPERATIONS}.md。名单成员、持仓、原dashboard.json金融指标均未改。

验证：30项Python测试、lint/build通过；真实箱体浏览器检查通过，覆盖NBIS默认隐藏/排除筛选可查、长期曲线、一年图表、搜索、缺失/错误、导航和390/768/1440宽度。日期提醒测试覆盖北京时间30/31天、跨午夜、未来/非法/缺失日期，两页面一致。原有50组排序与7/8列表头吸顶对齐回归通过。已检查手机截图，并放大长期图纵向空间。

基于已验证的同批yfinance真实快照重算（不是本轮新下载）：data_date=20260918，100成功/0失败，24只按高位或暴涨排除，形态与价格过滤均通过1只AMBA（基本面待复核）。NBIS一年收益137.61%、较一年低点上涨204.1%，触发通用过滤；可用历史479交易日，不伪称完整四年，其活跃归属保留。名单维护日期沿用真实上一轮2026-09-19，不因为此次改界面/公式而刷新。

契约：boxes.json v2替代v1；新增独立静态list-review.json（last_updated/report），不被每日生成器写入。UI拒绝旧v1，防止使用没有高位过滤的数据。原dashboard.json契约不变。未创建/部署周期名单任务；旧季度/全市场自动方案由手动规范替代。

剩余限制：80%/100%/200%为当前实现阈值，可按用户反馈通过CR调整；短历史明示，基本面未逐只重新尽调。固定半窗口形成箱体仍可能漏掉新形成的局部箱体，不是收益回测。

## 2026-09-19 UI-011 长期图箱体投影
本地已完成，未发布。变更src/BoxScreener.tsx、src/index.css、tests/boxes-ui-regression.cjs、AGENTS与REQUIREMENTS/CHANGELOG/OPERATIONS。长期图用当前日线的同一low/high绘制上下沿、价格标签与蓝色区间；说明仅为当前箱体在长期价格图上的投影。
30项Python测试、lint/build、真实数据浏览器回归通过；验证上下沿字段一致、上下顺序正确、390/768/1440标签不重叠及页面不溢出。已检查手机截图。本次无JSON契约或金融指标变化，真实快照日期20260918、扫描100成功0失败、筛选结果不变。
用户提出20%以上窄箱体及宽转窄、完整往返两个月最佳四个月太慢，本轮只讨论优化方案，尚未改动阈值/周期公式。未新增已知风险。

## 2026-09-19 CR-009 多尺度箱体最终本地验收
关联UI-012/DATA-015。本地 http://127.0.0.1:5175/tao-us-stock-dashboard/#/boxes 已更新，未发布线上。

变更文件：scripts/data_pipeline/indicators.py、scripts/generate_boxes.py、src/BoxScreener.tsx、src/index.css、tests/test_boxes.py、tests/boxes-ui-regression.cjs、AGENTS.md、docs/{REQUIREMENTS,CHANGE_REQUESTS,METRIC_DEFINITIONS,ARCHITECTURE,ACTIVE_LIST_UPDATE,BOX_DISCOVERY,CHANGELOG,OPERATIONS}.md。当前工作区保留此前本地功能改动。

规则：空间下限20%；60/90/120/252窗口分别前半形成/后半验证；优先合格近期窗，支持较长窗口与宽转窄对照。完整低→高→低实际自然日，两轮已验证、一轮新形成；<=60优先，61–120次级，>120过慢，最新完成/当前未完成亦参与判定。内部空间和效率另列且不称收益率。切换窗口与近期/一年范围时日线坐标、四年边界和周期记录同步。

验证：35项Python测试通过，新增20%精确边界/内部11.54%、宽转窄、往返不可用单程中位数相加、非重复计数、60/61/120/121天及未完成121天超时、单次上涨不算一轮。lint/build通过。真实100只浏览器检查通过，包含四个窗口边界/轮次一致、日线范围切换、NBIS/SITM高位排除、较长窗口对照、搜索/错误、路由、390/768/1440图表与标签；已检查桌面与手机截图。原50组榜单排序/吸顶回归及名单30/31天提醒回归均通过。

真实同批已验证快照重算：data_date=20260918，100成功/0失败。默认窗口0只已验证快速、2只新形成快速（AVAV：40.22%边界空间，38自然日1轮；AMBA：36.22%，46自然日1轮）；5只次级，2只过慢，24只高位/暴涨排除。SITM90日22.52%空间、33自然日1轮，但稳定性未过且触发暴涨排除，仅供对照，不写成合格窄箱体。

再次尝试真实generate_dashboard.main()，输出隔离至.cache/boxes-v3-live-check/data，55秒内未完成后终止；本轮重新下载的成功/失败数未知，日志.cache/boxes-v3-live-check.log。预览仍使用上述可核验快照，未覆盖为未知新数据，也不声称重下载成功。

契约：boxes.json v3，新增windows/rounds/pending/efficiency/内部空间/多窗口索引及原形态保留；仅一份一年日线。前端拒绝旧v2。原dashboard.json指标契约、CSV及名单日期2026-09-19不变。

剩余限制：箱体为固定分位近似，多窗口优先规则并非策略收益回测；新形成仅一轮证据，不能当成熟形态；基本面仍待专项复核。长期高位规则保留，不为增加候选数量放松。样本未包含合格的真实宽转窄候选时，仅显示待验证对照；功能通过合成宽转窄测试而非伪造行情证明。


## 2026-09-19 本地RSI与业务交互验收（CR-010/011）
- 需求：UI-013/DATA-016、UI-014/DATA-017。未提交或部署线上。
- 数据层文件：scripts/stock_list.csv、data_pipeline/config.py、indicators.py、yfinance_client.py、summary.py、generate_boxes.py。133个唯一标的全部有business；原成员/代码/日期不变。
- 页面文件：src/RsiCell.tsx、RsiTrend.tsx、PageNavigation.tsx、App.tsx、BoxScreener.tsx、index.css。新增中心对齐RSI及两年曲线、业务列、固定身份列、统一导航和标题。
- 文档同步：AGENTS、REQUIREMENTS、CHANGE_REQUESTS、METRIC_DEFINITIONS、ARCHITECTURE、CHANGELOG、ACTIVE_LIST_UPDATE、BUSINESS_LABELS；后者记录标签维护和易混公司官方资料。
- JSON兼容性新增：dashboard/boxes的rsi（CR-010）；business字段和history.rsi_history（CR-011）。旧字段/公式/排序不改，缺新字段明确缺失；盒子schema_version仍3。
- 自动验证：45个Python测试通过，npm lint/build通过；原50组合排序/粘性表头/横向对齐回归、箱体回归、RSI值与阈值回归、两年预览/版本拒绝/重试/三页固定列回归、原K线与复制回归、名单日期边界回归均通过。
- 浏览器验证：Edge桌面及390px手机宽度，RSI曲线、30/70色带、历史不足提示、三页导航、手机横向固定股票名与代码；截图.cache/browser/rsi-preview-desktop.png、rsi-preview-mobile.png、sticky-*-390.png。
- 真实缓存数据：data_date=20260918，133个唯一标的，两口径各133行（合计266行及266个历史文件）均成功补齐RSI/业务/曲线，缓存重建失败0；箱体100只。这里的成功数是既有真实快照的派生验证，不是本次联网下载成功数。
- 重新运行实际生成入口时输出隔离到.cache/ui014-live-check/data；yfinance下载55秒未完成后终止，未拿到最终成功/失败标的计数，均未知。日志.cache/ui014-live-check.log；不把网络超时当成功，也不覆盖安全占位或当前有效预览。
- 预览曲线使用既有真实OHLC历史重建；正式流水线用同批完整排名价格序列计算再裁切。若旧快照曾过滤无效OHLC日期，可能存在少量历史采样差异，当前266个文件最新RSI均与展示值一致。
- 预览地址：http://127.0.0.1:5175/tao-us-stock-dashboard/#/watchlist；活跃页#/research；箱体页#/boxes。npm build会清掉dist行情，之后从.cache/preview-rsi/*恢复至dist/data；安全public/data/dashboard.json未写真实行情。
- 剩余限制：本地新鲜下载未完成，线上尚未发布；历史文件构建失败时RSI预览不可用，但表格仍可显示RSI。短标签不等同于新的基本面专项复核。


## 2026-09-19 UI-015 与自动更新状态核查
- 变更：src/{DataFreshness,App,BoxScreener}.tsx、index.css及RSI浏览器回归；REQUIREMENTS/CHANGELOG/AGENTS/OPERATIONS同步。UI-015为展示调整，JSON无变化。
- 已通过GitHub API实际查询Deploy Dashboard工作流状态为active。远端deploy.yml与本地均配置America/New_York周一至周五18:30，生成后验证构建并部署；有延迟可能，成功记录不保证未来每次成功。
- 最近定时运行35409418690，event=schedule，2026-09-19T00:27:30Z启动（北京9月19日08:27），success：https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/35409418690 。前一次35291721593也成功；最新push运行35420819068成功。
- 读取远端main的scripts/generate_dashboard.py，尚无generate_boxes调用。本地RSI/箱体等本轮功能未发布，不能把本地流水线已经接线说成线上已每天执行。原线上行情/指标/K线随工作流自动刷新。
- 本地生成器已接入RSI/两年历史与generate_boxes；发布后无需另建定时任务，每次同批下载刷新价格、原指标、RSI、历史曲线、箱体边界/位置/周期/状态/候选排序及四年背景。当前本地5175为固定测试快照，不会随云端部署自动同步。
- 北京对应夏令时次日06:30、冬令时次日07:30（原定时间，实际可延迟）；周末不安排，休市日可能仍执行但最新交易日期保持不变。
- 手动：持仓增删、活跃名单从全市场增补/剔除、业务标签、基本面专项复核、筛选阈值改动。名单超过30天只提示，不自动换股；用户发起后按ACTIVE_LIST_UPDATE.md执行，不存在季度自动换股任务。仅完成名单维护才更新list-review日期。


UI-015验证结果：45项Python测试、lint/build通过；箱体页面、RSI两口径/阈值、三页导航/日期/手机固定列/预览回归通过。已检查390px日期卡截图，1440px截图亦保存于.cache/browser/boxes-date-*.png。预览恢复9月18日真实快照；此轮未改数据计算，未重新请求行情，未部署。


## 2026-09-19 CR-012 / DATA-018 / UI-016 最终本地验收
- 变更文件：scripts/data_pipeline/indicators.py、scripts/generate_boxes.py、src/BoxScreener.tsx、tests/test_boxes.py、tests/boxes-ui-regression.cjs；新增docs/BOX_DEFINITIONS.md，同步METRIC_DEFINITIONS、ACTIVE_LIST_UPDATE、BOX_DISCOVERY、ARCHITECTURE、CHANGE_REQUESTS、REQUIREMENTS、CHANGELOG、AGENTS及本记录。
- 当前多尺度按全窗口回顾识别：三个连续交替单程为一轮，价格上下20%区域触边，幅度>=20%、已完成平均自然日<=120；不以未完成或最近单轮超时剔除。默认只有match/watch，待观察严格第三程至少过半。
- 48项Python测试通过；lint/build通过。浏览器真实100只检查通过，包括两个用户例子、窗口比较、默认候选和严格待观察筛选、四年排除、旧v3拒绝、三页日期/导航、RSI预览、名单时间提醒及390/768/1440布局。
- 人工检查桌面全页与手机CRWV详情截图；展开轮次每轮确为四个日期/三个箭头。AVAV：2026-06-25下→07-02上→07-09下→08-07上，43自然日/30交易日。CRWV：2026-05-12上→07-02下→08-12上→09-01下，112自然日/77交易日。没有代码级个股豁免。
- 同批已有真实行情快照data_date=20260918，箱体100成功/0错误；20已验证、7待观察、9完成平均过长、24长期排除，其余为越界/未成箱体。AVAV60日窗口142.088–186.972、31.59%、1轮平均43天；CRWV90日窗口76.798–109.67、42.80%、1轮平均112天。以上为历史快照重算，不是本次新下载。
- 再次运行实际generate_dashboard.main，输出隔离到.cache/boxes-v4-live-check/data，55秒下载未完成后终止；下载成功/失败数未知，日志.cache/boxes-v4-live-check.log。旧预览与安全占位未覆盖。
- 契约：boxes.json升级v4、轮次与均值含义改变、turns四点及完整窗口元数据；页面拒绝旧v3。dashboard/RSI/CSV成员/list-review维护日期不变。
- 本地预览：http://127.0.0.1:5175/tao-us-stock-dashboard/#/boxes 。构建后的真实数据恢复自.cache/preview-rsi（现含v4）；未提交或部署线上。
- 解释边界：全窗口回顾估边不构成事前信号，每天边界可能变化；仅1轮证据也按用户定义标已验证，应结合轮数审阅。待观察可能已有很长未完成耗时，按用户明确选择不因此排除，且平均周期显示为空。基本面专项复核仍未完成。

## 2026-09-20 CR-013 / UI-017 / DATA-019 详情量价与RSI验收
- 文件：src/BoxScreener.tsx、scripts/generate_boxes.py、tests/test_boxes.py、新增tests/box-chart-indicators-ui.cjs；AGENTS、REQUIREMENTS、ARCHITECTURE、CHANGE_REQUESTS、CHANGELOG及本记录同步。
- 业务短语显示日线详情公司名下，候选表未新增列。K线/原始成交量/RSI共享日期横轴、窗口裁切和选中日，支持悬停/点按/键盘左右键；RSI<=30/≥70色带，缺失不补0、不跨RSI缺口连接。零成交量保留真实0，全缺失不伪造轴值。
- JSON：boxes v4兼容性增量bars[].rsi_value:number|null，由同批history.rsi_history日期映射取得；volume原字段沿用；不在React计算指标。原识别/排序/成员/维护日期无变化。
- 验证：49项Python测试通过，lint/build通过；箱体原回归及新详情副图回归通过，覆盖4窗口/一年背景的日期和数值对齐、键盘逐日值、业务显示、缺字段降级、390/1440界限；另验证真实触屏tap联动。已查看桌面与手机截图.cache/browser/box-chart-indicators-*.png。
- 既有真实快照data_date=20260918重算100成功/0错误，20已验证、7待观察，AVAV/CRWV结果不变。真实generate_dashboard入口再次尝试，隔离输出.cache/box-chart-live-check/data；55秒未完成后终止，本次新下载成功/失败数未知，未覆盖快照。日志.cache/box-chart-live-check.log。
- 本地http://127.0.0.1:5175/tao-us-stock-dashboard/#/boxes已恢复真实快照和新副图，尚未发布线上。后续正常流水线会随同批行情生成这些附加数据，无需另建定时任务。

## 2026-09-20 UI-018 发布前验证
- 修复文件src/App.tsx、src/index.css，新增tests/table-fit-ui.cjs，相关需求/日志/摘要同步；无JSON契约变化。
- 根因：新增业务与RSI后最小宽度1199/1311px超过原1152px页面中的表格容器。桌面>=1024使用紧凑弹性列和最大1440px容器，手机继续用可读最小列宽滚动并提示。
- 两页×五视图在1024/1298/1440/1920无内部水平溢出且最右列完全可见，列头/表体对齐；390px最后列可滚动到达，无整页溢出。截图.cache/browser/table-fit-{watchlist,research}.png已检查。
- 49项Python测试、lint/build通过；安全public/data/dashboard.json为空行情占位，历史缓存与真实boxes仍ignored，未纳入提交。
- 用户明确授权push，发布包含此前完成的CR-008至CR-013、本轮UI-018等累积本地改动；发布时将依赖Actions验证真实yfinance数据与Pages部署，结果另记录。

## 2026-09-20 最新生产基线（已发布）
- 用户授权push后，功能提交3e3bdd7fbf435026251fa09866d12681230ccc06已推送main；Actions完整构建和Pages部署success：https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/35482982021 。
- 云端49项Python测试通过；真实yfinance生成133成功/0失败、266个历史文件、历史错误0、data_date=20260918；lint/build及部署均通过。生成器包含RSI、boxes v4及成交量/RSI详情链路。
- 线上两个主表已实际运行table-fit-ui回归：两列表×五指标×1024/1298/1440/1920宽度均完整显示右侧列，表头对齐；390px最后列可滚动到达，无整页溢出。该验证针对真实线上页面，不是仅本地模拟。
- 此生产状态覆盖此前所有“本地未发布”备注；那些段落保留为历史验证记录。新增箱体、RSI、业务及维护日期提示已进入已启用的纽约工作日18:30生成/部署流程，无需新增定时任务。名单成员及基本面复核仍手动，超过30天仅提示。
- 线上箱体页也已实际加载验证：100只扫描、20已验证/7待观察共27候选，生成时间2026-09-19T22:03-04:00，数据日2026-09-18。直接API大文件检查曾遇30秒传输超时，浏览器实际页面随后加载成功；未将超时API检查记作通过。

## 2026-09-21 自动更新失败排查（运行 UTC 2026-09-22）
- 关联 OPS-001 / OPS-002 / NFR-001 / DATA-018；运行 https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/35674037463 。49 项测试通过，行情 133 成功/0 失败、历史 266 文件/0 错误、data_date=20260921；generate_boxes 抛出“箱体扫描无有效结果”，build 失败、deploy 跳过，未覆盖旧线上产物。
- 原日志没有逐只箱体错误，也没有上传中间产物，不能断言已还原云端每只日期。本地重新真实下载复现相同错误：131 只股票/ETF 截至 2026-09-18，VIX 截至 2026-09-21，DOGEUSD 截至 2026-09-20；全局日期取非 crypto 最大值，被 VIX 推至 21 日，100 只观察股全部因历史日期不等于全局日期被拒绝。输入保存于 ignored 的 .cache/deploy-diagnosis/data；未覆盖 public 安全占位。
- 本地补充逐只箱体错误及日期日志，增加日期错位/保留旧文件回归。50 项 Python 测试、lint/build 通过；真实生成仍失败，不能记为恢复。修改未 push、未部署；JSON 契约、日期算法、名单及维护日期不变。
- 预防建议：引入每只行情日期，用自身日期核对历史；箱体按扫描池的实际数据日期标注，避免持仓指数推动箱体日期；明确混合日期及陈旧数据提示。该方案涉及日期契约，需按 CR 流程确认后实现，不能简单放宽日期校验或把旧数据标成新数据。后续可为失败运行保留中间行情产物，并针对源数据暂时未更新做有限重试。Node/Pandas 弃用警告不是本次致命错误。

### 2026-09-21 后续直接源数据核查与用户纠正（CR-014 / DATA-020）
- 上述“按扫描池拆分日期”仅为此前建议，用户已明确否决此方向：应保留部署失败并解释缺少当天完整股价。
- 纽约 21:28 左右直接查询 Yahoo chart query1/query2，NVDA 的 5d 与明确起止请求均返回 9/21 日期，但 Close/Adj Close 为 null。NVDA/MSFT/QQQ/HOOD 的 Open/High/Low/Volume 有值，报价元数据 regularMarketPrice 也有 9/21 收盘时点值；VIX 的日线完整。请求 end=2026-09-22 正确。证据 .cache/deploy-diagnosis/raw-feed-check.json；不将报价元数据拼成复权日线，不臆测 Yahoo 后端具体故障或修复时间。
- 修复：yfinance_client 在 dropna 前检查最新有内容的日线；不完整日线计失败并携带诊断，主入口写入前失败；GitHub annotation 和逐只日志给出 session/missing/last_usable。保留箱体原日期保护和上轮诊断增强。
- 真实主入口验证输出 .cache/deploy-guard-check.log：成功 2（VIX、DOGE），失败 131（股票/ETF 9/21 Close/Adj Close 缺失），data_date=20260921（VIX），历史 4 文件在内存中、0 图表错误；进程按预期 exit 1，隔离输出目录未创建，未导出任何 JSON。该结果证明门禁正确，不能描述为行情恢复或部署成功。
- 54 项 Python 测试、lint/build 通过；JSON 契约、名单、维护日期和公式不变。修改尚未提交/推送。限制：识别已返回新日线中的缺价，未新增交易所日历来判定完全未返回新日期的情况。

### 2026-09-21 上游原因复查与诊断实现（OPS-003）
- 先前 HTTP 200 的 NVDA/MSFT/QQQ/HOOD chart 日线 Close/Adj Close=null，但 regularMarketPrice 已有收盘时报价；直接 query1/query2 和短/长请求均曾出现，不是本地 dropna 制造空值。21:35–21:40 纽约时间复查，相同接口已补齐。由这一前后变化推断是上游日线发布/补齐延迟；Yahoo 未说明内部原因，不能具体归因服务器、供应商或缓存故障。
- Yahoo 官方提供商说明 https://help.yahoo.com/kb/SLN2310.html 列明历史数据/每日更新供应商；不能据此认定本次是供应商故障。yfinance 讨论 https://github.com/ranaroussi/yfinance/discussions/2854 有相似缺最后日价格的用户报告，属于背景材料，不是本次事故公告。
- 新诊断在实际下载会话只读观察，成功 HTTP 的原始必需字段缺失才能标为 incomplete_daily；429/401/403/5xx/网络/格式/API 错误分别标注；没有 HTTP 证据标 unknown；原始字段完整但本地失败提示检查本地处理，避免误报上游。
- Actions 运行页 Summary 展示中文原因分类、数量及逐只日期/字段表；data-diagnostics-<run_id>-<attempt> artifact 保留14天。包含 report.json/summary.md，白名单保存状态、代码、末日字段、行情时间及 yfinance 版本，不保存请求查询参数、Cookie、Token 或原始响应正文；诊断故障不吞掉数据层原错误。
- 真实生成输出隔离至 .cache/upstream-live/data，当前133成功/0失败、266历史文件/0错误、箱体100成功/0错误、data_date20260921；诊断133个原始响应均complete。60项测试、lint/build通过，覆盖缺价且quote已有价、恢复、HTTP分类、超时、格式错误、脱敏与Actions摘要。
- 文件：scripts/data_pipeline/{diagnostics,yfinance_client}.py、scripts/generate_dashboard.py、requirements.txt、.github/workflows/deploy.yml、tests/test_diagnostics.py及需求/摘要/日志。关联OPS-003、CR-014/DATA-020；公共JSON契约无变化，尚未提交/推送，线上尚未启用增强诊断。

## 2026-09-21 CR-014 / DATA-020 / OPS-003 已发布验证
- 用户明确授权 push 并重新部署。功能提交253cdc14053648d8c1fb2a8ade3b91a02e1884c8已推送main，触发新版运行 https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/35677183584 ；build和deploy均success，不是重跑旧提交。
- 云端60项Python测试、lint/build通过；133成功/0失败、266历史文件/0错误，箱体100成功/0错误，data_date=20260921。线上dashboard.json实际HTTP200，updated_at=2026-09-21T21:49-04:00，两口径各133行。
- 诊断artifact实际上传成功：data-diagnostics-35677183584-1，9629字节，https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/35677183584/artifacts/10673976388 ，到期2026-10-06。上传路径仅.cache/pipeline-diagnostics，明确include-hidden-files保证该目录可收集，不上传其它缓存。
- 本节覆盖本次此前“本地未发布”备注：最新缺价拦截及上游诊断已上线；名单/公共JSON契约/公式不变。Yahoo后续仍可能延迟或故障，届时失败保护及可定位日志生效。

## 2026-09-26 调度诊断与修复（CR-015 / OPS-004）
- GitHub API核实：36205954802首次9/25纽约20:44，131只缺Close/Adj Close，9/26纽约04:06重跑成功；36078502518首次9/24纽约20:39缺价，23:19重跑成功；35939418018首次9/23纽约20:39缺价，后续独立运行36011583640成功。最新远端代码4308fca，最新运行36205954802成功（attempt2）。
- 证据：https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/36205954802 、https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/36078502518 。成功时刻只是观察上界，不等于刚补齐的时刻。
- Yahoo官方 https://in.help.yahoo.com/kb/SLN2310.html 介绍供应商和行情延迟，未查到日线必需价格保证补齐的时刻；盘中报价延迟不能当成日线完成承诺。
- 新调度纽约周一至周五22:30，北京次日夏令时10:30、冬令时11:30。缺价每30分钟重试，最多9次，正常约覆盖到次日02:30；GitHub延迟可能顺延。完整后继续发布，全程未恢复则失败保留旧页面。
- scripts/retry_dashboard.py为工作流入口，exit75专指最新日线缺价。Summary逐轮记录，data-diagnostics的attempt-01等目录保留报告14天。build上限300分钟，无新增权限、密钥或依赖；等待会占用runner。
- 同一run内重试不增加GitHub run_attempt，请看Summary的行情尝试编号。push和手动Run workflow同样支持自动重试。当前待验证与发布。
- 本地验证：65项Python测试通过，npm lint/build通过。隔离输出至.cache/retry-live/data的真实yfinance生成通过：133成功、0失败、0停牌，266历史文件、0历史错误，100只箱体扫描、0错误，data_date=20260925。未覆盖仓库占位文件。失败→等待→恢复及耗尽分支以模拟测试验证，未人为等待4小时或伪造Yahoo故障。

### 发布完成
- 功能提交ca2fb1e已推送main；https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/36232841113 的build/deploy均success。65项测试、lint/build通过；真实生成首轮成功，133成功/0失败、266历史文件/0错误、100箱体扫描/0错误，data_date=20260925。诊断artifact上传成功。
- 线上dashboard.json HTTP200，updated_at=2026-09-26T05:28-04:00，data_date=20260925。新工作流调度及重试入口已上线，覆盖本节此前待发布备注。尚未观察未来定时首轮及真实上游缺价恢复周期，不能保证每次首轮成功；重试逻辑已通过模拟恢复/耗尽测试。

## 2026-09-26 UI-015 纽约时间显示已发布
- 用户要求统一纽约时间并push；f192c68已上线，https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/36262250107 的build/deploy成功。
- 三页共享src/DataFreshness.tsx，标题“更新时间（纽约时间）”，生成显示YYYY-MM-DD HH:mm，不展示容易误读成范围的UTC偏移。Intl固定America/New_York，自动处理夏令时；最新数据日保持行情日期。JSON与名单、公式无变化。
- 65项Python测试、lint/build通过；组件静态渲染核验截图时间、冬令时转换及午夜00:07通过。云端真实行情133成功/0失败、266历史文件/0错误，data_date=20260925；线上页面与新JS均HTTP200，确认已引用index-DoeyDaVy.js。未新增页面布局或交互。

## 2026-09-26 质量回归验收（CR-016）
- 本地Python 79项通过；Playwright 32项通过（独立Edge/Chromium，Asia/Shanghai浏览器时区验证纽约时间展示）；lint与包含测试代码的TypeScript/build通过。
- 本地真实行情输出隔离至.cache/quality-live/data：133成功、0失败、0停牌；266历史文件、0错误；100只箱体、0错误；data_date=20260925。public占位文件未改写。
- PR与deploy共用checks.yml，顺序为Python→lint/build→离线浏览器回归；通过后deploy继续真实行情与Pages。浏览器失败证据保留14天。
- 首次本地运行：npm ci；npx playwright install chromium；npm test。已安装Edge时PowerShell可用$env:PLAYWRIGHT_CHANNEL='msedge'。浏览器进程须有正常启动/退出权限。
- 截图对照与限制见reviews/2026-09-26-quality.md。

### CR-016 已发布验证
功能提交`0de1d33`，[Actions 36287978859](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/36287978859)的checks/build/deploy全部成功；79项Python、32项云端Chromium回归、lint/build通过。真实行情第1次成功：133只、266历史文件，100只箱体扫描/0错误，data_date=20260925。

线上1440/390三页复验：持仓43行、活跃100行、箱体默认24行；列表默认52周内进度，无浏览器脚本错误，两口径各133行，updated_at=2026-09-26T22:17-04:00。截图保存在.cache/quality-review/production-*.png。公共JSON契约、公式、名单及维护日期均未改变。

## 2026-09-27 CR-017 股票池验收
- 本地真实yfinance：350成功/0失败/0停牌，700历史文件/0错误；原箱体100/0错误、新箱体234/0错误，data_date=20260925。新箱体默认候选58（已验证46/待观察12）。所有新查询代码均取得有效历史。
- 本地93项Python、原32项浏览器及新增11项池回归通过，lint/build通过。覆盖原归属保留、跨池去重、两箱体隔离、分级/币种/期间/证据日期、错误恢复、弹窗和响应式。
- 真实数据桌面1440/手机390截图检查新两页、证据弹窗及原持仓/活跃通过，无脚本错误；截图在.cache/pool-visual。public/dashboard为350成员的无行情占位，不提交真实历史/箱体文件。
- 研究数据为独立静态pool-review.json，日常不刷新评级；原list-review.json未改变。234只全部做财报初筛，其中23只原文专项核查，57只保留待核实。报告与限制见reviews/2026-09-27-pool-review.md。
- 功能提交`8ed8610`，[Actions 36311510736](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/36311510736) checks/build/deploy全流程成功：93项Python、43项Chromium回归、lint/build；350行情首次生成成功、0失败、700历史文件/0错误、100与234两池扫描均0错误。
- 线上1440/390五页复验成功：持仓43、原活跃100、原箱体默认24、新池234、新箱体默认58。压力筛选12只、RZLV财报弹窗/关闭正常，无脚本错误；线上两口径各350行，data_date=20260925，updated_at=2026-09-27T06:09-04:00。证据截图.cache/pool-visual/production-*.png。
## 2026-09-27 CR-018：高风险公司股票池（本轮发布验证）
- 99项Python、48项浏览器、lint和build通过。新增经营类型/资金等级组合筛选、非法类别/旧schema/无来源失败保护，以及医药获批、融资依赖、受限资金、HUBG披露缺口回归。
- 本地真实Yahoo生成：350成功、0失败、0停牌，data_date=20260925；700历史文件/0错误，原100及新池234只箱体扫描均0错误。产物在.cache/pool-live，仓库dashboard仍安全占位。
- 独立Edge真实数据检查1440/390两页、临床筛选、IMSR/GEMI/HUBG证据弹窗通过，无页面异常或全页横向溢出；截图.cache/risk-visual。线上发布证据待本轮Actions完成后补记。
- 变更UI-021/DATA-022/RES-007，研究契约v2，行情/箱体v4不变；原57待核实中56已补查，HUBG仍待可靠完整财报。类型原文核查82只、资金原文80只，非全池全面尽调。
## 2026-09-27 CR-019 基本面摘要验收
- CR-018功能提交4f5aef0已由[Actions 36339033786](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/36339033786)完成checks/build/deploy，均成功。
- CR-019本地105项Python、51项浏览器、lint/build通过；覆盖短语证据、旧字段兼容、损坏来源、缺亮点、临床收入与盈利分离、金融现金流、同币种同日期比较、箱体展示范围。
- 真实234只研究与350只行情的1440/390浏览器截图检查通过，无页面异常或全页溢出；原始行情仍使用本轮已验证的20260925数据，最终云端再生成。截图.cache/risk-visual。
- pool-review v2兼容扩展，不改变dashboard/boxes/history契约，研究日期仍2026-09-27，原名单日期不变。
- 功能提交`311c5f4`，[Actions 36358576352](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/36358576352) checks/build/deploy全部成功。真实行情首次生成成功：350成功、0失败、700历史文件；两箱体100/234处理均0错误，data_date=20260925。
- 线上1440/390五页复验通过：新池两列、234条摘要、临床22/亏损融资14筛选、GEMI/IMSR/HUBG证据弹窗、箱体仅详情摘要和原三页均正常，无脚本错误或全页横向溢出。线上updated_at=2026-09-27T19:26-04:00；HUBG仍唯一资金等级待核实，18家公司本轮无可确认亮点。截图.cache/risk-visual/production-*.png。

## 2026-09-28 CR-020 / CR-021 / CR-022 本地验收
- 117项Python、55项独立Edge浏览器回归、lint/build通过。首次默认Chromium运行因本机未安装该浏览器而未执行测试，随后以PLAYWRIGHT_CHANNEL=msedge完整通过；CI继续安装并使用Chromium。
- 真实Yahoo：350成功/0失败/0停牌，700历史文件/0错误，箱体100/234处理均0错误；data_date=20260925，updated_at=2026-09-28T00:23-04:00。两口径349只有三个月波幅，SECZ因完整三个月历史不足保留空值；IREN8.79%、MCD1.99%，各64个样本。
- 1440/1024/390五页真实数据检查：无全页溢出，原两表桌面完整，风险弹窗/筛选及箱体详情正常。截图.cache/volatility-visual。来源重复键已修复；风险筛选不会把过滤掉的停牌股误报行情缺失。
- 新增dashboard/boxes可选volatility_3m、独立governance-review v1及distress摘要，旧指标与箱体v4不变。350成员、名单维护日期、pool原评级不改。研究为2026-09-27快照，88条事件/78代码，11只重大风险、7只观察；不是全量偿债能力尽调或自动实时预警。
- 功能提交`22a6f28`已push，[Actions 36429474987](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/36429474987) checks/build/deploy全部成功。云端117项Python、55项Chromium及lint/build通过。
- 本次云端在纽约开盘后生成：data_date=20260928，updated_at=2026-09-28T09:36-04:00，350榜单成功/0失败；**仅500个K线文件，200条图表错误**，主要为图表与榜单末日不一致。原箱体65处理/35错误，新池172处理/62错误，不能描述为全量箱体正常。未放宽日期/价格校验，异常图表保持不可用；应在既有纽约22:30定时更新后复核上游恢复情况，不保证恢复时间。
- 线上1440/1024/390五页验收通过：波幅展示及排序，重大风险11/观察7筛选，HUBG退市/申诉详情、CVNA历史与SMCI未决事项；无页面脚本/控制台错误或全页溢出。截图.cache/volatility-visual/live-*.png。当前行情包含盘中日线，不将9/28数据称为收盘终值；治理研究日期仍9/27。
## 每周机器基本面研究（CR-024，已启用）

独立工作流`.github/workflows/weekly-research-scan.yml`计划纽约时间周日10:00扫描SEC，运行Python/Node检查，生成`public/data/weekly-research.json`并只提交该文件到main。提交后工作流明确调用`workflow_dispatch`启动现有行情工作流重新生成真实行情并部署Pages；不能直接用仓库中的占位行情部署。行情失败时周度JSON已提交但线上仍是旧版，须分别报告研究扫描与页面发布状态；行情日期不覆盖研究扫描日期。执行范围与定性缺口见[WEEKLY_FUNDAMENTALS.md](WEEKLY_FUNDAMENTALS.md)。

仓库Actions Secret `SEC_CONTACT_EMAIL` 已用用户提供的联系邮箱配置；值不在代码或日志中。工作流使用该值构造SEC User-Agent。仓库须允许`GITHUB_TOKEN`写入main及派发Actions；若分支保护阻止机器人提交，工作流应失败并保留旧页面，不可声称周更成功。每次运行核对344个公司/基金主体及6个不适用、234只高风险池财务扫描、错误数、Actions Summary、周度JSON、后续行情工作流和Pages URL。首次真实SEC运行因发现占位行情直接部署风险在扫描前取消，修正后已重跑成功。

2026-09-30 首次真实周更已完成：[SEC 扫描 36729221077](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/36729221077)成功并提交`a57ad58`；[真实行情与Pages部署 36729923427](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/36729923427)成功。扫描覆盖344个可核实CIK主体、6个不适用；234只高风险池财务请求均完成，研究日后有22个代码25份待判申报，0只出现新于人工研究日的结构化财务事实。线上`weekly-research.json` HTTP 200、234/350行，`scanned_at=2026-09-30T14:30:37.960Z`；真实行情`data_date=20260930`，复权/原价各350行。机器层不改人工经营类型、短语、治理结论或重大/观察风险；详细边界和IONQ权证核查见[首轮报告](reviews/2026-09-30-weekly-sec-first-run.md)。

## 当前月度手动维护（CR-025，覆盖上节）

用户每月主动发起一次，AI/维护者按[MONTHLY_REVIEW.md](MONTHLY_REVIEW.md)将股票列表与基本面、治理和生存风险同轮核查。`.github/workflows/weekly-research-scan.yml`已改为仅`workflow_dispatch`的只读取证任务，报告与研究草稿只上传artifact；不再定时、提交JSON或触发部署。原`weekly-research.json`及页面周度机器提示已移除，旧自动扫描结果仅保留历史报告。名单及研究的实际日期独立维护，未完成月度复核时不得推进；每日行情生成和Pages部署继续照常运行。

## 2026-09-30 CR-026：日期提前导致整批箱体失败

[失败运行 36692761065](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/36692761065)为schedule触发，实际启动08:55 UTC（纽约04:55）。checks成功；build的行情350成功/0失败、700历史文件/0图表错误，但全局`data_date=20260930`、活跃池100只历史都停在2026-09-29，箱体0处理/100错误，因无有效箱体退出1且未部署。此次不属于已配置的“缺价exit75”重试。源站为何提前给少数标的下一日期，现有日志无法确定；不能把此现象简单称为全部Yahoo行情完整。

修复方案：先校验原始最新日线缺价，再用全体及各集合80%覆盖选择共同市场日，截齐非加密榜单/历史/箱体。须验证早到少数标的、各池不同进度、未截断缺价及真实行情输出；发布后在本节补记Actions证据和线上日期。

CR-026已由[运行 36842000320](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/36842000320)真实验证：共同市场日20260930、349个非加密标的全部覆盖、1个较新日期暂缓；350行情成功/0失败、700历史文件/0错误、活跃及高风险箱体100/234只处理且0错误，build/deploy成功。上段“待验证”为实施时记录。

## 2026-10-01 CR-027：Actions Node警告

[运行 36842000320](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/36842000320)的项目测试和部署均成功，但旧版官方Actions在Node 24 runner上产生`DEP0040 punycode`、`DEP0169 url.parse()`及Node.js 20弃用提示。三个工作流升级到官方Node 24 Actions，保留项目Node 22与Python 3.11。另有`yfinance/scrapers/history.py`触发的`Pandas4Warning`，它是Python上游警告，不计作Node修复成功；新运行需逐类核对。

[升级后运行 36882107075](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/36882107075) checks/build/deploy均成功：123 Python、55浏览器测试；350行情成功/0失败，数据日20261001，676历史文件/24图表错误，活跃箱体100/0、高风险箱体221/13。checks和build中Node 20、`DEP0040`、`DEP0169`均为0；deploy中的最新版`actions/deploy-pages@v5`仍有1条`DEP0040 punycode`。该上游问题见[actions/deploy-pages#434](https://github.com/actions/deploy-pages/issues/434)，当前无已发布的修复版；不能把剩余一条写成项目依赖或已修复。build另有350条来自`yfinance/scrapers/history.py`的`Pandas4Warning`，与Node警告无关。没有修改数据口径、研究日期或JSON契约。
## 2026-10-01 CR-028 分析师目标价本地验证

- 目标价快照独立生成：`& .venv\Scripts\python.exe scripts/generate_analyst_targets.py`。纽约时间 2026-10-01 12:45 抓取 350 个 CSV 唯一代码，337 个至少有一个分析师目标价，13 个没有可用目标价，0 个请求失败。VIX、部分 ETF/加密返回 Yahoo fundamentals 404 时按无目标价展示；不等于行情下载失败。
- 月度更新必须手动执行并审核；任意请求错误会保留上次快照，不能声称本月已更新。生成时间为抓取时间，Yahoo 接口不提供逐条分析师报告日期；旧值可能过时。目标价对照当日未复权收盘价，也可能有日期差，页面不应解释成确定的高估/低估。
- 本地验证：125 项 Python 测试、lint、TypeScript/build 通过；57 项浏览器断言含新增目标价覆盖已通过。Windows Playwright 使用本机 Chrome/Edge 时断言结束后 runner 清理进程挂起，不能把该本地运行记为完整退出码 0。首轮真实目标价抓取成功，未重复运行日常完整行情生成；日常数据层/依赖/列表未变。本轮尚未 push 或部署，公开站点仍为此前基线。

## 2026-10-01 CR-029：情景估值规则及工程首期

- 用户确认正式记录规则并开始实现，采用折现到逐只估值日的乐观/保守/极端保守三价；三张主表价格研究同列融合，机构三价在详情参照。DATA-030/UI-029/RES-013、ADR-023及月度规范同步，详见 [首期实现记录](reviews/2026-10-01-valuation-implementation.md)。
- 独立快照350行：0已估值、344公司待原文/模型/融资稀释研究、6资产需专门方法；没有填入测试或默认预测。计算内核为企业DCF及压力回收；压力模型显式输入现有普通股权益保留比例，注销时为0，不把新股东权益当老股价值。当前不宣称逐只估值完成。
- 最终133项Python、lint、TypeScript/build、59项Playwright回归通过，均取得退出码0。Windows沙箱限制进程管理导致浏览器断言结束后清理挂起；获自动审批后在沙箱外完成同一离线测试，正常关闭并退出。浏览器下载在忽略提交的 `.cache/playwright`，无新增应用依赖。此记录覆盖CR-028中浏览器运行未完整退出的备注。非公司资产详情保留原报价单位，不强加美元符号。
- 目标价接口保护补强：观察原有quoteSummary响应，不额外请求；yfinance吞掉的HTTP错误/异常结构不能写成无目标价，明确No fundamentals 404及有效响应无目标字段才标不可用。新逻辑真实核验仍为337有目标价/13无价、0请求失败，临时核验输出在 `.cache/cr029-analyst-targets.json`；保留仓库首次快照的真实抓取日，未将本轮生成伪装为整套月度研究完成。
- 同一真实 `generate_dashboard.main()` 仅将输出隔离在 `.cache/cr029-real-data` 验证，退出码0：350/350行情、0失败、data_date=20261001、共同日覆盖348/349非加密标的、682历史文件/18图表错误；活跃箱体100处理/0错误，高风险箱体224处理/10错误。源站末日不一致明确不可用，不能声称700图表全成功。日志 `.cache/cr029-real-data.log` 保留上游Pandas4Warning；没有全局屏蔽，也未覆盖仓库行情占位文件。
- 新增独立valuation-scenarios.json v1，dashboard/history/boxes公共字段及版本不变；研究日期、名单、日常行情时刻不变。本轮仍本地实现，未push或部署，当前线上以CR-027生产基线为准。

## CR-028 / CR-029 发布授权（2026-10-01）

用户明确要求直接push，发布已验证的工程首期和静态研究快照。提交后由现有Actions重新生成真实行情并部署；不提交本地真实dashboard或缓存。真实情景估值仍为0只，344待研究、6需专门方法；337只分析师三价可用。发布运行结果另行记录。
## CR-030 本地测试页面

主表直接三档价格及相对现价空间，弹窗数字优先、依据折叠。134项Python测试、lint/build通过；59项浏览器用例已验证通过（58项全量运行通过，修复唯一失败用例的重复元素选择器后单独复跑通过），含390/1024/1440桌面及手机布局。新增可选scenario_comparison，不改变原榜单指标。

本地真实页面127.0.0.1:4174，演示页面127.0.0.1:4175，均使用项目路径/tao-us-stock-dashboard/。数据来自已验证的350行情/data_date20261001缓存；演示仅在忽略提交的.cache/cr030-preview/demo加入IMSR/NXH/SMR虚构三价，有醒目标识。生产快照仍0真实情景估值，未提交或发布本轮改动。

CR-030横排测试：三主表表头乐观/机构均价/保守/极端保守；价格及空间横向对齐，机构独立参照。相关10项浏览器用例均验证通过（8项首次通过，1024两页溢出修复后2项复跑通过）；135项Python、lint/build通过。真实缓存350行成功接入机构比较，337行有机构均价空间。预览仍在4174真实版和4175明确标注示例版，未发布本轮改动。

## CR-031 本地验证（2026-10-01）
135项Python、lint/build通过；完整61项浏览器回归通过，另新增RSI三色用例单独通过，合计62项已验证。真实generate_dashboard.main隔离.cache/cr029-real-data：350行情成功/0失败，data_date20261001，700历史文件/0错误，两箱体100及234处理/0错误。真实机构抓取337有值/13无值，原快照抓取时间不改；实际报告日期均未核实，主表机构均价隐藏，详情保留日期未知和逐价来源链接。analyst-targets v1新增可选source_url/quoted_at，价格日期失效由前端以纽约日判断；新鲜度不改变研究日期或自动刷新。尚未提交或发布本轮CR-030/031改动。

CR-032本地研究进度：344家公司SEC取证成功、0失败；7只已建立条件模型（PG、MSFT、NKE、MCD、CMG、AVGO、NABL）、337只待逐只研究、6只非公司资产排除。139Python、64Chromium、lint/build通过；真实行情350/0，data_date20261001，700历史文件/0错误，两箱体100/234均0错误。尚未全量填价、未commit或push。记录见docs/reviews/2026-10-01-valuation-intake.md；下载成功和工程测试不表示全部估值完成。


## 2026-10-02 CR-033 / UI-033 本地验证

移除主表与价格弹窗机构报价，前端不加载机构快照；建议价改三档，增加缺失状态。139项Python、lint及build通过；65项浏览器用例均已验证（全量64通过，更新唯一仍断言机构价的旧用例后单项复跑通过）。真实缓存页面7家公司三价及来源、HOOD待估值、六项排除、零价−100%对比通过，1440/390截图检查，无页面异常。

真实行情沿用同轮已核实的350/0、data_date20261001缓存；本次无金融公式、估值数字／日期或公共JSON契约变化，不重新请求行情。测试页面http://127.0.0.1:4174/tao-us-stock-dashboard/#/watchlist已更新。全量情景研究仍7/344，337待估值；未commit／push，不把本次展示修复称为全量填价完成。


## CR-034 / UI-034 本地验证（2026-10-02）

主表三档不变，详情恢复分析师低／均／高参考及逐价来源，外链箭头改“来源”。139项Python、65项Chromium、lint及TypeScript/build全部退出码0。离线回归覆盖点击前不请求机构快照、点击后一次读取，以及待估值／过期／损坏情景不得用目标价补位。真实行情缓存测试页4174验证7家情景模型、HOOD待估值但详情可读已有目标价、6项排除、压力零值−100%和来源文字；1440/390桌面手机截图检查通过，无pageerror。截图.cache/cr034-real-dialog.png及.cache/cr034-real-mobile-dialog.png为忽略的本地证据，手机详情可内部滚动。

变更文件：src/App.tsx、src/AnalystTargets.tsx、src/PriceResearchCell.tsx、src/index.css，dashboard/pool浏览器回归及需求／CR／CHANGELOG／AGENTS／ARCHITECTURE／VALUATION_SCENARIOS／PRICE_SOURCES文档。UI-034只改展示，不改变JSON契约、金融公式、静态研究日期或CSV成员；没有额外行情下载。数据沿用此前真实缓存（data_date=20261001，350成功／0失败），不是本轮重新抓取。当前7/344已建模、337待估值、6跳过；未完成全量研究、未push或部署。分析师汇总报告日期未核实的限制仍明确标注。


## CR-035 / UI-035 本地验证（2026-10-02）

来源链接仅留详情，主表移除来源和预留空间。变更：src/PriceResearchCell.tsx、src/index.css、tests/browser/dashboard.spec.ts及需求／CR／AGENTS／CHANGELOG／ARCHITECTURE／VALUATION_SCENARIOS／PRICE_SOURCES文档。139项Python、65项Chromium、lint/build全部通过，git diff --check通过（仅已有CRLF提示）。浏览器验证三档主表无来源链接、详情原文仍直达和分析师目标价参考保留，桌面1024/1440及手机390回归通过。4174测试页已同步构建资产，保留真实缓存而非仓库占位行情。JSON契约、公式、研究日期不变；未重新请求行情，本轮无数据生成验证要求。研究仍7已完成／337待估值／6跳过，尚未push或部署。


## CR-036 全量研究进行中验证（2026-10-02，本地未发布）

新增股权DCF模型及全量发布--require-complete门禁；原文与附件2279份下载后ETOR唯一失败已重试核实身份恢复。已完成模型16/344，328待研究，6排除；主表与详情规则为UI-035，不将模型未完成误称无机构报价。

变更：indicators.py、generate_valuation_scenarios.py、valuationData.ts、PriceResearchCell.tsx、tsconfig.tests.json、valuation_assumptions.json和valuation-scenarios.json；公式/模型门禁Python测试及浏览器验证、CR/需求/指标/架构/估值/CHANGELOG/AGENTS文档，新增逐只记录docs/reviews/2026-10-02-full-valuation-progress.md。equity_dcf是独立valuation-scenarios v1兼容新增模型枚举与输入，不改变主dashboard金融指标、名单、研究评级或更新频率。

142项Python、66项浏览器回归、lint/TypeScript/build退出码0。真实Yahoo验证350行情成功／0失败，data_date20261002；生成690历史文件，10图表错误（FIG/DOCN/ENOV/WEAV/INSP两口径末日不一致）；活跃箱体98成功／2错误，高风险箱体230成功／4错误。行情成功不代表全部图表或箱体成功。日志在忽略的.cache/cr029-real-data.log；真实验证仅写忽略缓存，仓库占位行情未改变。生成发生在纽约10月2日盘中，不能当作已完成日线。

最新16模型与真实缓存重新用Pythonadd_scenario_comparisons关联并同步4174本地测试页；16家主表三价与逐档详情来源、HOOD股权模型标签和机构中性参考、6排除及390手机浏览器检查通过，pageerror=0；截图.cache/cr036-hood-desktop.png及.cache/cr036-hood-mobile.png为本地证据。--require-complete真实运行按预期拒绝328个待研究公司并未覆盖快照，证据.cache/cr036-release-coverage.log。全量估值尚未完成，未commit/push/deploy，不声称完成用户本轮全量填价发布请求。

## CR-036第二批逐只研究（2026-10-02，未发布）

新增TTAN/MNTN/FIG/SHOP/RDDT/CAVA/GTLB/PATH/DKNG九家，当前25 available／319 pending／6 not_applicable。Python142、浏览器66、lint/build退出0；前八家公司真实4174测试页三价、每档详情SEC来源与390手机检查通过，pageerror0（.cache/cr036-round2-check.json）；DKNG随后加入，单独验证见后续记录。本轮仅把新增模型与已取得的10月2日真实350行情缓存重新关联，没有声称再次取得全量新行情或修复既有图表缺日。研究模型文件与JSON数据增加，schema_version=1未变；全量填数与push尚未完成。

DKNG新增三价和同批现价比较单独验证通过（.cache/cr036-dkng-check.json）：两个0价格正常显示$0、比较为有效值并严格着色，详情各档来源和8月新融资说明存在，pageerror0。当前全量覆盖门禁仍拒绝319个未完成公司且输出保持不变，.cache/cr036-release-coverage.log已更新；不是技术故障或找不到全部报价，是逐只条件研究仍未完成。

## CR-036第三批真实测试记录（2026-10-02，本地未发布）

- 新增CRCL、ETOR、KLAR、PLTR、NET、PYPL、WDAY、DOCU、MTCH、YELP十家条件模型；静态快照35 available / 309 pending / 6 not_applicable。完整逐股原文与假设见reviews/2026-10-02-full-valuation-progress.md。
- Python 142项通过（直接执行退出码0）、npm lint/build退出码0、Playwright 66项通过；git diff --check退出码0。第一次PowerShell重定向stderr的调用报告退出码1，但日志142项OK；随后直接执行确认退出码0，未将该重定向结果当作成功退出。
- 真实测试页新增十家30个价格、30个逐档主来源、零值和未复权现价严格比较色、无主表来源链接、CRCL手机弹窗均通过，无pageerror；证据.cache/cr036-round3-check.json与.cache/cr036-crcl-mobile.png（本地忽略文件）。
- 本轮复用先前2026-10-02真实350只同批行情，仅重新关联35家公司估值；没有额外声称再次取得最新市场报价。行情原验证350成功/0失败，690历史文件/10图表错误，活跃98/2、高风险230/4箱体成功/错误，日期不一致图表保持明确不可用。
- --require-complete实际拒绝剩余309家公司，已有静态快照保留；日志.cache/cr036-release-coverage.log。主行情占位文件未改写，没有提交或push，也没有部署；全量研究仍未完成。

## CR-036 第四至第六批本地校验（2026-10-02，未发布）

本轮补入 SMR、IMSR、RGTI、STUB、CHWY、DUOL、MP、POWL、INOD、NTGR 十家公司，当前情景快照为45已估值、299待估值、6跳过。研究及参数详见 `docs/reviews/2026-10-02-full-valuation-progress.md` 与 `scripts/valuation_assumptions.json`。三档均为明确条件下的研究者计算值，不是公司披露的建议买入价。部分股数、优先权益及营运现金采用已注明的上限/留存代理，不冒充精确公平估值。

- Python unittest：142通过、退出码0。
- lint、TypeScript/build：退出码0。
- Playwright离线回归：66通过、退出码0。
- 真实本地预览逐只校验：10家公司30个价格及30个详情来源入口；严格按同批未复权收盘价着色，0不当缺值；手机SMR详情及页面脚本错误检查通过。证据 `.cache/cr036-round6-check.json`。
- `--require-complete`等效真实调用拒绝299待估值公司；前后输出字节完全相同，未覆盖快照为发布成功。
- `git diff --check`通过。研究数据仍使用独立v1契约，未改日线指标、原名单、名单日期、研究周期或每日行情更新策略。

预览复用既有2026-10-02行情，350成功/0失败/0停牌；本轮没有重新下载行情，不把重新拼接估值称为新行情抓取。该盘中行情既有690历史文件/10图表错误（FIG、DOCN、ENOV、WEAV、INSP两口径），活跃箱体98成功/2错误，高风险箱体230成功/4错误；异常仍明确不可用。仓库行情安全占位文件保持原状。

全量344家公司填价仍未完成。本轮未commit、push或部署，以上本地测试不能当作全量交付或生产发布证据。


## CR-036 全量发布前验证（2026-10-03，覆盖此前分批进度）

- 344家公司三档全部完成，pending=0；6项非公司资产按用户要求留空。`python scripts/generate_valuation_scenarios.py --require-complete`退出0，独立v1快照严格门禁通过。来源、参数和逐公司限制见`reviews/2026-10-02-full-valuation-progress.md`。
- 143项Python、66项Chromium、lint及TypeScript/build均通过。最终真实页面核对350唯一代码/377列表行、344公司/6排除，全部价格、相对未复权现价百分比和严格颜色匹配；6个代表详情来源、390手机弹窗通过，pageerror=0。核查证据`.cache/cr036-full-browser.json`和`.cache/cr036-full-mobile.png`仅本地保存。
- 最新本地真实行情缓存`data_date=20261002`、`updated_at=2026-10-03T03:51-04:00`，两口径各350行情，0失败、0停牌；700历史文件、0图表错误，两个箱体100/234处理、0错误。此记录覆盖此前10月2盘中690文件/10错误，不把历史日志当当前结果。最终估值重新用同批raw收盘关联，没有将重新关联称为再次下载行情。
- 独立`valuation-scenarios.json`仍v1，新增适用金融模型`equity_dcf`；dashboard仅兼容可选`scenario_comparison`/`analyst_comparison`。CSV成员、日线金融公式、箱体算法、名单日期与日常/月度更新频率不变。仓库dashboard安全占位未改成真实行情。
- 独立复核修正RGNX还款封顶、BTBT既有利息重复、WYFI新增提款及付息资本配套、TE息前CF文案、ORCL新增资本与压力退出条件。未来融资和项目回收仍为研究者条件，价格0不是资料缺失或已证明完整经营价值为0。

提交与云端部署状态将在下一条记录给出；以上是本地验证，不等同已部署。

## CR-036 已发布全量基线（2026-10-03）

功能提交`fdf4c31`已push；[Actions 37162137565](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/37162137565)的checks/build/deploy全部success。真实构建日志350成功、0失败、0停牌、700历史文件/0错误，箱体100及234处理均0错误，data_date20261002。线上HTTP200：估值344 available/0 pending/6 not_applicable；未复权及复权各350行，纽约生成2026-10-03 19:35。上线后的三主表350唯一代码/377行，全部1032个公司情景价格及严格现价颜色/价差核对通过；6个来源详情、390手机及pageerror0验证通过。

研究基准2026-10-02，不由上述行情生成时间续期。主表仅乐观/保守/极端保守，来源仅详情，机构低/均/高为中性参考；RSI超卖红/超买绿/中性灰。覆盖此前所有“仍待全量/未push”分批记录。金融股权模型和可选比较字段向后兼容，原名单、行情指标、箱体公式及维护日期未变。

部署后仅补本条文档，以`[skip ci]`提交，沿用上述已验证功能部署，不重新发布占位行情。

## CR-037 / UI-036 本地验证（2026-10-04）

四个价格泡泡顺序为乐观/保守/极端保守/分析师低位，复用现有机构快照；首次挂载单次读取，详情共用，未重新抓取目标价或改估值日期/数值。143项Python、66项Chromium、lint/build通过；三主表1024/1440/390真实缓存截图、数字不溢出、四个圆角泡泡、机构来源详情通过，测试页4174已更新。首次回归发现StrictMode重复请求，已用组件内请求Promise复用修复，重新完整66项通过。JSON、金融公式、CSV和刷新周期不变。部署证据另记。

## CR-037 / UI-036 已发布（2026-10-04）

功能提交bf2c761已push；[Actions 37188611216](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/37188611216)全流程success。线上三张主表1024/1440/390四价泡泡顺序、数字不溢出及点击分析师低位查看来源均验证通过。143项Python、66项Chromium、lint/build通过；原分析师快照与估值数值/日期均未修改。JSON契约及公式不变。部署证据仅以[skip ci]文档提交补记，不重发占位行情。

## CR-038 / UI-037 本地验证（2026-10-04）

四价改为一个统一圆角泡泡，内四列细分隔且保留各数值颜色，不更改价格数据/现价空间/目标价标签。变更src/index.css、既有浏览器断言及规则文档；143Python、66Chromium、lint/build及三主表1024/1440/390真实缓存布局和来源详情验证均通过。JSON、研究日期、金融公式和请求次数不变；4174测试页已更新。线上发布证据另记。

## CR-038 / UI-037 已发布（2026-10-04）

功能74b8489已push，Actions 37189086318 checks/build/deploy全成功。线上三主表1024/1440/390已核实外层10px圆角、内部四项0px独立圆角，共用一个泡泡；四价数字、颜色与来源详情保持。143Python、66Chromium及lint/build通过，价格数据和JSON契约未改。仅补发布记录的文档提交使用[skip ci]。

## CR-039 / UI-039 / DATA-034 / RES-015（2026-10-06，本地未发布）

- 三主表融资／稀释风险单列三维信息块、筛选、可访问证据弹窗与失败重试；两箱体仅单股详情展示。独立静态研究输出，不变更行情、箱体公式或名单日期。
- 初始350行：complete=0，partial=3（GEMI/SPRY/LCID，沿用2026-09-27证据），unreviewed=341，not_applicable=6。未完成全量融资专项研究。原理FINANCING_RISK.md，人工唯一来源financing_assessments.json，月度生成命令generate_financing_review.py。
- 149项Python、69项Chromium完整回归均退出码0；lint和TypeScript/build通过。Windows沙箱内Playwright清理挂起，获自动审批后在沙箱外以缓存Chromium完成同一离线回归，无屏蔽测试。
- 真实yfinance验证350成功/0失败/0停牌，data_date=20261006，updated_at纽约2026-10-06 12:04（盘中快照，非当日完成日线）；682历史文件、18图表错误。活跃箱体100处理/0错误，高风险225处理/9错误；SECZ/EVMN/WRBY/CXM/ENOV/UHS/CATX/CPRI/SITE末日不一致明确不可用。无财经研究日期推进。
- 真实快照保存在忽略提交的.cache/cr039-real/dashboard.json；public/data/dashboard.json恢复仓库安全占位文件。真实数据三主表390/1024/1440验证页面不外溢、头体列数一致；持仓/活跃桌面表格完整，高风险池沿用横向滚动，手机身份列固定。GEMI真实证据弹窗手机检查通过。
- 本地预览http://127.0.0.1:4175/tao-us-stock-dashboard/，仅本机覆盖行情响应使用上述快照；未push或部署，不视为线上验收。

## CR-040 / UI-040 / DATA-034 / RES-016（2026-10-06，本地未发布）

- 仅持仓43资产专项核查：37公司全部有研究记录，29三维核实/8部分，36可比期末股数/ETOR股数待核；6非公司仅“—”且无按钮。融资覆盖统计按当前列表显示，其他列表复用已有记录，不开展新的全池核查。SPRY/LCID保留9月27日旧日期，305公司仍待核。
- SEC真实取证：37主体submissions及companyfacts共74请求全部成功；相关发行及后续主文件100份下载失败0，外企财务/收购附件追加6份成功。读取原文后人工核对类别、IPO/拆并股、发行证券及状态、同期间现金与偿债；全部工具净余额未穷尽。逐只报告reviews/2026-10-06-holdings-financing.md，原始事实/来源financing_assessments.json。
- 生成器实际导出350行（29完整/10部分/305待核/6不适用）；可比股数计算在indicators.py，独立融资v1新增可选comparison/share_growth_pct，原行情/箱体JSON不变。生成时Vite文件观察曾锁住旧快照，停止观察进程后同一原子导出成功，未放宽失败保护。
- 151项Python、69项Chromium、lint及TypeScript/build全部退出0；浏览器使用已有缓存，沙箱外完成同一离线命令以正常清理Windows进程。git diff --check通过。代码/资料及逐只日期/来源校验通过，无重复来源URL，37持仓公司无缺失研究记录。
- 真实数据三主表1024/1440/390复验：头体13列（高风险15列）一致、页面不外溢，持仓/活跃桌面完整，高风险池保留原横向滚动；手机固定身份与融资证据弹窗可用。旧本机验证脚本筛“关注”寻找GEMI超时，修正为本轮“高风险”后复验通过；不是研究资料或页面加载失败。
- 行情验证沿用本次CR-039同批350成功/0失败、data_date20261006、纽约12:04盘中缓存；682历史文件/18错误、两箱体100/0及225/9错误仍如实保留，不声称全图成功。仓库dashboard.json仍安全占位，名单/其它研究快照不变。
- 预览：http://127.0.0.1:4175/tao-us-stock-dashboard/#/watchlist。当前未push或部署，线上尚无本轮融资列。高/严重等级不改变既有资金、治理、生存或估值判断；8只剩余缺口详见报告，不能称全证券精确尽调。

## CR-041 / RES-017 / DATA-034（2026-10-06，本地未发布）

- 扩展活跃100：10持仓复用/90新增公司；58三维核实/42部分、94可比实际股数，17高风险/65关注/16暂未发现突出信号/2整体待核实（NU/MNDY）。持仓仍29完整/8部分/6不适用；旧持仓逐行研究未改。全350融资快照78完整/51部分/215未专项研究/6不适用。逐只来源、特殊口径与缺口见reviews/2026-10-06-active-financing.md。
- SEC真实取证180 API请求首轮7超时，重试后0失败；169条原文来源记录及155条发行/后续文件记录已取得并查证券主体、类型和状态，存在缓存/交叉，不称互不重复新文件。NU另外取得并读二季度完整财务6-K；COIN/RIVN/WULF截至10月6日新文件已读。缺全部净额度/结算或股份对齐的保留部分/未知，不用估值预测填事实；无关行政申报不续融资事实日期。
- 151项Python、lint、TypeScript/build退出0。默认npm test首次69用例未启动浏览器：本机缺匹配版本Chromium headless-shell，非页面断言失败；设置PLAYWRIGHT_CHANNEL=chrome后同一69项全部通过（39.9秒），不跳过测试、不下载新浏览器。Windows进程清理用获批沙箱外执行。
- 最终真实350行情缓存+融资快照在活跃#/research检查1024/1440/390：100行、头体13列一致、页面不外溢；两桌面表格完整，手机表内横向滚动与sticky身份保留；高风险17/待核实2筛选及NU监管资本、INOD新ATM原文弹窗通过，Escape可关闭。A档30及持仓43/不适用6复验通过。.cache/cr041-visual.json保存结果；截图已实际阅读。
- 静态数据-only扩展，未再改行情/箱体下载和公式；沿用CR-039真实350成功/0失败、data_date20261006纽约12:04盘中缓存，682历史文件/18图表错误、两箱体100/0及225/9错误，不声称全量图表成功。CSV、list-review与其它研究快照不变，financing-review仍schema_version=1。
- Vite锁文件时先停止本机预览再由原子导出生成，随后重启；未放宽失败保留旧快照保护。预览http://127.0.0.1:4175/tao-us-stock-dashboard/#/research。未push/部署，线上尚无CR-039—041融资列。静态资料随月度手动更新，不新增自动任务。
## CR-042 / RES-018 全量融资核查本地验收（2026-10-07，发布结果另记）

- 全350资产有独立融资记录：344家公司中78三维核实、266部分核实；6个非公司资产仅显示“—”。225家公司有可比股数计算。全量等级为31高风险、1严重、188关注、25暂未发现突出信号、99待核实、6不适用；资料覆盖不等于条款全部核清。
- 本轮新增217家公司逐只事实及缺口，包含刷新SPRY/LCID旧记录。434次SEC submissions/companyfacts请求0失败；578条发行及后续文件记录0下载失败。LAES半年报PDF已核读财务页，纠正受限现金、F股经济权益与已行权预付权证；其它重大差异与来源见2026-10-07-all-financing报告。
- 151项Python、lint、TypeScript/build退出0。69项Chromium完整离线回归退出0（37.8秒）；沙箱内曾在用例结束后挂起进程清理，获自动批准后在沙箱外执行同一命令正常结束，未跳过测试。
- 最终350真实行情缓存与融资快照检查三主表1024/1440/390：成员43/100/234、头体13/13/15列一致、页面不外溢、持仓/活跃桌面完整、高风险池保持横向滚动。池内10高风险/97待核实筛选、LAES证据弹窗及持仓6个“—”通过；截图已实际阅读。本地浏览器脚本首次等待超时，独立读取确认数据加载后完整重跑退出0。
- 行情沿用本轮CR-039真实验证：350成功/0失败，data_date20261006、纽约12:04盘中生成；682历史文件/18图表错误，两箱体100/0及225/9错误，仍明确不可用。公共dashboard占位、CSV、其它研究及名单日期均未改；新独立financing-review v1不改变原行情/箱体契约。用户已授权push，实际云端结果另记。

## CR-039—042 发布受阻（2026-10-07）

功能已提交 `b2fb7cb0b6797336abf6304f1be68e50bf4ea2d4`，本地验收通过，但未发布。首次push遇本机不可用代理127.0.0.1:10808；仅本次命令禁用代理后能连接GitHub，连续接收提交均返回`remote: Internal Server Error`，更换HTTP/1.1及本次缓冲仍失败。最后一次2026-10-07T15:11:54Z，GitHub Request ID `DBA5:60FE7:DF835:155FEE:6AC66138`。

只读确认现有Git凭据是仓库所有者且具repo/workflow权限。官方Git Data API上传同一文档blob也返回HTTP500；未成功创建提交或更新分支。连接器另返回403 `Resource not accessible by integration`，不与Git凭据权限混淆。原因未被GitHub说明，不能断言为权限配置或代码故障。远端main仍为`30bcee78e8100c10f721a60ce6bb8b11073502af`，未触发本轮Actions，不能称融资列已上线；无强制推送、全局设置修改或凭据落盘。服务恢复后用`git -c http.proxy= -c https.proxy= push origin main`重试，再完成Actions及线上验收；本轮发布失败记录使用独立文档提交保留。


## 2026-10-08 · CR-043 / UI-041：统一表格宽度（本地，未发布）

修复高风险主表1740px最小宽度和股票代码预览控件96px固定宽度；三主表统一比例列宽，箱体表固定表格布局。320–1023px按股票纵向分组并标注字段，全部数据保留；四价同泡泡，窄屏显示档位名称，波幅排序另有可操作按钮。桌面保留列对齐/吸顶，指标按钮换行。没有通过隐藏溢出掩盖缺列。

验证：项目`.venv/Scripts/python.exe -m unittest discover -s tests -v`，151项通过；`npm run lint`、`npm run build`退出0；`PLAYWRIGHT_CHANNEL=msedge npm test`，90项通过。默认系统Python缺yfinance，改用现有项目虚拟环境；Playwright默认Chromium未安装，使用已安装Edge（Chromium内核），没有屏蔽失败。30项布局回归覆盖五页320/390/768/1024/1440/1920px，三主表五指标、两口径、停牌、窄屏波幅排序和高风险额外两列；断言容器和单元格不溢出、设置scrollLeft仍为0。

补充视觉验证使用已有`.cache/cr039-real/dashboard.json`（350行情行，data_date=20261006），没有重新拉行情或修改占位文件。三主表六尺寸、五指标单元格检查无溢出；最终390/1024/1440关键尺寸默认视图再次通过。截图`.cache/table-width-390.png`、`.cache/table-width-1440.png`已查看，长融资/基本面文字、四价和最右指标完整。补充检查的开发控制台有既有融资来源重复React key警告，不属于宽度变更，未将控制台称为零警告。

变更文件：`src/index.css`、`src/App.tsx`、`src/BoxScreener.tsx`、`src/FinancingReview.tsx`、`src/PoolReview.tsx`、`src/PriceResearchCell.tsx`、`src/RsiCell.tsx`、`src/StockHistoryPreview.tsx`、`tests/browser/layout.spec.ts`；治理文档`PROJECT_RULES.md`、`AGENTS.md`、`docs/REQUIREMENTS.md`、`docs/CHANGE_REQUESTS.md`、`docs/DECISIONS.md`、`docs/CHANGELOG.md`及本文件。

JSON契约、指标/箱体公式、研究内容、名单/研究日期及行情调度均不变。代价是窄屏股票行更高，桌面长文换行。未commit/push/部署；线上版本不因本地验证变化。


## 2026-10-09 · CR-044 / UI-042：泡泡居中（本地，未发布）

本轮增量文件：`src/App.tsx`、`src/index.css`、`tests/browser/layout.spec.ts`和`AGENTS.md`、`docs/REQUIREMENTS.md`、`docs/CHANGE_REQUESTS.md`、`docs/CHANGELOG.md`及本文件。指标泡泡新增稳定class，内容水平/垂直居中，数字单行不拆开，进度条单独展示；表内融资三维摘要、价格、RSI、风险标签和箱体形态标签统一居中。详情正文不套表格居中规则；沿用CR-043的容器宽度约束。

151项Python、lint/build通过；90项浏览器通过，六尺寸三主表五指标/两口径断言泡泡居中、指标文本仅一行及无溢出。为了保留用户4173预览，使用临时`.cache/center-playwright.config.ts`以4174端口执行原完整测试集，`PLAYWRIGHT_CHANNEL=msedge npm test -- --config .cache/center-playwright.config.ts`；默认4173配置首次因已占用而未启动，不算通过。234只高风险池既有真实快照在390/1024/1440复验无失败，手机/桌面截图`.cache/center-bubble-{390|1440}.png`已查看。

本地预览`http://127.0.0.1:4173/tao-us-stock-dashboard/#/pool`已更新最新dist；行情仍为20261006本地快照。未提交/push/部署。JSON、公式、名单及研究日期不变；长融资文字居中后仍会换行，窄屏行高增加。


## CR-039–044 最新发布基线（2026-10-09）

用户本轮授权push。功能提交`4030f3e`及此前融资提交`b2fb7cb`已成功推送，覆盖此前GitHub 500阻挡与“本地未发布”备注。[Actions 37902341164](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/37902341164) checks/build/deploy全部success；151 Python、90 Chromium及lint/build通过。行情首轮生成成功，350成功/0失败/0停牌，700历史文件/0图表错误，两箱体100/234扫描均0错误，data_date20261008。

线上HTTP200，复权/未复权各350行，updated_at纽约2026-10-09 04:03。五页390/1024/1440共15种组合实测无页面/表格横向溢出，三主表泡泡居中、指标数字单行；成员43/100/234，两箱体默认候选28/45。高风险池1440截图`.cache/release-4030f3e-pool.png`已查看，原始结果`.cache/release-4030f3e-ui.json`、快照`.cache/release-4030f3e-data.json`和日志摘要在本地缓存。融资350行覆盖344公司及6不适用，78三维核实/266部分仍保留缺口；不把发布成功当成全量条款尽调完成。

CR-043/UI-041统一容器总宽度及CR-044/UI-042泡泡居中现已上线；金融公式、原行情/箱体JSON契约、成员与名单/研究日期不变。窄屏改为纵向分组，行高增加。仅补发布证据的文档提交使用[skip ci]，不重新部署占位数据。

## 2026-10-15 CR-045 / OPS-009：提前更新与交易日门禁

实现详见DAILY_UPDATE.md。用户授权前三项优化，已完成代码及规则同步：纽约16:15首次、15分钟补跑至19:45、22:30及次日03:15兜底；已发布同版本目标日跳过重复定时构建；NYSE日历目标日禁旧批次发布；定时独立短尝试、手动/推送最多3次间隔10分钟；完整目标日历史缓存使后续只补抓缺失/失败标的，缺Open图表不缓存。

本地164项Python、lint和TypeScript/build全部退出0。Windows沙箱首轮浏览器出现超时和进程清理挂起，已停止该次已结束的runner；沙箱外独立4174端口复跑中，首个箱体导航亦有30秒load超时，尚不能称90项全部通过。未改浏览器断言或放宽超时，云端现有checks将再次验证。真实Yahoo下载已取得350份目标日完整历史，指标/图表/箱体生成仍在进行；实际成功数/日期及GitHub发布证据待追加。仓库dashboard安全占位保持不变。原公共JSON、金融公式、成员及人工研究日期不变，新增内部部署marker。GitHub定时仍可能延迟或漏跑。

## 2026-10-15 CR-045 / OPS-009 最终发布验收（覆盖上段待验证状态）

功能提交1965278，最终[Actions 38701439254](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/38701439254) prepare/checks/build/deploy全流程success。166项Python、4项Node离线检查、90项Chromium、lint及TypeScript/build全部通过；未放宽浏览器断言/超时。此前本机Edge的两项导航load超时仍如实保留，不把本机首轮记为全通过；同代码云端完整90项通过。

云端真实Yahoo：目标/共同市场日20261014，349/349非加密覆盖，350行情成功/0失败/0停牌，700历史文件/0图表错误，两箱体100及234处理且0错误。首次尝试即成功；完整目标日历史缓存已由actions/cache/save@v5成功保存，后续同版本同目标日可选择性恢复。修正版明确区分全空网络失败（exit1，不误判旧日期）和已观察到的旧交易日（exit75并保留实际日期），回归覆盖。

线上HTTP200实读验证：data_date20261014、updated_at纽约2026-10-15 03:55、复权/未复权各350行、errors为空；update-state.json的revision精确匹配1965278b41136a62a2f3f6e00e23b4aa48ae9dfa。对该发布版本执行真实schedule预检查，得到target_date=20261014、needed=false，确认重复更新跳过。原dashboard安全占位仍未改，名单/人工研究日期与金融公式未变。

OPS-009已上线。正常交易日洛杉矶13:15（纽约16:15）首次尝试，15分钟补跑至纽约19:45，22:30/次日03:15兜底；提前收盘日仍16:15首次。GitHub调度延迟/漏跑及Yahoo完整性仍非项目可保证的SLA。本次只补发布证据的文档提交使用[skip ci]，不再重新抓取行情或发布占位数据；源码变化时预检查仍强制构建。


## CR-047 / DATA-035（2026-10-11，本地未发布）

持仓加入UPST/SOFI/XE，EIKN原已在持仓不重复；最终持仓46、活跃100、交集12、高风险池234、CSV350。XE业务短语按SEC公司原文修正，同步派生pool-review字段；研究与名单日期不重置，契约/公式不变。

真实同批350成功/0失败/0停牌，data_date20261009，700历史文件/0错误；两箱体100/234扫描均0错误。四只两口径日周K/RSI/三月波幅及研究身份核验通过，已有三档估值和分析师参考复用。EIKN/XE短历史长期指标保留空值；UPST/SOFI/XE融资partial不改完整。

Python151、lint、TypeScript/build通过；已安装Edge沙箱外Playwright90项通过，真实页面1440/390和两口径46成员/四代码唯一/四价及研究弹窗/无横向溢出检查通过。默认浏览器缺失与沙箱启动失败已定位，未跳过回归。真实文件只在.cache和dist，仓库dashboard仍安全占位。未commit/push/部署；本地真实预览 http://127.0.0.1:4176/tao-us-stock-dashboard/#/watchlist 。逐只结果、文件清单和来源见[持仓补充报告](reviews/2026-10-11-holdings-additions.md)。


## 2026-11-06 CR-046 / DATA-036 / UI-043 / RES-019 本地验收

持仓46不变、活跃101（A30/B36/C35）、交集12、联合135、CSV351。ROKU移出C、PL加B、LUMN加C，129家公司完成当前资料范围复核；融资73完整/56部分，全CSV345公司保留既有研究且216家未复核公司行不续期。治理v1仅输出135联合成员、复核11/6，当前可见重大RZLV/观察GEMI，CVNA调查resolved、新增IONQ内控。研究和逐只原文、参数及未核项见[本轮报告](reviews/2026-11-06-monthly-review.md)及company-review.json。

今日/本月/长期指标双向排序，本月基准为用户确认的上月最后交易日同口径收盘；旧JSON缺可选month_return_pct仍兼容。高风险两页暂隐，保留234成员和历史资料，旧路由显示暂停，不读取pool-review/pool-boxes；恢复前需补研究覆盖。既有其它金融公式、箱体及每日调度不变。远端9758976已合并保留OPS-009，不回退调度；原本地持仓补充重编号CR-047，ADR新条027避免与每日策略026冲突。

173 Python、4 Node、lint/build通过；浏览器首轮95/97，两项手机排序遇开发热更新上下文销毁，改为等待渲染/重试同一顺序断言后新增7项全部通过，最终完整云端结果待补。冷启动导航慢，本机临时4174/Edge并用120秒运行限额，仓库默认30秒未改；保留失败证据，不称首轮全通过。

真实首轮旧进程在合并前已开始，使用新名单/MTD实现：351成功0失败、702历史0错误、data_date20261105、纽约04:40；活跃101/0，隐藏池233/1（WEAV仅至10/23，日期不一致）。该轮不含后来合并的OPS-009目标日限制，最终生产计数以云端为准。真实构建两表六尺寸、五视图/两口径、月排序及两暂停路由共14组通过、0页面异常；截图已查看，文件.cache/monthly-2026-11-06/ui-*.png和ui-checks.json。安全占位未替换成真实行情，未新建自动研究任务。功能本地提交643d495、合并a4e4b9b，尚待最终发布。


## CR-046 / CR-047 最终发布验收（2026-11-06）

已发布，覆盖此前本轮“本地/待发布/待完整云端”状态。发布版本4b389681c908ca9d52f1140012f4b9e0bd341697（功能643d495、合并a4e4b9b），[Actions 42199825469](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/42199825469) prepare/checks/build/deploy全部success。云端173 Python、4 Node、97 Chromium、lint和TypeScript/build全部通过，仓库默认30秒浏览器限额和所有原断言保留；本地最终97/97亦通过。浏览器安装耗时较长但成功，无跳过检查或改CI策略。

云端首轮真实Yahoo目标/共同日20261105，349/350非加密覆盖；350行情成功、1失败、0停牌，复权/未复权各350行，700历史文件、0图表错误。失败为隐藏池WEAV，末日20261023，目标日不足，两口径各保留一条错误；没有以旧价冒充新价、推定停牌或修改隐藏池名单。活跃箱体101处理/0错误，隐藏池233处理/1错误（WEAV本批无行情）。最终不能写成全351成功或两池零错误。

线上HTTP200实读，update-state.revision精确匹配4b389681，data_date20261105、纽约生成2026-11-06 05:17；持仓46、活跃101（A30/B36/C35）、交集12、联合135全部有当批行情，新增PL/LUMN两口径K线版本/日期匹配，月涨跌135成员都有有效值。六份人工研究/名单JSON与本地逐对象相同，治理135行复核11/6；其它216公司研究行保留旧日期，隐藏池资料没有续期。CSV总351、高风险成员234保持。

两主表真实线上六尺寸320/390/768/1024/1440/1920、五视图与两口径、月排序及两隐藏旧路由复验14组通过、0页面错误；无单元格/页面溢出，旧路由不呈现表格或读取池研究。结果.cache/monthly-2026-11-06/release-checks.json、release-ui-checks.json及截图；截图已查看。默认52周进度和导航重置不变，高风险两页与导航已隐藏，资料保留供以后复核。

本轮129公司逐只当前资料复核、44家公司参数变化；融资73完整/56部分，剩余净ATM、转换/权证、季后现金及到期精确净额的缺口继续明示，不把研究或发布完成等同全量证券条款审计。名单与研究维护日11/6，日常行情不得续期；未新增自动研究任务。

JSON影响仅dashboard可选month_return_pct兼容扩展；治理仍v1字段但范围限定本轮135，私有reviewed_codes配合--scope visible拒绝越范围生成。原公式/窗口/箱体、CSV唯一来源及远端OPS-009调度缓存均保留。持仓补充编号整理CR-047/DATA-035，当前月度为CR-046/DATA-036/UI-043/RES-019。完整来源、文件清单及限制见[本轮报告](reviews/2026-11-06-monthly-review.md)。仅记录实际验收的后续文档提交使用[skip ci]，不重发空行情。


## CR-048 / UI-044 / DATA-037 最新已验证发布（2026-11-06）

Implemented并已发布：8e35124 / [Actions 42271565580](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/42271565580) prepare/checks/build/deploy全部success；176 Python、4 Node、105浏览器、lint/build通过。三张可见页共用简洁浮动回顶/回底；129家公司行业参考ETF已逐只核实并显示于业务下方，META=XLC，不代表实际基金成分。CSV唯一维护，dashboard/停牌摘要/boxes v4兼容增加可选sector_etf；金融公式、名单与人工研究日期不变。

真实线上revision匹配，data_date=20261105、纽约生成2026-11-06 13:35；两口径129公司ETF与CSV一致、人工研究文件精确保持。320/390/768/1024/1440/1920三页18组定位/布局核验通过，页面错误0，桌面及手机截图已检查。行情350成功/1失败（隐藏池WEAV仅至10/23，不推断停牌），700历史文件/0图表错误、活跃箱体101/0、隐藏池233/1。公开行业分类可能滞后，不能视为独立GICS认证或基金持仓证明。变更文件、来源及限制见[本轮报告](reviews/2026-11-06-scroll-sector.md)。


## CR-049 / DATA-038 / UI-045 已验证发布（2026-11-06）

Implemented并已上线：f360db5 / [Actions 42279725287](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/42279725287) prepare/checks/build/deploy全部success。180 Python、4 Node、107 Chromium、lint/build通过。129家公司重新逐只核查，120有官方直接持仓证据、9未找到可用行业/主题ETF；不再把行业代理称为基金持仓。保留23个已证实旧映射，更换97个、撤下9个；6非公司不适用，非重合隐藏池不扩研究。SMR=URA、META=XLC；官方截至11/4—11/6、核查11/6，45只基金被选用，本轮核对61只新鲜官方基金持仓。

线上revision匹配f360db5，data_date20261105、纽约生成2026-11-06 14:31，两口径各350行情行、各120条官方证据与CSV/静态研究完全一致；活跃箱体101/0且同一证据透传。其它人工研究JSON和名单日期与原版精确相同。全CSV行情350成功/1失败（隐藏池WEAV目标日不可用、最后10/23），700历史文件/0图表错误，隐藏箱体233/1，不称全量零失败。320/390/768/1024/1440/1920三页18组线上定位/布局核验及SMR/META官方链接、无证据标签撤下、CRWV箱体详情证据核验通过，桌面/手机截图已检查。

兼容新增sector_etf_holding及boxes可选symbol；CSV是所选基金唯一来源，独立sector-etf-review v1记录官方证据，日常行情不推进其日期，超过30天提示待复核。未核实RZLV/ATCH/MNTN/STUB/WBTN/RXST/RH/RELY/AEHR明确留空，不代表全市场不存在ETF持有；即便已核实也只证明官方该日快照，持仓可能变化。完整文件、证据和限制见[核查报告](reviews/2026-11-06-etf-holdings.md)及ETF_HOLDINGS.md。


## REQ-004：逐列规则文档验证完成（2026-11-06）

新增docs/COLUMN_RULES.md作为以后数据更新必读入口，链接现有指标/估值/价格/融资/治理/业务/ETF/箱体专项规则；AGENTS、PROJECT_RULES、README、月度/名单/研究维护流程均接入。修正过时入口与被后续CR覆盖的说明，未修改已接受金融公式。需求验收及逐项覆盖见docs/reviews/2026-11-06-column-rules.md。

变更仅Markdown：受影响文档115条本地文件/标题引用检查通过，git diff --check通过；Python报告180项通过、Node4项通过、lint/build成功、Playwright报告107 passed。源码/CSV/public-data及所有研究/名单日期不变，JSON无影响。未重新拉真实行情、不重新部署页面，真实功能生产证据沿用CR-049 / Actions42279725287；本轮推送文档使用[skip ci]，不把文档整理称作新一轮研究。未来新增或修改列必须同步索引及专项规则。

## CR-053 / UI-049 / DATA-040：本地验证（2026-11-10）

用户要求持仓新增since 11/5，并授权完成后直接push部署、注意排版。固定2026-11-05同口径收盘价，百分比（基准价）单行，可双向排序，缺日不替代；兼容新增since_20261105_pct / close_20261105。持仓1024–1279px四栏带标签分组、1280px起完整表格、手机原两栏分组；不改活跃页布局。

183 Python、4 Node、lint/build通过；111项浏览器用例逐项通过（本机Chrome，含新列六尺寸×两口径×五视图及排序/缺值/停牌/旧快照/导航），排版调整后再次回归见后续记录。真实生成隔离写入.cache/cr053-real/data，不覆盖仓库安全占位：data_date=20261109，350成功/1失败（隐藏池WEAV缺目标日，最后20261023），700历史文件/0图表错误；活跃箱体101/0，隐藏池233/1。持仓46行两口径基准价与2026-11-05历史收盘逐只相符，收益与历史比值核对通过。1440/1024/390真实截图已查看，所有MetricLine内容字号至少10px，无省略或横向裁切。

CSV、人工研究及名单日期文件未改；部署结果待后续记录。Yahoo上游缺行情风险仍存在；复权基准价会随后续上游复权调整。

补充排版验证：七尺寸320/390/768/1024/1280/1440/1920×两口径×五视图共70组，持仓46行逐项文本、单行边界及全页面无横向溢出通过，所有MetricLine字号至少10px。分组调整后的全量浏览器回归110项通过，发现1024px波幅快捷排序按钮随表头隐藏；已补上分组布局的可见快捷按钮，同时将既有布局测试的1024px持仓断言改为分组标签可见、表头隐藏（匹配本轮布局要求），并针对1024布局与新列完整用例重新验证。线上部署将再次运行全部111项。

## CR-053 / UI-049 / DATA-040 已验证发布（2026-11-10）

Implemented并已上线：功能提交beefb32bc89c1fc9b585c76225b8d8019b11b5dc / [Actions 42785976219](https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/42785976219)，prepare、checks/regression、build、deploy全部success。183 Python、4 Node、111 Chromium、lint/build通过。云端真实行情350成功/1失败（隐藏池WEAV目标日不可用，最后20261023），700历史文件/0图表错误，活跃箱体101/0、隐藏池233/1；线上data_date=20261109，updated_at纽约2026-11-10 03:55，revision精确匹配功能提交。

线上持仓46行×两口径×五视图×320/390/768/1024/1280/1440/1920共70组逐行文本/单行/边界检查通过，无页面横向溢出、无页面错误，所有MetricLine实际字号至少10px；两方向排序及进入活跃页不显示新列核验通过。390/1024/1440线上截图已查看。46行两口径新字段与本地独立真实生成逐项精确相等，本地每只基准价另与同日历史收盘核对。NVDA未复权显示-1.6%（$181.6）、META显示+6.0%（$605.08），固定比较2026-11-05。

行情JSON只兼容新增可选since_20261105_pct / close_20261105，旧快照仍可读；CSV未改，线上估值、ETF核查、高风险池、名单日期、治理、融资、分析师七份静态JSON解析后与仓库完全一致，无研究续期。变更文件：scripts/data_pipeline/indicators.py；src/App.tsx、dashboardData.ts、dashboardSort.ts、dataValidation.ts、index.css；tests/test_indicators.py、browser/layout.spec.ts、browser/since-nov5.spec.ts；AGENTS及REQUIREMENTS、COLUMN_RULES、METRIC_DEFINITIONS、ARCHITECTURE、CHANGE_REQUESTS、CHANGELOG、OPERATIONS。验证脚本/日志/截图位于.cache/cr053-*及.cache/verify-cr053-*.mjs。

剩余风险：Yahoo未来可能缺目标日或基准日价格，沿用现有门禁或缺值展示；复权基准随上游后续复权调整。隐藏池WEAV缺行情不影响持仓46只，不推断停牌或删除成员。上述记录覆盖本轮此前本地、待发布及排版调整中的中间状态。


## 2026-11-11 · CR-054 / UI-050 活跃股观察 since 11/5

用户要求仿照持仓页给活跃股观察增加since 11/5，并授权直接push。活跃总表及A/B/C五视图复用DATA-040字段、固定日期口径、括号基准价与排序。1024–1279px沿用持仓四栏标签分组，1280px起完整表格，手机两栏。

本地183 Python、4 Node、lint/build通过。Chromium全部116项用例断言通过，本机Windows测试服务退出阶段挂起，清理服务后进程非零退出，正式整流程结果以push后Actions为准。首次扩展测试将当前research路由再次导航误当作切页，已改成真正切页并复验全部116项断言。真实20261109快照活跃101行，两口径、五视图、320/390/768/1024/1280/1440/1920共70组逐行百分比/基准价、单行/边界及字体检查通过，实测字号至少10px，排序及页面错误检查通过。截图已查看390px，验证日志与截图在.cache/cr054-*。该快照为CR-053真实生成结果，350行情成功、1只失败（隐藏池WEAV）、700历史文件0图表错误，本轮新行情生成由部署Actions验证。

变更文件为src/App.tsx、src/index.css、tests/browser/layout.spec.ts、tests/browser/since-nov5.spec.ts，以及AGENTS、REQUIREMENTS、CHANGE_REQUESTS、COLUMN_RULES、METRIC_DEFINITIONS、ARCHITECTURE、CHANGELOG、OPERATIONS。JSON契约沿用原字段，CSV及研究快照无变更。发布状态待push后核验。


### CR-054 最终发布验证

功能提交e1236016eb0592ccc82372dd392f6cb6eee9711f已push至main，Actions 43080966483的prepare、checks、build、deploy全部成功。云端183 Python、4 Node、116 Chromium（3.0分钟）、lint/build通过，正式浏览器流程退出成功。本地Windows测试服务退出挂起已清理，云端完整成功消除了该项验证缺口。

真实生成350行情成功/1失败（隐藏池WEAV缺目标日行情），data_date20261110，updated_at纽约2026-11-11 13:51-05:00；700历史文件/0图表错误。线上update-state revision精确匹配功能提交。活跃101行、两口径、五视图、320/390/768/1024/1280/1440/1920共70组逐行百分比和基准价、MetricLine边界/单行及字号检查全部通过，实测字号至少10px，升降序、导航和页面错误检查通过，日志.cache/cr054-live.log。JSON契约沿用DATA-040，无CSV或人工研究快照变更。剩余上游限制为WEAV缺目标日数据，页面本次增加列已上线。

运行 https://github.com/icefly1991/tao-us-stock-dashboard/actions/runs/43080966483
