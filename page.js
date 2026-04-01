(() => {
  const STORAGE_KEY = "vibe-site-lang";

  const I18N = {
    zh: {
      htmlLang: "zh-CN",
      title: "江咏宸 · 个人主页",
      hero_name: "江咏宸",
      nav_basic: "基础信息",
      nav_edu: "教育经历",
      nav_intern: "实习经历",
      nav_pubs: "发布文章 / 专利",
      nav_doppel: "数字分身",
      hero_tagline: "东京大学 · 微流控方向研究生",
      badge_1: "微流控",
      badge_2: "复合疏水表面",
      badge_3: "半导体工艺",
      sec_basic_title: "基础信息",
      basic_identity_l: "身份",
      basic_identity_v: "研究生（东京大学）",
      basic_hometown_l: "家乡",
      basic_hometown_v: "中国北京",
      basic_birth_l: "生日",
      basic_birth_v: "2002年12月3日",
      basic_now_l: "最近在忙",
      basic_now_v: "复合疏水表面相关研究 · 苹果公司实习 · 学习 vibe coding",
      basic_focus_l: "长期关注",
      basic_focus_v: "半导体工艺",
      basic_interest_l: "兴趣",
      basic_interest_v: "羽毛球 · 电子游戏 · 学习新事物",
      basic_note_l: "一个小特点",
      basic_note_v: "做事很认真",
      basic_quote_l: "一句话",
      basic_quote_v: "把科研拆成可执行的小步骤，把兴趣变成长期积累。",
      basic_contact_l: "联系方式",
      basic_contact_v:
        "TEL：+86 18513327495 或 +81 08046320204\n邮箱：jyongchen1203@g.ecc.u-tokyo.ac.jp",
      basic_visitors_l: "主页更适合谁看",
      basic_visitors_v: "朋友 · 面试官",
      sec_edu_title: "教育经历",
      edu_ustc_h: "中国科学技术大学",
      edu_ustc_tag: "本科 · 流体力学",
      cap_ustc_grad: "本科毕业留念（中国科学技术大学「人才」墙前）。",
      edu_ustc_p1_title: "荷莲叶超疏水性质探究",
      edu_ustc_p1_meta: "2021年12月 – 2022年5月 · 导师：高鹏教授",
      edu_ustc_p1_desc:
        "面向本科新生的科研实践。编写程序，在考虑重力、表面张力与接触角的前提下预测疏水表面液滴形貌；课程成绩 A+。",
      edu_ustc_p2_title: "V 型钝前缘 / 进气道相关流动控制与气动热",
      edu_ustc_p2_meta: "2023年5月 – 2024年7月 · 导师：李祝飞副教授",
      edu_ustc_p2_desc:
        "同一课题下的流动控制与气动热研究：以 Bézier 曲线构造钝前缘中心线，分析激波相互作用并提出降低壁面热流的新思路；使用 SolidWorks 对三维内转式进气道流口建模与优化，Ansys Fluent 数值模拟，壁面气动热显著降低（约 40%）。22 项参评项目中获一等奖；会议论文见本页「发布文章 / 专利」。",
      edu_ustc_p3_title: "毕业论文：界面不稳定性的涡方法研究",
      edu_ustc_p3_meta: "计划 2024年10月 – 2025年5月 · 导师：丁举春教授",
      edu_ustc_p3_desc:
        "改进涡方法以预测 Richtmyer–Meshkov 不稳定性扰动增长，计入背景流并采用更高精度格式；相较传统全场数值模拟显著降低计算量。",
      cap_ustc_rm: "发散几何下界面演化（涡方法数值结果示意）。",
      edu_twente_h: "特温特大学 · 交换生",
      edu_twente_tag: "荷兰 · 2024",
      cap_twente_team: "特温特大学 Physics of Fluids 课题组交流期间（与导师及同事合影）。",
      edu_twente_p1_title: "蒸发驱动下液滴内部流动",
      edu_twente_p1_meta: "2024年7月 – 2024年10月 · 导师：Alvaro Marín 教授 · Physics of Fluids (UT)",
      edu_twente_p1_desc:
        "在超疏水表面液滴上开展 μPIV 实验，测量内部流场并澄清以往实验中未见 Marangoni 效应的原因；成功观测热致 Marangoni 流动；实验数据供课题组后续论文使用。同时观测液滴内马兰戈尼流与热对流的竞争及对应相对湿度阈值。",
      cap_twente_piv:
        "μPIV 实验：蒸发驱动液滴内部流场（Marangoni 与热对流等结构示意）。",
      edu_utokyo_h: "东京大学",
      edu_utokyo_tag: "研究生 · Mouterde Lab",
      cap_utokyo_sem: "微柱阵列复合金属表面 SEM（圆柱阵列微结构示意）。",
      cap_utokyo_droplet: "复合 / 超疏水表面上液滴的润湿与接触角示意（与热液滴课题相关）。",
      edu_utokyo_p1_title: "复合金属表面对热液滴的疏水性",
      edu_utokyo_p1_meta: "2025年 – · Mouterde Lab",
      edu_utokyo_p1_desc:
        "使用光刻、刻蚀等微纳加工技术，制备含圆柱阵列与隔热层的复合金属表面，观察并建模分析其对热液滴的疏水行为。",
      cap_utokyo_lab: "Mouterde Lab 聚餐留念（东京）。",
      sec_intern_title: "实习经历",
      intern_apple_title: "Apple",
      intern_apple_meta: "2026 · 光学涂层方向",
      intern_apple_body:
        "与复合疏水表面、材料与工艺相关的实习经历。因保密协议，团队与项目细节不在此公开；合作或咨询请发邮件联系。",
      sec_pubs_title: "发布文章 / 专利",
      pub_1:
        "Conference paper: Jiang Y, Xie S, Li W, et al. Design of V-shaped Leading Edge Based on Bezier Curves and Nonuniform Bluntness for Reduction of Aerothermal Heating[C]//The 2nd Near Space and Aerospace Flight Aerodynamic Technology Seminar. 2024.",
      pub_2:
        "Ding J, Zhang S, Jiang Y, Zhou Z. Study on mode-coupling effects in diverging Richtmyer-Meshkov instability. Physics of Fluids, 2026 (under review).",
      chat_title: "数字分身",
      chat_sub: "向我提问：背景、在做什么、怎么联系等。回答由模型生成，事实以本页文字为准。",
      chat_pill: "江咏宸 · 数字分身",
      chat_welcome:
        "你好，我是江咏宸的数字分身～可以问我最近在忙什么、学业与实习、怎么联系等。想问什么直接说就好。",
      chip_1: "你做过哪些研究？",
      chip_2: "你希望将来在哪工作？",
      chip_3: "怎么联系你？",
      chat_placeholder: "输入问题，按 Enter 发送",
      chat_send: "发送",
      footer_note: "本站为个人主页；内容会不定期更新。",
    },
    en: {
      htmlLang: "en",
      title: "JIANG YONGCHEN · Personal Site",
      hero_name: "JIANG YONGCHEN",
      nav_basic: "Basics",
      nav_edu: "Education",
      nav_intern: "Internships",
      nav_pubs: "Publications & Patents",
      nav_doppel: "Digital Twin",
      hero_tagline: "Graduate student at UTokyo · microfluidics",
      badge_1: "Microfluidics",
      badge_2: "Hydrophobic surfaces",
      badge_3: "Semiconductor process",
      sec_basic_title: "Basics",
      basic_identity_l: "Role",
      basic_identity_v: "Graduate student (The University of Tokyo)",
      basic_hometown_l: "Hometown",
      basic_hometown_v: "Beijing, China",
      basic_birth_l: "Birthday",
      basic_birth_v: "December 3, 2002",
      basic_now_l: "Recently",
      basic_now_v:
        "Research on composite hydrophobic surfaces · Internship at Apple · Learning vibe coding",
      basic_focus_l: "Long-term focus",
      basic_focus_v: "Semiconductor process",
      basic_interest_l: "Interests",
      basic_interest_v: "Badminton · Games · Learning new things",
      basic_note_l: "One trait",
      basic_note_v: "I take work seriously.",
      basic_quote_l: "In one line",
      basic_quote_v:
        "Break research into executable steps; turn interests into long-term habits.",
      basic_contact_l: "Contact",
      basic_contact_v:
        "Tel: +86 18513327495 or +81 08046320204\nEmail: jyongchen1203@g.ecc.u-tokyo.ac.jp",
      basic_visitors_l: "Who this site is for",
      basic_visitors_v: "Friends · Interviewers",
      sec_edu_title: "Education",
      edu_ustc_h: "University of Science and Technology of China",
      edu_ustc_tag: "Undergraduate · Fluid mechanics",
      cap_ustc_grad: "Undergraduate graduation photo (USTC \"人才\" wall).",
      edu_ustc_p1_title: "Superhydrophobic properties of lotus leaves",
      edu_ustc_p1_meta: "Dec 2021 – May 2022 · Advisor: Prof. Peng Gao",
      edu_ustc_p1_desc:
        "Introductory undergraduate project. Implemented a model to predict droplet shapes on hydrophobic surfaces with gravity, surface tension, and contact angle; earned A+.",
      edu_ustc_p2_title: "V-shaped blunt leading edge / inlet-related flow control & aerothermal heating",
      edu_ustc_p2_meta: "May 2023 – Jul 2024 · Advisor: A.P. Zhufei Li",
      edu_ustc_p2_desc:
        "One integrated project on flow control and wall heating: Bézier-based blunt leading edges, shock interactions, and a new approach to reduce heat flux; SolidWorks modeling of a 3D inward-turning inlet lip and Ansys Fluent simulations with ~40% reduction in wall aerothermal heating; 1st prize among 22 projects; see Publications for the conference paper.",
      edu_ustc_p3_title: "Bachelor thesis: vortex method for interface instability",
      edu_ustc_p3_meta: "Planned Oct 2024 – May 2025 · Advisor: Prof. Juchun Ding",
      edu_ustc_p3_desc:
        "Vortex-based modeling of Richtmyer–Meshkov perturbation growth with background flow and higher-accuracy numerics; much lower cost than conventional full-field CFD.",
      cap_ustc_rm: "Interface evolution in diverging geometry (vortex-method result, illustrative).",
      edu_twente_h: "University of Twente · Exchange",
      edu_twente_tag: "The Netherlands · 2024",
      cap_twente_team: "With colleagues at Physics of Fluids (UT) during the exchange.",
      edu_twente_p1_title: "Evaporation-driven flow inside droplets",
      edu_twente_p1_meta: "Jul 2024 – Oct 2024 · Advisor: Prof. Alvaro Marín · Physics of Fluids (UT)",
      edu_twente_p1_desc:
        "μPIV on droplets over superhydrophobic surfaces; clarified missing Marangoni signatures in earlier work; observed thermal Marangoni flow; data for future group papers. Also characterized Marangoni vs. thermal convection and the relative-humidity threshold.",
      cap_twente_piv:
        "μPIV: internal flow in an evaporating droplet (Marangoni vs. thermal convection, illustrative).",
      edu_utokyo_h: "The University of Tokyo",
      edu_utokyo_tag: "Graduate · Mouterde Lab",
      cap_utokyo_sem: "SEM of pillar-array composite metallic microstructures.",
      cap_utokyo_droplet:
        "Droplet wetting / contact angle on a composite superhydrophobic surface (related to the hot-droplet project).",
      edu_utokyo_p1_title: "Hydrophobicity of composite metallic surfaces for hot droplets",
      edu_utokyo_p1_meta: "2025– · Mouterde Lab",
      edu_utokyo_p1_desc:
        "Lithography, etching, and micro/nano fabrication of surfaces with pillar arrays and thermal barriers; experiments and modeling of hydrophobic response to heated droplets.",
      cap_utokyo_lab: "Lab dinner with Mouterde Lab (Tokyo).",
      sec_intern_title: "Internships",
      intern_apple_title: "Apple",
      intern_apple_meta: "2026 · Optical coatings",
      intern_apple_body:
        "Internship related to hydrophobic surfaces, materials, and process engineering. Details are confidential; please reach out by email for collaboration or general inquiries.",
      sec_pubs_title: "Publications & Patents",
      pub_1:
        "Conference paper: Jiang Y, Xie S, Li W, et al. Design of V-shaped Leading Edge Based on Bezier Curves and Nonuniform Bluntness for Reduction of Aerothermal Heating[C]//The 2nd Near Space and Aerospace Flight Aerodynamic Technology Seminar. 2024.",
      pub_2:
        "Ding J, Zhang S, Jiang Y, Zhou Z. Study on mode-coupling effects in diverging Richtmyer-Meshkov instability. Physics of Fluids, 2026 (under review).",
      chat_title: "Digital twin",
      chat_sub:
        "Ask about background, current work, or how to reach me. Answers are AI-generated; facts follow this page.",
      chat_pill: "JIANG YONGCHEN · Digital twin",
      chat_welcome:
        "Hi—this is the digital twin of JIANG YONGCHEN. Ask what I'm up to, my studies and internship, or how to contact me.",
      chip_1: "What research have you done?",
      chip_2: "Where do you want to work in the future?",
      chip_3: "How can I reach you?",
      chat_placeholder: "Type a message, press Enter to send",
      chat_send: "Send",
      footer_note: "Personal site; content may change over time.",
    },
  };

  function getLang() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "zh") return saved;
    return "zh";
  }

  function setLang(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
  }

  function applyLang(lang) {
    const t = I18N[lang];
    if (!t) return;

    document.documentElement.lang = t.htmlLang;
    document.title = t.title;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!key || !(key in t)) return;
      const val = t[key];
      if (el.tagName === "INPUT" && el.type === "text") {
        el.placeholder = val;
      } else if (el.dataset.i18nHtml === "br") {
        el.innerHTML = String(val).replaceAll("\n", "<br />");
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("lang-btn--active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    window.__SITE_LANG__ = lang;
  }

  function showPanel(id) {
    document.querySelectorAll("[data-panel]").forEach((panel) => {
      const on = panel.id === id;
      panel.hidden = !on;
      panel.classList.toggle("panel--active", on);
    });

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      const on = btn.getAttribute("data-nav") === id;
      btn.classList.toggle("nav-tab--active", on);
      btn.setAttribute("aria-current", on ? "page" : "false");
    });
  }

  const lang = getLang();
  applyLang(lang);

  document.querySelectorAll("[data-nav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-nav");
      if (id) showPanel(id);
    });
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-lang");
      if (next === "zh" || next === "en") {
        setLang(next);
        applyLang(next);
      }
    });
  });

  const initialPanel =
    document.querySelector(".nav-tab.nav-tab--active")?.getAttribute("data-nav") || "panel-basic";
  showPanel(initialPanel);
})();
