/**
 * Feifei Zhu — Academic Homepage Data Configuration (data.js)
 */

window.SITE_DATA = {
  // 默认显示语言："zh"（中文）或 "en"（英文），页面右上角可随时一键切换
  defaultLang: "zh",

  profile: {
    avatar: "./assets/profile.jpg",
    avatarFallback: "./assets/avatar-placeholder.svg",
    highlightAuthorNames: ["Feifei Zhu", "Zhu, Feifei"],
    advisorUrl: "https://cog.nuaa.edu.cn/2017/0224/c988a25158/page.htm",

    // 接收数据集百度网盘申请的联系邮箱（如填入您的南航邮箱 "xxx@nuaa.edu.cn"，申请人点击发送邮件将直达该邮箱；留空则自动通过本仓库 GitHub Issue 接收申请通知）
    requestEmail: "",
    requestIssueRepo: "https://github.com/Feifeizhu1998/Feifeizhu1998.github.io",

    zh: {
      name: "Feifei Zhu",
      role: "博士研究生（2024 – 至今） · 信息与通信工程",
      affiliation: "南京航空航天大学（NUAA） · 电子信息工程学院",
      advisorName: "吴启晖教授",
      bioBeforeAdvisor:
        "目前于南京航空航天大学（NUAA）电子信息工程学院信息与通信工程专业攻读博士学位（2024 年入学），师从",
      bioAfterAdvisor:
        "（IEEE Fellow）。研究工作围绕动态复杂电磁环境下的无人机射频信号识别、射频指纹识别（RFFI）与轻量化深度神经网络设计展开体系化探索，研究脉络涵盖从封闭集识别到开放集未知目标识别，并进一步向电磁频谱语义认知演进；当前重点研究基于频谱词元（Spectral Token）压缩理论的无人机识别方法与理论。"
    },
    en: {
      name: "Feifei Zhu",
      role: "Ph.D. Candidate in Information and Communication Engineering (2024 – Present)",
      affiliation: "College of Electronic and Information Engineering, Nanjing University of Aeronautics and Astronautics (NUAA)",
      advisorName: "Prof. Qihui Wu",
      bioBeforeAdvisor:
        "I am currently pursuing the Ph.D. degree in Information and Communication Engineering with the College of Electronic and Information Engineering, Nanjing University of Aeronautics and Astronautics (NUAA), Nanjing, China, under the supervision of ",
      bioAfterAdvisor:
        " (IEEE Fellow). My work conducts a systematic investigation into drone RF signal recognition, radio frequency fingerprint identification (RFFI), and lightweight neural network design in dynamic electromagnetic environments—evolving from closed-set recognition to open-set identification and electromagnetic semantic cognition. Currently, I focus on spectral-token compression theory and methods for drone recognition."
    },

    links: {
      googleScholar:
        "https://scholar.google.com/scholar?hl=en&q=author%3A%22Feifei+Zhu%22+%22Drone+RF%22+OR+%22Spatial+Modulation%22",
      orcid: "https://orcid.org/0000-0001-5389-3744",
      github: "https://github.com/Feifeizhu1998"
    }
  },

  // 学历背景
  education: [
    {
      period: "2026 – 2027",
      advisorUrl: "https://cde.nus.edu.sg/ece/staff/zhang-rui/",
      zh: {
        school: "新加坡国立大学（NUS）",
        detail: "国家公派联合培养博士生（CSC Visiting Ph.D. Student，外方导师：",
        advisorName: "张瑞教授 / Prof. Rui Zhang",
        detailAfter: "，IEEE Fellow）"
      },
      en: {
        school: "National University of Singapore (NUS)",
        detail: "CSC Visiting Ph.D. Student (Host Advisor: ",
        advisorName: "Prof. Rui Zhang",
        detailAfter: ", IEEE Fellow)"
      }
    },
    {
      period: "2024 – Present",
      zh: {
        school: "南京航空航天大学（NUAA）",
        detail: "电子信息工程学院 · 信息与通信工程专业 · 博士在读"
      },
      en: {
        school: "Nanjing University of Aeronautics and Astronautics (NUAA)",
        detail: "Ph.D. Candidate in Information and Communication Engineering, College of Electronic and Information Engineering"
      }
    }
  ],

  // 研究方向
  researchInterests: {
    zh: [
      "无人机射频信号与指纹识别体系（封闭集识别 → 开放集识别 → 频谱语义认知）",
      "基于 Spectral Token 压缩理论的无人机识别方法与理论",
      "动态复杂电磁环境下的轻量化深度神经网络设计",
      "智能无线物理层通信与空间调制技术"
    ],
    en: [
      "Systematic Drone RF & Fingerprint Identification (Closed-Set → Open-Set → Semantic Cognition)",
      "Spectral-Token Compression Theory and Methods for Drone Recognition",
      "Lightweight Deep Neural Networks in Dynamic Electromagnetic Environments",
      "Intelligent Physical-Layer Wireless Communications and Spatial Modulation"
    ]
  },

  // 学术论文（博士期间 Trans / 硕士期间 Letters）
  publicationGroups: [
    {
      id: "phd",
      titleZh: "博士期间工作（IEEE Transactions）",
      titleEn: "Ph.D. Research (IEEE Transactions)",
      items: [
        {
          id: "tifs-2026",
          venueShort: "IEEE TIFS",
          title:
            "Lightweight Memory Network for Drone Type RF Fingerprint Identification in Dynamic Environments",
          authors: "Feifei Zhu, Fuhui Zhou, and Qihui Wu",
          venue:
            "IEEE Transactions on Information Forensics and Security, vol. 21, pp. 9157–9169, 2026.",
          doiUrl: "https://doi.org/10.1109/TIFS.2026.3734750",
          scholarUrl:
            "https://scholar.google.com/scholar?q=Lightweight+Memory+Network+for+Drone+Type+RF+Fingerprint+Identification+in+Dynamic+Environments",
          bibtex: `@article{zhu2026lightweight,
  author  = {Zhu, Feifei and Zhou, Fuhui and Wu, Qihui},
  title   = {Lightweight Memory Network for Drone Type {RF} Fingerprint Identification in Dynamic Environments},
  journal = {IEEE Transactions on Information Forensics and Security},
  volume  = {21},
  pages   = {9157--9169},
  year    = {2026},
  doi     = {10.1109/TIFS.2026.3734750}
}`
        },
        {
          id: "tccn-2025",
          venueShort: "IEEE TCCN",
          title:
            "Lightweight Neural Network With Fixed Classifier for Enhanced Drone RF Signal Recognition",
          authors:
            "Feifei Zhu, Fuhui Zhou, Rui Ding, Qihui Wu, Kai-Kit Wong, and Chan-Byoung Chae",
          venue:
            "IEEE Transactions on Cognitive Communications and Networking, vol. 12, pp. 1905–1917, 2025.",
          doiUrl: "https://doi.org/10.1109/TCCN.2025.3598245",
          scholarUrl:
            "https://scholar.google.com/scholar?q=Lightweight+Neural+Network+With+Fixed+Classifier+for+Enhanced+Drone+RF+Signal+Recognition",
          bibtex: `@article{zhu2025lightweight,
  author  = {Zhu, Feifei and Zhou, Fuhui and Ding, Rui and Wu, Qihui and Wong, Kai-Kit and Chae, Chan-Byoung},
  title   = {Lightweight Neural Network With Fixed Classifier for Enhanced Drone {RF} Signal Recognition},
  journal = {IEEE Transactions on Cognitive Communications and Networking},
  volume  = {12},
  pages   = {1905--1917},
  year    = {2025},
  doi     = {10.1109/TCCN.2025.3598245}
}`
        }
      ]
    },
    {
      id: "ms",
      titleZh: "硕士期间工作（IEEE Letters）",
      titleEn: "M.S. Research (IEEE Letters)",
      items: [
        {
          id: "wcl-2024",
          venueShort: "IEEE WCL",
          title:
            "Extended Variable Active Antenna Generalized Spatial Modulation",
          authors:
            "Feifei Zhu, Han Hai, Yuyang Peng, Jia Hou, and Xue-Qin Jiang",
          venue:
            "IEEE Wireless Communications Letters, vol. 13, no. 2, pp. 265–269, Feb. 2024.",
          doiUrl: "https://doi.org/10.1109/LWC.2023.3322005",
          scholarUrl:
            "https://scholar.google.com/scholar?q=Extended+Variable+Active+Antenna+Generalized+Spatial+Modulation",
          bibtex: `@article{zhu2024extended,
  author  = {Zhu, Feifei and Hai, Han and Peng, Yuyang and Hou, Jia and Jiang, Xue-Qin},
  title   = {Extended Variable Active Antenna Generalized Spatial Modulation},
  journal = {IEEE Wireless Communications Letters},
  volume  = {13},
  number  = {2},
  pages   = {265--269},
  month   = feb,
  year    = {2024},
  doi     = {10.1109/LWC.2023.3322005}
}`
        },
        {
          id: "cl-2023",
          venueShort: "IEEE CL",
          title:
            "Efficient Antenna Selection for Adaptive Enhanced Spatial Modulation: A Deep Neural Network Approach",
          authors: "Feifei Zhu, Han Hai, and Xue-Qin Jiang",
          venue:
            "IEEE Communications Letters, vol. 27, no. 5, pp. 1352–1356, May 2023.",
          doiUrl: "https://doi.org/10.1109/LCOMM.2023.3261966",
          scholarUrl:
            "https://scholar.google.com/scholar?q=Efficient+Antenna+Selection+for+Adaptive+Enhanced+Spatial+Modulation+A+Deep+Neural+Network+Approach",
          bibtex: `@article{zhu2023efficient,
  author  = {Zhu, Feifei and Hai, Han and Jiang, Xue-Qin},
  title   = {Efficient Antenna Selection for Adaptive Enhanced Spatial Modulation: A Deep Neural Network Approach},
  journal = {IEEE Communications Letters},
  volume  = {27},
  number  = {5},
  pages   = {1352--1356},
  month   = may,
  year    = {2023},
  doi     = {10.1109/LCOMM.2023.3261966}
}`
        }
      ]
    }
  ],

  // 代码与数据集（纯学术文本列表排版，含百度网盘个人实名申请响应机制）
  codeAndDatasets: {
    zh: {
      datasetTitle: "无人机射频识别数据集（百度网盘学术共享）",
      datasetDesc:
        "面向动态电磁环境下无人机封闭集与开放集射频识别构建的数据集，通过百度网盘提供下载（仅限非商业学术研究用途）。如需获取下载链接与提取码，请提交个人姓名、所在单位及学术/工作邮箱进行申请，核实后将通过邮件点对点回复。",
      codeTitle: "开源实验代码",
      codeDesc:
        "围绕无人机射频指纹识别（RFFI）、固定分类器轻量化网络及通信物理层信号处理的实验代码托管于 GitHub：",
      codeUrl: "https://github.com/Feifeizhu1998"
    },
    en: {
      datasetTitle: "Drone RF Identification Datasets (Baidu Netdisk Academic Access)",
      datasetDesc:
        "Datasets curated for closed-set and open-set drone RF identification in dynamic environments are hosted on Baidu Netdisk for non-commercial academic research. To request the download link and extraction code, please submit your full name, institution/affiliation, and institutional email; access credentials will be sent upon verification.",
      codeTitle: "Open-Source Code",
      codeDesc:
        "Source code and simulation scripts for lightweight drone RF signal recognition, RFFI, and physical-layer wireless communications are maintained on GitHub:",
      codeUrl: "https://github.com/Feifeizhu1998"
    }
  },

  // 所获成果（包含动态环境RFFI、固定分类器轻量化网络、开放集识别与Spectral Token压缩识别等体系化成果）
  achievements: {
    zh: [
      "围绕动态环境无人机射频指纹识别（RFFI）与固定分类器轻量化网络开展系统性研究，拓展形成从封闭集识别、开放集（Open-Set）未知无人机识别到频谱语义认知与 Spectral Token 压缩识别的体系化方法。",
      "以第一作者在信息安全与无线通信领域权威期刊 IEEE TIFS（CCF-A）、IEEE TCCN（JCR Q1）、IEEE WCL、IEEE CL 发表学术论文 4 篇。"
    ],
    en: [
      "Conducted systematic research on dynamic-environment drone RF fingerprint identification (RFFI) and lightweight neural networks with fixed classifiers, advancing a unified framework from closed-set recognition to open-set drone identification, semantic cognition, and spectral-token compressed recognition.",
      "Published 4 first-author journal papers in IEEE TIFS (CCF-A), IEEE TCCN (JCR Q1), IEEE WCL, and IEEE CL."
    ]
  }
};
