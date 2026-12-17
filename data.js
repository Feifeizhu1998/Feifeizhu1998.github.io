/**
 * Feifei Zhu — Minimalist Academic Homepage Data (data.js)
 * 所有个人信息、论文、代码数据集与成果均集中在此文件，方便日后随时增补。
 */

window.SITE_DATA = {
  defaultLang: "en", // 默认展示国际学术界通用的英文界面，右上角可一键切中文（也可改为 "zh"）

  profile: {
    avatar: "./assets/profile.jpg",
    avatarFallback: "./assets/avatar-placeholder.svg",
    highlightAuthorNames: ["Feifei Zhu", "Zhu, Feifei"],

    zh: {
      name: "Feifei Zhu",
      role: "博士研究生（2024 – 至今）",
      affiliation: "南京航空航天大学 · 电子信息工程学院",
      advisorPrefix: "导师：",
      advisorName: "吴启晖 教授",
      advisorNote: "（IEEE Fellow，长江学者特聘教授）",
      bio: "目前于南京航空航天大学（NUAA）电子信息工程学院攻读博士学位（2024 年入学），师从吴启晖教授。研究工作聚焦于动态复杂电磁环境下的无人机射频信号识别、射频指纹识别（RFFI）与轻量化深度神经网络设计。",
      email: "" // 如需公开邮箱，在此填入如 "feifeizhu@nuaa.edu.cn" 即可自动显示
    },
    en: {
      name: "Feifei Zhu",
      role: "Ph.D. Candidate (2024 – Present)",
      affiliation: "College of Electronic and Information Engineering, Nanjing University of Aeronautics and Astronautics (NUAA)",
      advisorPrefix: "Advisor: ",
      advisorName: "Prof. Qihui Wu",
      advisorNote: " (IEEE Fellow)",
      bio: "I am currently pursuing the Ph.D. degree with the College of Electronic and Information Engineering, Nanjing University of Aeronautics and Astronautics (NUAA), Nanjing, China, under the supervision of Prof. Qihui Wu. My research interests focus on drone RF signal recognition, radio frequency fingerprint identification (RFFI) in dynamic electromagnetic environments, and lightweight deep neural networks.",
      email: ""
    },

    advisorUrl: "http://faculty.nuaa.edu.cn/_s66/wQH/main.psp",

    links: {
      googleScholar:
        "https://scholar.google.com/scholar?hl=en&q=author%3A%22Feifei+Zhu%22+%22Drone+RF%22+OR+%22Spatial+Modulation%22",
      orcid: "https://orcid.org/0000-0001-5389-3744",
      github: "https://github.com/Feifeizhu1998"
    }
  },

  // 学历背景（简洁明了）
  education: [
    {
      period: "2024 – Present",
      zh: {
        degree: "博士在读 · 电子信息工程学院",
        school: "南京航空航天大学 (NUAA)",
        note: "导师：吴启晖 教授"
      },
      en: {
        degree: "Ph.D. Candidate, College of Electronic and Information Engineering",
        school: "Nanjing University of Aeronautics and Astronautics (NUAA)",
        note: "Advisor: Prof. Qihui Wu (IEEE Fellow)"
      }
    }
  ],

  // 研究方向
  researchInterests: {
    zh: [
      "无人机射频信号检测与射频指纹识别（Drone RF Detection & RFFI）",
      "动态电磁频谱认知与轻量化神经网络（Lightweight Neural Networks for Spectrum Cognition）",
      "智能无线物理层通信与空间调制（Deep Learning for Physical-Layer & Spatial Modulation）"
    ],
    en: [
      "Drone RF Signal Detection & Radio Frequency Fingerprint Identification (RFFI)",
      "Dynamic Electromagnetic Spectrum Cognition & Lightweight Deep Neural Networks",
      "Intelligent Physical-Layer Wireless Communications & Spatial Modulation"
    ]
  },

  // 学术论文：按「博士期间工作 (IEEE Transactions)」与「硕士期间工作 (IEEE Letters)」清晰分组
  publicationGroups: [
    {
      id: "phd",
      titleZh: "博士期间工作 · IEEE Transactions",
      titleEn: "Ph.D. Research · IEEE Transactions",
      items: [
        {
          id: "tifs-2026",
          badge: "IEEE TIFS · CCF-A",
          year: "2026",
          title:
            "Lightweight Memory Network for Drone Type RF Fingerprint Identification in Dynamic Environments",
          authors: "Feifei Zhu, Fuhui Zhou, and Qihui Wu",
          venue:
            "IEEE Transactions on Information Forensics and Security, vol. 21, pp. 9157–9169, 2026.",
          doiUrl: "https://doi.org/10.1109/TIFS.2026.3734750",
          scholarUrl:
            "https://scholar.google.com/scholar?q=Lightweight+Memory+Network+for+Drone+Type+RF+Fingerprint+Identification+in+Dynamic+Environments",
          codeUrl: "",
          datasetUrl: "",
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
          badge: "IEEE TCCN · JCR Q1",
          year: "2025",
          title:
            "Lightweight Neural Network With Fixed Classifier for Enhanced Drone RF Signal Recognition",
          authors:
            "Feifei Zhu, Fuhui Zhou, Rui Ding, Qihui Wu, Kai-Kit Wong, and Chan-Byoung Chae",
          venue:
            "IEEE Transactions on Cognitive Communications and Networking, vol. 12, pp. 1905–1917, 2025.",
          doiUrl: "https://doi.org/10.1109/TCCN.2025.3598245",
          scholarUrl:
            "https://scholar.google.com/scholar?q=Lightweight+Neural+Network+With+Fixed+Classifier+for+Enhanced+Drone+RF+Signal+Recognition",
          codeUrl: "",
          datasetUrl: "",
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
      titleZh: "硕士期间工作 · IEEE Letters",
      titleEn: "M.S. Research · IEEE Letters",
      items: [
        {
          id: "wcl-2024",
          badge: "IEEE WCL",
          year: "2024",
          title:
            "Extended Variable Active Antenna Generalized Spatial Modulation",
          authors:
            "Feifei Zhu, Han Hai, Yuyang Peng, Jia Hou, and Xue-Qin Jiang",
          venue:
            "IEEE Wireless Communications Letters, vol. 13, no. 2, pp. 265–269, Feb. 2024.",
          doiUrl: "https://doi.org/10.1109/LWC.2023.3322005",
          scholarUrl:
            "https://scholar.google.com/scholar?q=Extended+Variable+Active+Antenna+Generalized+Spatial+Modulation",
          codeUrl: "",
          datasetUrl: "",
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
          badge: "IEEE CL",
          year: "2023",
          title:
            "Efficient Antenna Selection for Adaptive Enhanced Spatial Modulation: A Deep Neural Network Approach",
          authors: "Feifei Zhu, Han Hai, and Xue-Qin Jiang",
          venue:
            "IEEE Communications Letters, vol. 27, no. 5, pp. 1352–1356, May 2023.",
          doiUrl: "https://doi.org/10.1109/LCOMM.2023.3261966",
          scholarUrl:
            "https://scholar.google.com/scholar?q=Efficient+Antenna+Selection+for+Adaptive+Enhanced+Spatial+Modulation+A+Deep+Neural+Network+Approach",
          codeUrl: "",
          datasetUrl: "",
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

  // 开源代码与数据集（简洁入口，后续有新开源仓库可直接在此追加）
  resources: {
    zh: [
      {
        type: "Code",
        name: "GitHub 开源代码主页 (@Feifeizhu1998)",
        desc: "整理并持续开源无人机射频指纹识别（RFFI）、轻量化信号识别网络及通信物理层实验代码。",
        url: "https://github.com/Feifeizhu1998",
        linkText: "访问 GitHub →"
      },
      {
        type: "Dataset",
        name: "无人机射频信号与频谱基准数据集",
        desc: "研究所涉及的公开无人机射频基准数据与实验脚本说明将随项目进度在 GitHub 同步更新。",
        url: "https://github.com/Feifeizhu1998",
        linkText: "查看详情 →"
      }
    ],
    en: [
      {
        type: "Code",
        name: "Open-Source Code Repositories (@Feifeizhu1998)",
        desc: "Simulation scripts and PyTorch implementations for lightweight drone RF signal recognition and RFFI.",
        url: "https://github.com/Feifeizhu1998",
        linkText: "GitHub Profile →"
      },
      {
        type: "Dataset",
        name: "Drone RF & Electromagnetic Spectrum Datasets",
        desc: "Benchmark preprocessing pipelines and curated drone RF signal datasets released alongside our publications.",
        url: "https://github.com/Feifeizhu1998",
        linkText: "Learn More →"
      }
    ]
  },

  // 学术成果概览（简洁真实，不堆砌虚构条目；后续有新增奖项/专利可直接加一行字符串）
  highlights: {
    zh: [
      "以第一作者在 IEEE TIFS（CCF-A 类顶刊）、IEEE TCCN、IEEE WCL、IEEE CL 发表学术论文 4 篇。",
      "围绕动态环境无人机射频指纹识别与固定分类器轻量化网络开展系统性研究。"
    ],
    en: [
      "Published 4 first-author papers in premier IEEE journals including IEEE TIFS (CCF-A), IEEE TCCN, IEEE WCL, and IEEE CL.",
      "Focused on lightweight neural architectures for drone RF signal recognition and RFFI in dynamic environments."
    ]
  }
};
