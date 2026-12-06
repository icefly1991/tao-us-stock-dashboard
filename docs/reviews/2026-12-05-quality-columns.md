# 高质量池原有列补查与缺口（CR-056 / RES-021 / DATA-042）

任务/人工研究日：2026-12-05。名单100只及2027-06-05半年复核日不变。逐列来源规则仍以COLUMN_RULES为准。

原问题是新增88只只接入名单与理由，没有接入原有专项资料；88只业务泛化、90只ETF/治理未覆盖、88只融资/估值/分析师未覆盖，CMG/DOCU旧估值过60天。因此页面能打开不能代表研究覆盖完整。

本轮主营业务100条细化；100只发行商直接持仓证据（截至2026-12-03或04）及来源/数量/权重/标识已核；100只分析师汇总参考已取得，原始报告日依然未知，不把抓取日冒充报告日。三档90组新建或到期重做，另10组沿用2026-11-06有效模型；非本池旧模型和逐股研究日不续期。

**融资未宣称全部核实：10只沿用原三维完成记录，90只为partial。** 已补股本、薪酬及现金流/资金事实，其中74条新记录有同类别及统一拆股口径的实际股数比较；工具净余额、受限/母子资金和12/24月偿债仍有明确缺口，缺项不强算零，不凭正现金流给clear。

90组价格是研究者五年FCFE、股数、融资和折现条件预算；不是已披露事实、公司指导价或保证底价。历史FCF只是参照，未来现金要能按预算服务债务及经营才成立，工具或资本需求超预算时模型须重做。外币预算按12/04明确FX换成百万USD。TSM的ADS、NVO A/B、IBKR上市A类/非控股权益分别处理，未把客户资金当可分配现金。

