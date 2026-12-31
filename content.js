// =========================================================================
// 润芯微 2026 年度回顾 · 独立文案与配图配置文件
// 说明：文字同事或领导需要改字时，直接修改本文件并刷新浏览器即可 1 秒生效！
// =========================================================================

window.ANNUAL_REVIEW_DATA = {
  // 默认首屏方案：'a'（蓝调帆船） | 'b'（蓝调灯塔） | 'c'（蓝调雪山光轨）
  defaultHero: "c",

  hero: {
    brandName: "润芯微",
    titleLine1: "全域智能",
    titleLine2: "基座成势",
    subtitle: "润芯微 2026 年度回顾",
    enTag: "2026 ANNUAL REVIEW",
    quotes: {
      a: "以创新为帆 · 驶向智联新纪元",
      b: "循光而行，每一天都在躬身作答",
      c: "以技术为核 · 以生态为翼 · 共赴新程"
    }
  },

  prologue: {
    eyebrow: "PROLOGUE · 年度主题",
    themeLines: [
      "岁序更替，智启新程",
      "2026，润芯微以“芯片+操作系统+AI”",
      "国产智能基座为锚",
      "在战略升维、技术跃迁、规模量产与开源共建中",
      "稳步向前"
    ],
    themeHighlightLines: [
      "从国产智能基座构建者",
      "升级为多端智能全场景赋能者",
      "让智能成为可能"
    ],
    overviewTitle: "全年概览",
    overviewParagraphs: [
      "回望2026，发布“1+4+N”战略体系，国产芯片智能座舱累计量产上车突破100万台；",
      "Gemini-S1成为全球首款通过openvela官方认证的开发板，知微AI OS与知润端侧多模态模型相继发布，CNAS、CMMI 5级与ISO五项体系认证陆续落地。",
      "从苏州、盐城、杭州到重庆，研发、生态与智造协同并进；教育金、APEC技术保障与端侧AI文化共创，亦让技术有了更温润的落点。"
    ]
  },

  // 6 大板块（每板块：章节头 + 1句导语 + 3~4张图文合一横滑故事卡）
  sections: [
    {
      id: "part-01",
      partNo: "Part 01",
      cnIndex: "一",
      title: "战略升维与分子公司拓展",
      enTitle: "STRATEGIC UPGRADE",
      lead: "全域智能，先从战略与布局落笔。「1+4+N」锚定四大赛道；盐城、杭州子公司相继落子，让国产智能基座有了组织支点，也为技术突破铺开起点。",
      accent: "blue",
      cards: [
        {
          code: "1-1",
          date: "1+4+N",
          title: "“1+4+N”战略发布",
          body: "4月25日北京车展正式发布「1+4+N」：知芯计算平台+知微AI OS+知润端侧模型构成国产智能基座，赋能车端、移动端、AI硬件与具身智能四大赛道。",
          image: "assets/photos/润芯微科技2026年度回顾_配图合集/一-2_北京车展战略发布会/163_北京车展发布会_01.jpg",
          photoNote: "北京车展战略与产品发布会主视觉",
          photoSize: "900×500"
        },
        {
          code: "1-2",
          date: "长三角落子",
          title: "盐城晶芯智微揭牌",
          body: "3月12日，全资子公司盐城晶芯智微在盐南高新区揭牌，聚焦智能技术本地化研发、转化与落地，成为润芯微深化长三角布局的关键落子。",
          image: "assets/photos/custom_yancheng_opening.jpg",
          photoNote: "盐城晶芯智微揭牌仪式现场",
          photoSize: "900×500"
        },
        {
          code: "1-3",
          date: "具身智能",
          title: "杭州润芯微开业",
          body: "5月29日，全资子公司杭州润芯微在拱墅区开业，作为「1+4+N」中聚焦具身智能的核心载体，联动长三角资源推进AI技术转化与场景落地。",
          image: "assets/photos/润芯微科技2026年度回顾_配图合集/一-4_杭州形弈科技开业/163_杭州形弈开业_01.jpg",
          photoNote: "杭州润芯微开业揭牌现场",
          photoSize: "900×500"
        }
      ]
    },
    {
      id: "part-02",
      partNo: "Part 02",
      cnIndex: "二",
      title: "技术基座与产品突破",
      enTitle: "TECH & PRODUCTS",
      lead: "战略与布局落定，技术有了着力点。悦行200、畅行100与知微AI OS、知润模型集中亮相，悦行200-Pro与岚图玲珑智慧屏落地真实场景——底座变成可量产的产品，也赢得车企信任。",
      accent: "cyan",
      cards: [
        {
          code: "2-1",
          date: "100K+80T",
          title: "车展产品矩阵集中亮相",
          body: "悦行200量产底座算力60K~90K、国产化率90%；畅行100舱驾一体平台算力100K+80T，支持高速NOA与自动泊车；知微AI OS Lite等同步亮相。",
          image: "assets/photos/custom_autoshow_matrix.jpg",
          photoNote: "悦行 200、畅行 100 与 Rbox-S100 产品展台",
          photoSize: "900×500"
        },
        {
          code: "2-2",
          date: "数据不出车",
          title: "智能体 OS 与知润模型",
          body: "Agent OS以主智能体为中枢统一调度全车资源，知润端侧多模态模型专注本地实时理解，低时延、低功耗、数据不出车，推动从功能堆砌走向智能体重构。",
          image: "assets/photos/润芯微科技2026年度回顾_配图合集/二-2_知微AIOS与知润模型/车展知微知润_07.jpg",
          photoNote: "知微 AI OS 与知润端侧模型发布海报",
          photoSize: "900×500"
        },
        {
          code: "2-3",
          date: "国产化率超 90%",
          title: "悦行 200-Pro 座舱获誉",
          body: "基于紫光展锐UIS 7870国产车规级芯片，为展锐7870平台首发量产方案，软硬件国产化率超90%；同一系统镜像适配分离屏、一体屏，覆盖四类车型平台。",
          image: "assets/photos/custom_yuexing200pro.jpg",
          photoNote: "悦行 200-Pro AI 智能座舱产品图",
          photoSize: "900×500"
        },
        {
          code: "2-4",
          date: "360°调节",
          title: "车载 AI 硬件场景落地",
          body: "与东风岚图联合打造的玲珑智慧屏随新款岚图梦想家鲲鹏版上市，OLED大屏支持360°视角调节与数十个灵动表情，联动座椅、空调、香氛与智驾，支持SOTA升级。",
          image: "assets/photos/custom_car_ai_hardware.jpg",
          photoNote: "岚图梦想家玲珑智慧屏实拍图",
          photoSize: "900×500"
        }
      ]
    },
    {
      id: "part-03",
      partNo: "Part 03",
      cnIndex: "三",
      title: "车企定点与智造交付",
      enTitle: "OEM & MANUFACTURING",
      lead: "产品被认可，便进入交付的考场。东风柳汽、北汽定点接连落袋，大通商用车座舱量产；润芯微重庆工厂投产、自有SMT产线首件下线，让研发成果穿过产线走向用户，也为生态复用提供样本。",
      accent: "blue",
      cards: [
        {
          code: "3-1",
          date: "4 个车型",
          title: "东风柳汽多车型定点",
          body: "进入东风柳汽供应商体系，获星海、菱智等4个车型智能座舱定点，覆盖国内海外SUV及MPV产品，提供从同步开发到量产落地的全流程软硬件配套。",
          image: "assets/photos/润芯微科技2026年度回顾_配图合集/三-1_东风柳汽定点/163_东风柳汽定点_01.jpg",
          photoNote: "东风柳汽定点车型与智能座舱示意",
          photoSize: "900×500"
        },
        {
          code: "3-2",
          date: "展锐 7870",
          title: "北汽集团座舱项目定点",
          body: "获北汽集团B****、N****（密）等车型智能座舱定点，提供基于紫光展锐7870平台的中控+仪表+内置T-box集成座舱控制器，支撑相关车型量产落地。",
          image: "assets/photos/润芯微科技2026年度回顾_配图合集/三-2_北汽集团定点/163_北汽集团定点_01.jpg",
          photoNote: "北汽集团智能座舱定点产品示意图",
          photoSize: "900×500"
        },
        {
          code: "3-3",
          date: "超 93% 手机",
          title: "商用车国产座舱量产",
          body: "4月2日三方签约，联合开发的国产座舱在大通多平台车型量产落地；A7870首次规模化应用于商用车，手车互联覆盖全球超93%智能手机。",
          image: "assets/photos/润芯微科技2026年度回顾_配图合集/三-3_展锐润芯微大通三方签约/163_展锐大通三方签约_02.jpg",
          photoNote: "紫光展锐、润芯微、大通汽车三方签约现场",
          photoSize: "900×500"
        },
        {
          code: "3-4",
          date: "年产 100 万套",
          title: "西南智造基地投产",
          body: "润芯微重庆工厂投产，总面积近3万平方米、总投资2亿元，规划2026—2028年年产约100万套；12月首件PCBA下线，自有SMT产线全流程贯通。",
          image: "assets/photos/custom_chongqing_factory.jpg",
          photoNote: "润芯微智能工厂产线与首件 PCBA 下线",
          photoSize: "900×500"
        }
      ]
    },
    {
      id: "part-04",
      partNo: "Part 04",
      cnIndex: "四",
      title: "openvela 开源生态",
      enTitle: "OPENVELA ECOSYSTEM",
      lead: "单车与单厂的能力，开放出来才能长成生态。Gemini-S1成为全球首款openvela官方认证开发板，产教融合与开发者大赛汇聚伙伴；生态越开放，越需要可信的质量背书。",
      accent: "cyan",
      cards: [
        {
          code: "4-1",
          date: "14 天认证",
          title: "全球首款认证开发板",
          body: "Gemini-S1仅14天完成官方认证，成为全球首款通过openvela认证的开发板，入选官方实战教材，并已上架润芯微京东、淘宝官方商城。",
          image: "assets/photos/custom_gemini_s1.jpg",
          photoNote: "Gemini-S1 openvela 认证开发板产品图",
          photoSize: "900×500"
        },
        {
          code: "4-2",
          date: "5000+款设备接入",
          title: "小米产教融合大会获誉",
          body: "4月小米产教融合大会，润芯微参与openvela战略签约并获评优秀合作企业；公司累计完成5000+款智能设备接入认证。",
          image: "assets/photos/custom_xiaomi_award.jpg",
          photoNote: "小米产教融合大会签约与颁奖现场",
          photoSize: "900×500"
        },
        {
          code: "4-3",
          date: "全栈交付",
          title: "互联网大会分享全栈交付",
          body: "7月中国互联网大会openvela论坛，润芯微分享一体化全栈交付实践；Gemini-S1与RideBrain M4亮相展台，方案覆盖AI多模态、本地Agent、智慧面板与教学实训。",
          image: "assets/photos/custom_internet_conf.jpg",
          photoNote: "中国互联网大会润芯微展台现场",
          photoSize: "900×500"
        },
        {
          code: "4-4",
          date: "助力首届大赛顺利举行",
          title: "开发者大赛与生态论坛",
          body: "助力首届openvela AI硬件开发者大赛吸引700余支队伍、1200余名开发者，润芯微以四场系列直播护航，并凭借智慧家庭作品获「创新黑马奖」与「生态潜力奖」。",
          image: "assets/photos/润芯微科技2026年度回顾_配图合集/四-4_openvela开发者大赛/163_openvela生态论坛获奖_02.jpg",
          photoNote: "openvela 开发者大赛直播与颁奖现场",
          photoSize: "900×500"
        }
      ]
    },
    {
      id: "part-05",
      partNo: "Part 05",
      cnIndex: "五",
      title: "质量体系与年度荣誉",
      enTitle: "QUALITY & HONORS",
      lead: "生态向外延伸，底气来自可被验证的标准。CNAS、CMMI 5级与ISO五项认证陆续落地，金球奖、金辑奖接踵而至；市场认可背后，是技术向人与社会延伸的更温润落点。",
      accent: "gold",
      cards: [
        {
          code: "5-1",
          date: "CNAS L26313",
          title: "CNAS 实验室认可",
          body: "检测中心获CNAS实验室认可（CNAS L26313），达ISO/IEC 17025:2017国际标准，认可结果在全球100多个国家和地区互认，为车载电子全球化交付背书。",
          image: "assets/photos/润芯微科技2026年度回顾_配图合集/五-1_CNAS实验室认可/163_CNAS实验室认可_01.jpg",
          photoFit: "contain",
          photoNote: "CNAS 实验室认可证书与检测中心",
          photoSize: "900×500"
        },
        {
          code: "5-2",
          date: "CMMI 5 级",
          title: "CMMI 5 与生成式 AI 登记",
          body: "通过CMMI 5级认证，全球仅约10%的CMMI认证企业达到5级；「知润端侧模型服务」完成江苏省生成式人工智能服务登记，有效期至2029年8月。",
          image: "assets/photos/custom_cmmi5_cert.jpg",
          photoNote: "CMMI 5 级证书与生成式 AI 登记公告",
          photoSize: "900×500"
        },
        {
          code: "5-3",
          date: "五项认证",
          title: "ISO 五项体系再认证",
          body: "通过ISO 9001、14001、45001三体系及ISO/IEC 20000-1、27001双信息体系共五项再认证，有效期延续至2028年，嵌入式软件开发过程管理持续获国际标准验证。",
          image: "assets/photos/润芯微科技2026年度回顾_配图合集/五-3_ISO五项体系再认证/163_ISO五项体系_01.jpg",
          photoFit: "contain",
          photoNote: "ISO 五项体系认证证书组合",
          photoSize: "900×500"
        },
        {
          code: "5-4",
          date: "金球奖 · 金辑奖",
          title: "年度权威荣誉榜单",
          body: "悦行200获高工金球奖·年度技术突破奖，悦行200-Pro获金辑奖最佳实践应用奖；公司获评江苏省AI终端十大新锐企业、入选2026年度ICCE产业创新实践案例，获得ICCOA卓越支撑伙伴奖等年度认可。",
          image: "assets/photos/custom_gaogong_award.jpg",
          photoNote: "2026 年度主要奖项证书与奖杯合集",
          photoSize: "900×500"
        }
      ]
    },
    {
      id: "part-06",
      partNo: "Part 06",
      cnIndex: "六",
      title: "社会责任与品牌同行",
      enTitle: "RESPONSIBILITY & BRAND",
      lead: "标准的终点，是让技术回到人。两场教育金颁奖、APEC贸易部长会议零故障保障、环秀湖双年展的端侧AI对话，让国产智能走进教育、公共与城市文化，也铺就走向2027的新程。",
      accent: "warm",
      cards: [
        {
          code: "6-1",
          date: "119 名师生",
          title: "润芯微教育金暖心颁奖",
          body: "1月、12月两场「润芯微教育金」颁奖相继举行，2025—2026学年119名师生获表彰；并在重庆永川中学设立奖教奖学专项基金，持续支持科创人才成长。",
          image: "assets/photos/润芯微科技2026年度回顾_配图合集/六-1_润芯微教育金颁奖/163_2025-2026教育金颁奖_01.jpg",
          photoNote: "润芯微教育金颁奖仪式现场合影",
          photoSize: "900×500"
        },
        {
          code: "6-2",
          date: "零故障",
          title: "护航 APEC 贸易部长会议",
          body: "5月APEC贸易部长会议在苏州举行，润芯微作为官方供应商提供全栈国产化自研移动会议系统，含全景驾驶舱、会务组织等四大模块，全程零异常、零故障运行。",
          image: "assets/photos/润芯微科技2026年度回顾_配图合集/六-2_APEC贸易部长会议技术保障/163_APEC技术保障_01.jpg",
          photoNote: "APEC 贸易部长会议技术保障现场",
          photoSize: "900×500"
        },
        {
          code: "6-3",
          date: "唯一受邀科技企业",
          title: "端侧 AI 对话“未来江南”",
          body: "12月，AI苏州年度大会分享端云一体实践与断网可运行的AI Box；首届环秀湖双年展上，润芯微作为唯一受邀科技企业展示AI座舱与端侧AI产品。",
          image: "assets/photos/润芯微科技2026年度回顾_配图合集/六-3_环秀湖双年展与AIBox/163_AI苏州AIBox_01.jpg",
          photoNote: "环秀湖双年展润芯微展区与 AI Box",
          photoSize: "900×500"
        }
      ]
    }
  ],

  outro: {
    eyebrow: "OUTLOOK · 2027",
    title: "2027，我们共赴新程",
    stanzas: [
      [
        "回望 2026，每一份成绩",
        "都离不开行业伙伴的信任、客户的支持",
        "与全体员工的坚守"
      ],
      [
        "新的一年",
        "润芯微将继续以技术为核、以生态为翼",
        "围绕国产智能基座深耕端侧智能",
        "在芯片适配、智能体操作系统与量产交付上持续精进",
        "让智能体真正进入真实世界",
        "用更优质的产品与服务，书写智联时代的新篇章"
      ],
      [
        "愿与所有合作伙伴携手并肩",
        "阔步新征程，共赢新未来"
      ]
    ],
    groupPhoto: "assets/group_2026.jpg",
    groupPhotoNote: "2026 全员大合照（顶部自动平滑融图衔接）",
    companyFullName: "润芯微智能科技股份有限公司",
    sloganFooter: "让智能成为可能 · 2026年12月"
  }
};