**MPWR补充事项：** 2026 Q3披露递延所得税重大内控缺陷截至9/30未整改。已按controls/disclosed/elevated单列，不称造假或生存危机，不自动换股。[SEC Item 4](https://www.sec.gov/Archives/edgar/data/1280452/000162828026069440/mpwr-20260930.htm)。

证据：[ETF原始行与哈希](2026-12-05-quality-etf-holdings-evidence.json)、[融资事实与保留缺口](2026-12-05-quality-financing-evidence.json)、[逐公司现金预算、汇率及股数](2026-12-05-quality-valuation-evidence.json)。页面每只价格/融资详情保留来源和实际日期。原129 ETF历史文件保留，100只优先本轮独立证据；其余研究不续期。

|代码|主营业务|ETF · 持仓截至|融资核实|乐观 / 保守 / 压力（美元）· 估值日|分析师低位（美元）|治理|
|---|---|---|---|---|---|---|
|AMD|CPU与AI加速芯片|[XLK](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xlk.xlsx) · 2026-12-03|原完成记录|138.80 / 40.12 / 5.51 · 2026-11-06|500.00|财报初筛|
|QCOM|手机芯片与专利授权|[SOXX](https://www.ishares.com/us/products/239705/ishares-semiconductor-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|128.28 / 63.90 / 24.12 · 2026-12-05|100.00|财报初筛|
|MU|DRAM与闪存芯片|[XLK](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xlk.xlsx) · 2026-12-03|原完成记录|324.75 / 101.39 / 26.07 · 2026-11-06|361.00|财报初筛|
|AMAT|半导体制造设备|[SOXX](https://www.ishares.com/us/products/239705/ishares-semiconductor-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|129.07 / 55.70 / 19.60 · 2026-12-05|358.00|财报初筛|
|LRCX|刻蚀与薄膜沉积设备|[SOXX](https://www.ishares.com/us/products/239705/ishares-semiconductor-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|85.75 / 36.15 / 11.10 · 2026-12-05|248.00|财报初筛|
|KLAC|半导体检测量测|[SOXX](https://www.ishares.com/us/products/239705/ishares-semiconductor-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|54.10 / 25.47 / 8.94 · 2026-12-05|145.00|财报初筛|
|ASML|光刻设备与维护|[SOXX](https://www.ishares.com/us/products/239705/ishares-semiconductor-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|682.21 / 289.16 / 84.77 · 2026-12-05|837.82|财报初筛|
|TSM|晶圆代工与先进封装|[SOXX](https://www.ishares.com/us/products/239705/ishares-semiconductor-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|154.11 / 68.66 / 15.08 · 2026-12-05|440.00|财报初筛|
|ADI|模拟与混合信号芯片|[SOXX](https://www.ishares.com/us/products/239705/ishares-semiconductor-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|146.07 / 73.43 / 25.53 · 2026-12-05|323.00|财报初筛|
|NXPI|汽车与工业芯片|[SOXX](https://www.ishares.com/us/products/239705/ishares-semiconductor-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|188.99 / 87.02 / 26.55 · 2026-12-05|175.00|财报初筛|
|MPWR|电源管理芯片|[SOXX](https://www.ishares.com/us/products/239705/ishares-semiconductor-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|195.78 / 79.23 / 16.72 · 2026-12-05|1,500.00|内控整改观察|
|TER|芯片测试与工业自动化|[SOXX](https://www.ishares.com/us/products/239705/ishares-semiconductor-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|75.94 / 28.21 / 6.90 · 2026-12-05|240.00|财报初筛|
|ANET|数据中心以太网设备|[XLK](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xlk.xlsx) · 2026-12-03|部分，缺口见详情|73.85 / 31.65 / 8.37 · 2026-12-05|201.73|财报初筛|
|APH|连接器与互连系统|[XLK](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xlk.xlsx) · 2026-12-03|部分，缺口见详情|34.03 / 14.58 / 3.65 · 2026-12-05|85.00|财报初筛|
|TXN|模拟与嵌入式芯片|[SOXX](https://www.ishares.com/us/products/239705/ishares-semiconductor-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|116.03 / 51.17 / 12.42 · 2026-12-05|278.00|财报初筛|
|CRUS|音频与混合信号芯片|[IYW](https://www.ishares.com/us/products/239522/ishares-u-s-technology-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|126.28 / 59.33 / 17.03 · 2026-12-05|95.00|财报初筛|
|MSFT|云计算与企业软件|[XLK](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xlk.xlsx) · 2026-12-03|原完成记录|305.85 / 131.86 / 25.46 · 2026-11-06|440.00|财报初筛|
|AAPL|消费电子与数字服务|[XLK](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xlk.xlsx) · 2026-12-03|部分，缺口见详情|147.67 / 77.74 / 28.62 · 2026-12-05|250.00|财报初筛|
|APP|移动广告技术平台|[XLC](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xlc.xlsx) · 2026-12-03|原完成记录|218.43 / 92.98 / 18.22 · 2026-11-06|347.00|财报初筛|
|ADBE|创意与文档软件|[IGV](https://www.ishares.com/us/products/239771/ishares-expanded-tech-software-sector-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|326.44 / 148.52 / 40.28 · 2026-12-05|140.00|财报初筛|
|INTU|财税与小企业软件|[IGV](https://www.ishares.com/us/products/239771/ishares-expanded-tech-software-sector-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|480.82 / 207.91 / 53.63 · 2026-12-05|270.00|财报初筛|
|CDNS|芯片设计软件|[IGV](https://www.ishares.com/us/products/239771/ishares-expanded-tech-software-sector-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|106.40 / 44.10 / 9.84 · 2026-12-05|300.00|财报初筛|
|ADSK|工程设计与建模软件|[IGV](https://www.ishares.com/us/products/239771/ishares-expanded-tech-software-sector-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|166.74 / 75.38 / 17.88 · 2026-12-05|215.00|财报初筛|
|FTNT|网络安全设备与服务|[IGV](https://www.ishares.com/us/products/239771/ishares-expanded-tech-software-sector-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|63.95 / 28.81 / 7.38 · 2026-12-05|110.00|财报初筛|
|CHKP|网络与云安全|[BUG](https://www.globalxetfs.com/funds/bug) · 2026-12-04|部分，缺口见详情|134.70 / 66.33 / 21.89 · 2026-12-05|130.00|财报初筛|
|PLTR|数据分析与AI软件|[XLK](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xlk.xlsx) · 2026-12-03|原完成记录|25.28 / 8.87 / 4.12 · 2026-11-06|80.00|财报初筛|
|SHOP|电商建站与商户服务|[EBIZ](https://www.globalxetfs.com/funds/ebiz) · 2026-12-04|原完成记录|38.44 / 13.30 / 4.67 · 2026-11-06|120.00|财报初筛|
|UBER|网约车与即时配送|[IYC](https://www.ishares.com/us/products/239506/ishares-u-s-consumer-discretionary-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|76.29 / 31.87 / 3.84 · 2026-12-05|70.00|财报初筛|
|BKNG|在线旅行预订|[IYC](https://www.ishares.com/us/products/239506/ishares-u-s-consumer-discretionary-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|185.95 / 84.23 / 18.51 · 2026-12-05|150.00|财报初筛|
|ABNB|短租住宿预订平台|[IYC](https://www.ishares.com/us/products/239506/ishares-u-s-consumer-discretionary-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|99.79 / 42.35 / 7.05 · 2026-12-05|164.00|财报初筛|
|NFLX|流媒体影视订阅|[XLC](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xlc.xlsx) · 2026-12-03|部分，缺口见详情|37.22 / 16.40 / 2.85 · 2026-12-05|57.00|财报初筛|
|SPOT|音频流媒体订阅|[IYC](https://www.ishares.com/us/products/239506/ishares-u-s-consumer-discretionary-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|272.75 / 107.23 / 16.85 · 2026-12-05|443.91|财报初筛|
|ZM|视频会议与通信软件|[IGV](https://www.ishares.com/us/products/239771/ishares-expanded-tech-software-sector-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|66.17 / 28.72 / 6.15 · 2026-12-05|79.00|财报初筛|
|DOCU|电子签名与合同软件|[IGV](https://www.ishares.com/us/products/239771/ishares-expanded-tech-software-sector-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|65.35 / 26.54 / 4.34 · 2026-12-05|70.00|财报初筛|
|MANH|仓储与供应链软件|[IGV](https://www.ishares.com/us/products/239771/ishares-expanded-tech-software-sector-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|90.23 / 40.32 / 8.84 · 2026-12-05|230.00|财报初筛|
|TYL|政府公共部门软件|[IGV](https://www.ishares.com/us/products/239771/ishares-expanded-tech-software-sector-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|251.68 / 109.05 / 24.56 · 2026-12-05|375.00|财报初筛|
|NKE|运动鞋服与品牌零售|[XLY](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xly.xlsx) · 2026-12-03|原完成记录|30.57 / 11.82 / 1.66 · 2026-11-06|19.00|财报初筛|
|MCD|快餐品牌与加盟经营|[XLY](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xly.xlsx) · 2026-12-03|原完成记录|185.25 / 67.66 / 0.00 · 2026-11-06|230.00|财报初筛|
|LULU|运动休闲服饰|[IYC](https://www.ishares.com/us/products/239506/ishares-u-s-consumer-discretionary-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|160.50 / 63.20 / 13.52 · 2026-12-05|44.00|财报初筛|
|DECK|HOKA与UGG鞋履|[IYC](https://www.ishares.com/us/products/239506/ishares-u-s-consumer-discretionary-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|116.99 / 52.99 / 10.88 · 2026-12-05|70.00|财报初筛|
|ONON|运动跑鞋与服饰|[IYC](https://www.ishares.com/us/products/239506/ishares-u-s-consumer-discretionary-etf/latest-holdings.csv) · 2026-12-03|原完成记录|20.56 / 9.36 / 4.54 · 2026-11-06|19.93|原重点记录|
|CMG|墨西哥风味连锁快餐|[IYC](https://www.ishares.com/us/products/239506/ishares-u-s-consumer-discretionary-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|19.68 / 8.30 / 1.43 · 2026-12-05|32.00|财报初筛|
|TXRH|连锁牛排餐厅|[IYC](https://www.ishares.com/us/products/239506/ishares-u-s-consumer-discretionary-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|100.52 / 41.40 / 7.70 · 2026-12-05|133.00|财报初筛|
|ULTA|美妆零售与门店服务|[IYC](https://www.ishares.com/us/products/239506/ishares-u-s-consumer-discretionary-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|400.99 / 165.95 / 31.87 · 2026-12-05|520.00|财报初筛|
|WSM|家居用品与家具零售|[IYC](https://www.ishares.com/us/products/239506/ishares-u-s-consumer-discretionary-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|136.34 / 57.03 / 11.66 · 2026-12-05|160.00|财报初筛|
|RL|服饰品牌与授权|[IYC](https://www.ishares.com/us/products/239506/ishares-u-s-consumer-discretionary-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|236.02 / 100.13 / 16.33 · 2026-12-05|250.00|财报初筛|
|TPR|Coach等时尚品牌|[IYC](https://www.ishares.com/us/products/239506/ishares-u-s-consumer-discretionary-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|106.48 / 47.14 / 7.17 · 2026-12-05|96.00|财报初筛|
|TJX|折扣服饰与家居零售|[IYC](https://www.ishares.com/us/products/239506/ishares-u-s-consumer-discretionary-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|83.78 / 37.77 / 9.15 · 2026-12-05|135.00|财报初筛|
|ROST|折扣百货零售|[IYC](https://www.ishares.com/us/products/239506/ishares-u-s-consumer-discretionary-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|126.95 / 55.19 / 11.00 · 2026-12-05|187.00|财报初筛|
|HD|家装建材零售|[IYC](https://www.ishares.com/us/products/239506/ishares-u-s-consumer-discretionary-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|227.83 / 107.40 / 20.85 · 2026-12-05|310.00|财报初筛|
|NVR|住宅建造与按揭服务|[XHB](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xhb.xlsx) · 2026-12-03|部分，缺口见详情|4,957.57 / 2,096.04 / 319.16 · 2026-12-05|4,864.00|财报初筛|
|PHM|住宅建造与金融服务|[XHB](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xhb.xlsx) · 2026-12-03|部分，缺口见详情|109.90 / 44.75 / 5.87 · 2026-12-05|100.00|财报初筛|
|DHI|住宅建造与开发|[XHB](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xhb.xlsx) · 2026-12-03|部分，缺口见详情|165.93 / 74.09 / 10.24 · 2026-12-05|114.00|财报初筛|
|TOL|高端住宅建造|[XHB](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xhb.xlsx) · 2026-12-03|部分，缺口见详情|163.59 / 68.16 / 9.08 · 2026-12-05|118.00|财报初筛|
|LLY|糖尿病肥胖与专科药|[XLV](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xlv.xlsx) · 2026-12-03|部分，缺口见详情|293.62 / 114.88 / 15.39 · 2026-12-05|940.00|财报初筛|
|NVO|糖尿病与肥胖治疗药|[PPH](https://www.vaneck.com/us/en/etf/equity/pph/holdings/download/xlsx/) · 2026-12-03|部分，缺口见详情|22.75 / 9.64 / 1.52 · 2026-12-05|38.86|财报初筛|
|VRTX|囊性纤维化与专科药|[IBB](https://www.ishares.com/us/products/239699/ishares-biotechnology-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|196.26 / 88.69 / 13.59 · 2026-12-05|350.00|财报初筛|
|REGN|抗体与生物制药|[IBB](https://www.ishares.com/us/products/239699/ishares-biotechnology-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|511.90 / 214.26 / 31.09 · 2026-12-05|812.00|财报初筛|
|ISRG|机器人辅助手术系统|[IHI](https://www.ishares.com/us/products/239516/ishares-u-s-medical-devices-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|186.36 / 75.12 / 11.58 · 2026-12-05|324.00|财报初筛|
|BSX|微创介入医疗器械|[IHI](https://www.ishares.com/us/products/239516/ishares-u-s-medical-devices-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|35.03 / 15.44 / 2.30 · 2026-12-05|41.00|财报初筛|
|SYK|骨科与外科医疗器械|[IHI](https://www.ishares.com/us/products/239516/ishares-u-s-medical-devices-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|208.43 / 87.64 / 16.61 · 2026-12-05|265.00|财报初筛|
|EW|心脏瓣膜与结构心脏|[IHI](https://www.ishares.com/us/products/239516/ishares-u-s-medical-devices-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|39.49 / 17.00 / 2.49 · 2026-12-05|84.00|财报初筛|
|IDXX|宠物诊断与检测服务|[IHI](https://www.ishares.com/us/products/239516/ishares-u-s-medical-devices-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|272.02 / 113.40 / 17.76 · 2026-12-05|470.00|财报初筛|
|ZTS|动物疫苗与兽药|[PPH](https://www.vaneck.com/us/en/etf/equity/pph/holdings/download/xlsx/) · 2026-12-03|部分，缺口见详情|91.94 / 41.25 / 6.79 · 2026-12-05|73.00|财报初筛|
|DXCM|连续血糖监测系统|[IHI](https://www.ishares.com/us/products/239516/ishares-u-s-medical-devices-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|68.71 / 27.50 / 3.18 · 2026-12-05|78.00|财报初筛|
|PODD|贴片式胰岛素泵|[IHI](https://www.ishares.com/us/products/239516/ishares-u-s-medical-devices-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|82.21 / 33.26 / 3.44 · 2026-12-05|135.00|财报初筛|
|A|生命科学分析仪器|[XLV](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xlv.xlsx) · 2026-12-03|部分，缺口见详情|73.63 / 31.99 / 5.99 · 2026-12-05|167.00|财报初筛|
|MDT|多领域医疗器械|[IHI](https://www.ishares.com/us/products/239516/ishares-u-s-medical-devices-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|81.07 / 36.42 / 6.41 · 2026-12-05|95.00|财报初筛|
|EXEL|肿瘤治疗药物|[IBB](https://www.ishares.com/us/products/239699/ishares-biotechnology-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|59.95 / 24.65 / 2.68 · 2026-12-05|41.00|财报初筛|
|NBIX|神经与精神疾病药物|[IBB](https://www.ishares.com/us/products/239699/ishares-biotechnology-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|143.36 / 58.40 / 7.16 · 2026-12-05|150.00|财报初筛|
|CMI|发动机与动力系统|[XLI](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xli.xlsx) · 2026-12-03|部分，缺口见详情|322.82 / 141.09 / 21.10 · 2026-12-05|462.00|财报初筛|
|EMR|工业自动化与控制|[XLI](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xli.xlsx) · 2026-12-03|部分，缺口见详情|95.06 / 38.60 / 5.04 · 2026-12-05|113.00|财报初筛|
|ROK|工业自动化软件硬件|[XLI](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xli.xlsx) · 2026-12-03|部分，缺口见详情|226.35 / 94.45 / 14.46 · 2026-12-05|295.00|财报初筛|
|TT|暖通空调与温控系统|[XLI](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xli.xlsx) · 2026-12-03|部分，缺口见详情|289.68 / 122.80 / 21.43 · 2026-12-05|414.00|财报初筛|
|PWR|电力能源基础设施工程|[XLI](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xli.xlsx) · 2026-12-03|部分，缺口见详情|326.13 / 126.63 / 16.88 · 2026-12-05|420.00|财报初筛|
|GE|航空发动机与服务|[XLI](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xli.xlsx) · 2026-12-03|部分，缺口见详情|132.22 / 59.13 / 10.97 · 2026-12-05|280.00|财报初筛|
|RTX|航空航天与国防系统|[XAR](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xar.xlsx) · 2026-12-03|部分，缺口见详情|111.53 / 48.37 / 7.76 · 2026-12-05|200.00|财报初筛|
|LMT|军用航空与导弹系统|[XAR](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xar.xlsx) · 2026-12-03|部分，缺口见详情|552.71 / 256.10 / 49.86 · 2026-12-05|498.00|财报初筛|
|NOC|国防航空与航天系统|[XAR](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xar.xlsx) · 2026-12-03|部分，缺口见详情|428.29 / 190.82 / 30.19 · 2026-12-05|430.00|财报初筛|
|GD|军舰战车与公务机|[XAR](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xar.xlsx) · 2026-12-03|部分，缺口见详情|316.96 / 136.96 / 25.64 · 2026-12-05|320.00|财报初筛|
|HWM|航空航天精密金属件|[XLI](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xli.xlsx) · 2026-12-03|部分，缺口见详情|77.69 / 34.60 / 4.75 · 2026-12-05|230.00|财报初筛|
|HEI|航空零部件与电子设备|[XAR](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xar.xlsx) · 2026-12-03|部分，缺口见详情|118.33 / 50.44 / 6.79 · 2026-12-05|294.00|财报初筛|
|ODFL|零担货运物流|[XLI](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xli.xlsx) · 2026-12-03|部分，缺口见详情|103.03 / 43.83 / 6.42 · 2026-12-05|158.00|财报初筛|
|SAIA|零担货运物流|[IYJ](https://www.ishares.com/us/products/239514/ishares-u-s-industrials-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|211.27 / 83.87 / 6.90 · 2026-12-05|285.00|财报初筛|
|NUE|钢铁生产与加工|[XME](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xme.xlsx) · 2026-12-03|部分，缺口见详情|186.98 / 70.59 / 8.58 · 2026-12-05|226.00|财报初筛|
|STLD|钢铁与金属循环利用|[XME](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xme.xlsx) · 2026-12-03|部分，缺口见详情|147.99 / 54.57 / 5.24 · 2026-12-05|205.45|财报初筛|
|VMC|建筑骨料与材料|[XLB](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xlb.xlsx) · 2026-12-03|部分，缺口见详情|143.78 / 57.00 / 7.54 · 2026-12-05|240.00|财报初筛|
|XOM|油气一体化与炼化|[XLE](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xle.xlsx) · 2026-12-03|部分，缺口见详情|122.06 / 55.29 / 9.49 · 2026-12-05|162.00|财报初筛|
|CVX|油气勘探生产与炼化|[XLE](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xle.xlsx) · 2026-12-03|部分，缺口见详情|206.90 / 92.84 / 14.98 · 2026-12-05|202.00|财报初筛|
|COP|油气勘探与生产|[XLE](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xle.xlsx) · 2026-12-03|部分，缺口见详情|120.15 / 54.24 / 6.27 · 2026-12-05|122.00|财报初筛|
|EOG|油气勘探与生产|[XLE](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xle.xlsx) · 2026-12-03|部分，缺口见详情|155.63 / 68.23 / 7.12 · 2026-12-05|147.00|财报初筛|
|FANG|二叠纪盆地油气开采|[XLE](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xle.xlsx) · 2026-12-03|部分，缺口见详情|216.28 / 86.86 / 8.32 · 2026-12-05|185.00|财报初筛|
|SLB|油田技术与服务|[XLE](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xle.xlsx) · 2026-12-03|部分，缺口见详情|40.68 / 18.16 / 2.83 · 2026-12-05|44.00|财报初筛|
|AEM|黄金勘探与采矿|[RING](https://www.ishares.com/us/products/239654/ishares-msci-global-gold-miners-etf/latest-holdings.csv) · 2026-12-03|部分，缺口见详情|120.24 / 53.48 / 6.81 · 2026-12-05|90.00|财报初筛|
|HOOD|证券与数字资产经纪|[KCE](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-kce.xlsx) · 2026-12-03|原完成记录|41.30 / 12.81 / 0.00 · 2026-11-06|59.00|原重点记录|
|IBKR|电子证券经纪平台|[KCE](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-kce.xlsx) · 2026-12-03|部分，缺口见详情|35.89 / 15.15 / 3.24 · 2026-12-05|75.00|财报初筛|
|MA|银行卡支付网络与服务|[XLF](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-xlf.xlsx) · 2026-12-03|部分，缺口见详情|307.40 / 136.04 / 23.08 · 2026-12-05|550.00|财报初筛|
|CME|期货期权交易与清算|[KCE](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-kce.xlsx) · 2026-12-03|部分，缺口见详情|197.60 / 91.26 / 16.36 · 2026-12-05|227.00|财报初筛|
|SPGI|信用评级与金融数据|[KCE](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-kce.xlsx) · 2026-12-03|部分，缺口见详情|295.16 / 131.81 / 20.36 · 2026-12-05|500.00|财报初筛|
|MCO|信用评级与风险分析|[KCE](https://www.ssga.com/library-content/products/fund-data/etfs/us/holdings-daily-us-en-kce.xlsx) · 2026-12-03|部分，缺口见详情|286.83 / 125.84 / 18.39 · 2026-12-05|505.00|财报初筛|

## 生成与复核

CSV唯一维护身份、成员、业务及ETF；融资源financing_assessments.json，估值源valuation_assumptions.json，治理源governance_coverage.json+governance_events.json。人工更新后运行原生成器与validate_sector_etfs.py；治理scope visible含质量池，日期按逐行核查而非整批续期。分析师行fetched_at为实际抓取时刻，根级旧全池日期仍保留。

研究范围与深度分别报告；295份初取文档加NVO季度6-K补充属于取证，不能等同完全读懂每份报告或完成法律/偿债审计。后续净工具、偿债及资金限制问题保留partial，本表不出具无风险结论。
