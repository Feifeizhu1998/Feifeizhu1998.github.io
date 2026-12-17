/**
 * 个人学术主页数据配置文件 (Bilingual Academic Homepage Configuration)
 * ----------------------------------------------------------------------
 * 修改说明：
 * 1. 替换个人照片：只需将您的照片命名为 `profile.jpg` 放入 `assets/` 文件夹即可自动显示！
 * 2. 替换真实履历：直接修改下方 SITE_DATA 中的中英文文字与链接；填好真实信息后将 `showTemplateBanner` 改为 `false` 即可隐藏顶部模板提示条。
 */

window.SITE_DATA = {
  // 填好真实信息后，将此处改为 false 即可隐藏顶部的“示例模板提示条”
  showTemplateBanner: true,

  // 默认语言: "zh" (中文) 或 "en" (English)
  defaultLang: "zh",

  // 个人核心信息
  profile: {
    // 优先加载 ./assets/profile.jpg，未放置照片时自动回退显示矢量头像占位图
    avatar: "./assets/profile.jpg",
    avatarFallback: "./assets/avatar-placeholder.svg",
    highlightAuthorNames: ["Feifei Zhu", "Zhu, Feifei", "朱菲菲", "朱飞飞"],

    zh: {
      name: "朱菲菲 (Feifei Zhu)",
      role: "博士研究生 / 科研工作者（示例占位，请替换为真实职称/学位）",
      affiliation: "XX大学 · 信息与通信工程学院 / 电磁频谱空间认知实验室",
      location: "中国",
      tagline: "专注于复杂电磁环境下的非合作无人机检测、射频指纹识别（RFF）与低空频谱智能感知。",
      bio: "我目前在 XX大学 攻读博士学位（或从事科研工作），师从 XX 教授。我的研究聚焦于无线通信信号处理与深度学习的交叉领域，重点解决拥挤 ISM 频段同频干扰、低信噪比（Low-SNR）以及跨接收机条件下的无人机射频信号检测、开集个体识别与边缘端实时 SDR 部署问题。",
      email: "feifeizhu@example.edu.cn",
      cvUrl: "#"
    },
    en: {
      name: "Feifei Zhu",
      role: "Ph.D. Researcher (Template Placeholder — Replace with Your Title)",
      affiliation: "School of Information and Communication Engineering, XX University",
      location: "China",
      tagline: "Researching non-cooperative UAV detection, RF fingerprinting (RFF), and intelligent electromagnetic spectrum sensing.",
      bio: "I am currently a researcher at the Electromagnetic Spectrum Cognition Lab, XX University, advised by Prof. XX. My research lies at the intersection of wireless signal processing and deep learning, focusing on robust UAV radio-frequency (RF) detection, low-SNR & open-set RF fingerprinting, and real-time edge SDR deployment in congested electromagnetic environments.",
      email: "feifeizhu@example.edu.cn",
      cvUrl: "#"
    },

    // 学术社交与主页链接（留空 "" 则自动隐藏对应图标）
    links: {
      github: "https://github.com/Feifeizhu1998",
      googleScholar: "https://scholar.google.com/",
      orcid: "https://orcid.org/",
      researchGate: "https://www.researchgate.net/"
    }
  },

  // 导师与课题组信息 (Advisor & Research Group)
  advisor: {
    zh: {
      name: "XX 教授（示例占位）",
      title: "教授、博士生导师 · 国家级人才 / IEEE Senior Member",
      labName: "电磁频谱空间认知与智能信号处理实验室 (Spectrum Intelligence Lab)",
      affiliation: "XX大学 信息与通信工程学院",
      researchFocus: "认知无线电、电磁频谱监测、低空安防反无人机探测、通感一体化（ISAC）",
      homepageUrl: "https://example.edu.cn/faculty/advisor",
      labUrl: "https://example.edu.cn/lab"
    },
    en: {
      name: "Prof. XX (Placeholder)",
      title: "Full Professor, Ph.D. Supervisor · IEEE Senior Member",
      labName: "Electromagnetic Spectrum Cognition & Signal Intelligence Lab",
      affiliation: "School of Information and Communication Engineering, XX University",
      researchFocus: "Cognitive Radio, Electromagnetic Spectrum Monitoring, Counter-UAV RF Sensing, and ISAC",
      homepageUrl: "https://example.edu.cn/faculty/advisor",
      labUrl: "https://example.edu.cn/lab"
    }
  },

  // 学历背景 (Education Background)
  education: [
    {
      period: "2022.09 – Present",
      zh: {
        degree: "工学博士（在读 / 示例） · 信息与通信工程",
        school: "XX大学（双一流 / 985 高校示例）",
        department: "信息与通信工程学院",
        details: "研究课题：复杂电磁环境下基于射频指纹与时频特征的无人机检测与开集识别（导师：XX 教授）"
      },
      en: {
        degree: "Ph.D. in Information and Communication Engineering (Placeholder)",
        school: "XX University",
        department: "School of Information and Communication Engineering",
        details: "Thesis Topic: UAV Detection and Open-Set Identification via RF Fingerprinting in Complex Electromagnetic Environments (Advisor: Prof. XX)"
      }
    },
    {
      period: "2020.09 – 2022.06",
      zh: {
        degree: "工学硕士（示例） · 通信与信息系统",
        school: "XX大学",
        department: "电子与信息工程学院",
        details: "研究方向：宽带电磁频谱感知与跳频信号参数估计（专业排名前 5%）"
      },
      en: {
        degree: "M.S. in Communication and Information Systems (Placeholder)",
        school: "XX University",
        department: "School of Electronics and Information Engineering",
        details: "Focus: Wideband Spectrum Sensing and Frequency-Hopping Signal Parameter Estimation (Top 5%)"
      }
    },
    {
      period: "2016.09 – 2020.06",
      zh: {
        degree: "工学学士（示例） · 电子信息工程",
        school: "XX大学",
        department: "电子信息学院",
        details: "主修数字信号处理、通信原理、电磁场与微波技术、随机信号分析"
      },
      en: {
        degree: "B.S. in Electronic Information Engineering (Placeholder)",
        school: "XX University",
        department: "School of Electronic Information",
        details: "Core Coursework: Digital Signal Processing, Communication Principles, Electromagnetics & Microwave Engineering"
      }
    }
  ],

  // 研究方向 (Research Interests)
  researchAreas: [
    {
      icon: "spectrum",
      zh: {
        title: "无人机电磁频谱检测与时频感知",
        desc: "针对 2.4 / 5.8 GHz 拥挤 ISM 频段中的 Wi-Fi、蓝牙同频干扰及多机并发混叠信号，结合 STFT、小波变换与循环谱特征实现高鲁棒性的图传/跳频遥控链路检测。",
        tags: ["频谱感知", "时频分析 (STFT/CWT)", "跳频信号检测", "同频干扰抑制"]
      },
      en: {
        title: "UAV Electromagnetic Spectrum Detection",
        desc: "Robust detection and localization of UAV video-link and FHSS control signals under severe Wi-Fi/Bluetooth co-channel interference and multi-drone signal overlapping.",
        tags: ["Spectrum Sensing", "Time-Frequency Analysis", "FHSS Detection", "Anti-Interference"]
      }
    },
    {
      icon: "fingerprint",
      zh: {
        title: "低信噪比射频指纹与开集个体识别",
        desc: "挖掘发射机功放非线性、I/Q 不平衡等物理层硬件损伤特征，突破低信噪比（-15 dB ~ 0 dB）、跨接收机域偏移以及未知新型号/改装 FPV 无人机的开集拒识难题。",
        tags: ["射频指纹 (RFF)", "开集识别 (Open-Set)", "低信噪比去噪", "跨域泛化"]
      },
      en: {
        title: "Low-SNR RF Fingerprinting & Open-Set Recognition",
        desc: "Exploiting physical-layer hardware impairments for fine-grained individual UAV identification, addressing low-SNR degradation, cross-receiver domain shift, and unknown drone rejection.",
        tags: ["RF Fingerprinting", "Open-Set Recognition", "Low-SNR Robustness", "Domain Generalization"]
      }
    },
    {
      icon: "edge",
      zh: {
        title: "轻量化神经网络与 SDR 实时系统",
        desc: "设计面向嵌入式边缘计算平台的低复杂度时域/频域联合网络，基于 USRP 软件无线电（SDR）与 GNU Radio 构建实时低空频谱监测与验证闭环。",
        tags: ["边缘智能部署", "USRP / SDR", "模型轻量化", "多模态融合"]
      },
      en: {
        title: "Lightweight Edge AI & Real-Time SDR Systems",
        desc: "Designing compact neural architectures for raw I/Q and spectral streams, with hardware-in-the-loop validation on USRP software-defined radios and embedded edge devices.",
        tags: ["Edge Intelligence", "USRP / GNU Radio", "Compact Networks", "Multimodal Fusion"]
      }
    }
  ],

  // 代表性论文与引用链接 (Publications & Citation Links)
  // type: "journal" (期刊) | "conference" (会议)
  publications: [
    {
      id: "pub-2026-twc",
      type: "journal",
      year: 2026,
      thumbnail: "./assets/paper-spectrum.svg",
      venueBadge: "IEEE TWC (示例)",
      citationsCount: 18,
      authors: "Feifei Zhu, [Co-Author Name], and [Advisor Name]*",
      zh: {
        title: "[示例论文 1] 拥挤 ISM 频段下基于物理引导时频去噪的多无人机射频检测与识别",
        venue: "IEEE Transactions on Wireless Communications (JCR Q1 / 中科院一区 TOP 示例)",
        summary: "提出联合时频门控去噪与多尺度跳频轨迹聚合网络，在 -10 dB 低信噪比与强 Wi-Fi 干扰下将检测召回率提升 14.2%。"
      },
      en: {
        title: "[Sample Paper 1] Physics-Guided Time-Frequency Denoising for Multi-UAV RF Detection and Identification in Congested ISM Bands",
        venue: "IEEE Transactions on Wireless Communications (Sample Placeholder)",
        summary: "Proposes a joint time-frequency gated denoising and multi-scale FHSS trajectory aggregation network, improving recall by 14.2% at -10 dB SNR under strong Wi-Fi interference."
      },
      links: {
        pdf: "#",
        doi: "https://doi.org/10.1109/TWC.2026.0000000",
        scholarCite: "https://scholar.google.com/scholar?q=UAV+RF+Detection+Spectrum",
        code: "https://github.com/Feifeizhu1998",
        dataset: "#datasets"
      },
      bibtex: `@article{zhu2026physics,
  author  = {Zhu, Feifei and Coauthor, Name and Advisor, Name},
  title   = {Physics-Guided Time-Frequency Denoising for Multi-UAV RF Detection and Identification in Congested ISM Bands},
  journal = {IEEE Transactions on Wireless Communications},
  year    = {2026},
  volume  = {25},
  number  = {8},
  pages   = {1--14},
  doi     = {10.1109/TWC.2026.0000000}
}`
    },
    {
      id: "pub-2025-tim",
      type: "journal",
      year: 2025,
      thumbnail: "./assets/paper-rff.svg",
      venueBadge: "IEEE TIM (示例)",
      citationsCount: 34,
      authors: "Feifei Zhu, [Co-Author Name], and [Advisor Name]*",
      zh: {
        title: "[示例论文 2] 面向非合作无人机的跨接收机开集射频指纹个体识别方法",
        venue: "IEEE Transactions on Instrumentation and Measurement (示例占位)",
        summary: "针对接收机硬件差异导致的射频指纹分布偏移，设计信道/接收机无关特征解耦编码器与极值理论开集分类头。"
      },
      en: {
        title: "[Sample Paper 2] Cross-Receiver Open-Set Radio Frequency Fingerprinting for Non-Cooperative Individual UAV Identification",
        venue: "IEEE Transactions on Instrumentation and Measurement (Sample Placeholder)",
        summary: "Addresses receiver-induced RFF domain shift via a hardware-impairment disentangled encoder paired with an extreme-value open-set rejection head."
      },
      links: {
        pdf: "#",
        doi: "https://doi.org/10.1109/TIM.2025.0000000",
        scholarCite: "https://scholar.google.com/scholar?q=Open-Set+RF+Fingerprinting+UAV",
        code: "https://github.com/Feifeizhu1998",
        dataset: ""
      },
      bibtex: `@article{zhu2025cross,
  author  = {Zhu, Feifei and Coauthor, Name and Advisor, Name},
  title   = {Cross-Receiver Open-Set Radio Frequency Fingerprinting for Non-Cooperative Individual UAV Identification},
  journal = {IEEE Transactions on Instrumentation and Measurement},
  year    = {2025},
  volume  = {74},
  pages   = {1--12},
  doi     = {10.1109/TIM.2025.0000000}
}`
    },
    {
      id: "pub-2025-icc",
      type: "conference",
      year: 2025,
      thumbnail: "./assets/paper-spectrum.svg",
      venueBadge: "IEEE ICC (示例)",
      citationsCount: 11,
      authors: "Feifei Zhu, [Co-Author Name], and [Advisor Name]*",
      zh: {
        title: "[示例论文 3] 基于边缘软件无线电（SDR）的轻量化 FPV 无人机突发信号实时检测",
        venue: "IEEE International Conference on Communications (ICC) (通信旗舰会议示例)",
        summary: "面向嵌入式边缘端设计免高开销 FFT 的紧凑型双流 I/Q 卷积网络，在 USRP B210 平台上实现毫秒级在线推理。"
      },
      en: {
        title: "[Sample Paper 3] Lightweight Real-Time FPV Drone Burst Detection on Edge Software-Defined Radios",
        venue: "IEEE International Conference on Communications (ICC) (Sample Placeholder)",
        summary: "Designs a compact dual-stream raw I/Q network validated on a USRP B210 hardware-in-the-loop testbed with sub-5ms inference latency."
      },
      links: {
        pdf: "#",
        doi: "https://doi.org/10.1109/ICC.2025.0000000",
        scholarCite: "https://scholar.google.com/scholar?q=Lightweight+Drone+RF+Detection+SDR",
        code: "https://github.com/Feifeizhu1998",
        dataset: ""
      },
      bibtex: `@inproceedings{zhu2025lightweight,
  author    = {Zhu, Feifei and Coauthor, Name and Advisor, Name},
  title     = {Lightweight Real-Time FPV Drone Burst Detection on Edge Software-Defined Radios},
  booktitle = {Proc. IEEE International Conference on Communications (ICC)},
  year      = {2025},
  pages     = {1--6}
}`
    }
  ],

  // 开源数据集 (Open Datasets)
  datasets: [
    {
      name: "UAV-Spectrum-RFF Benchmark (示例数据集占位)",
      badge: "2.4 / 5.8 GHz · Raw I/Q & STFT",
      specs: ["12 款商用与 FPV 无人机", "采样率 40 MS/s (USRP X310/B210)", "SNR: -15 dB ~ +20 dB", "含 Wi-Fi / 蓝牙同频背景干扰"],
      specsEn: ["12 Commercial & FPV Drones", "40 MS/s via USRP X310/B210", "SNR: -15 dB to +20 dB", "Co-channel Wi-Fi/BT Interference"],
      zh: {
        desc: "面向复杂城市电磁环境采集的双频段无人机射频基带 I/Q 波形与时频谱图数据集，支持信号检测、型号识别与个体级开集射频指纹评测。",
        license: "CC BY-NC 4.0（仅供学术研究）"
      },
      en: {
        desc: "A dual-band raw baseband I/Q and time-frequency spectrogram dataset collected in urban electromagnetic environments for UAV detection, classification, and open-set RF fingerprinting.",
        license: "CC BY-NC 4.0 (Academic Research)"
      },
      links: {
        download: "https://github.com/Feifeizhu1998",
        doc: "https://github.com/Feifeizhu1998"
      }
    },
    {
      name: "Multi-UAV Overlapping Spectrum Dataset (示例数据集 2)",
      badge: "YOLO-Spectrum · Bounding Boxes",
      specs: ["15,000+ 标注时频谱图", "1~4 架无人机并发混叠", "含跳频控制链路与宽带图传框标注"],
      specsEn: ["15,000+ Annotated Spectrograms", "1–4 Concurrent Drones", "FHSS & Video-Link Bounding Boxes"],
      zh: {
        desc: "针对多无人机同时升空频谱混叠场景构建的时频目标检测数据集，提供像素级/框级跳频脉冲与图传带宽精细标注。",
        license: "MIT / CC BY 4.0"
      },
      en: {
        desc: "Annotated wideband time-frequency spectrogram dataset for multi-UAV concurrent transmission detection, providing bounding-box annotations for FHSS hops and video links.",
        license: "MIT / CC BY 4.0"
      },
      links: {
        download: "https://github.com/Feifeizhu1998",
        doc: "https://github.com/Feifeizhu1998"
      }
    }
  ],

  // 开源代码仓库 (Open-Source Code)
  codeRepos: [
    {
      name: "UAV-RF-Detection-Toolbox",
      lang: "Python · PyTorch",
      status: "Open Source (示例)",
      url: "https://github.com/Feifeizhu1998",
      zh: {
        desc: "无人机电磁频谱检测与时频预处理工具箱：内置 I/Q 读取、加噪仿真（AWGN/瑞利多径）、STFT/CWT 时频图生成及多种经典 CNN/Transformer 基线复现。"
      },
      en: {
        desc: "Unified PyTorch toolbox for UAV RF signal preprocessing (I/Q slicing, SNR synthesis, STFT/CWT spectrograms) and baseline model benchmarking."
      }
    },
    {
      name: "OpenSet-Drone-RFF",
      lang: "PyTorch · Scikit-learn",
      status: "Paper Code (示例)",
      url: "https://github.com/Feifeizhu1998",
      zh: {
        desc: "低信噪比与跨接收机场景下的无人机开集射频指纹识别官方实现，包含对比解耦训练、OpenMax/EVT 拒识评估与 IEEE 标准绘图脚本。"
      },
      en: {
        desc: "Reference PyTorch implementation for cross-receiver open-set UAV RF fingerprinting, including disentangled representation learning and IEEE-style evaluation plots."
      }
    },
    {
      name: "SDR-Realtime-Drone-Monitor",
      lang: "GNU Radio · Python · C++",
      status: "Hardware Testbed (示例)",
      url: "https://github.com/Feifeizhu1998",
      zh: {
        desc: "基于 USRP B210 与 ONNX Runtime / TensorRT 的实时无人机频谱扫描与在线识别演示系统。"
      },
      en: {
        desc: "Real-time dual-band ISM spectrum scanner and ONNX/TensorRT inference pipeline for USRP B210 software-defined radios."
      }
    }
  ],

  // 所获成果：荣誉奖项、专利软著、科研项目与学术服务 (Achievements & Honors)
  achievements: [
    {
      categoryZh: "荣誉与奖励",
      categoryEn: "Honors & Awards",
      items: [
        {
          year: "2025",
          zh: "研究生国家奖学金 / 优秀博士研究生奖学金（示例占位，请替换为真实奖项）",
          en: "National Scholarship for Graduate Students / Outstanding Researcher Award (Placeholder)"
        },
        {
          year: "2024",
          zh: "全国研究生电子设计竞赛 / 电磁频谱智能感知挑战赛 国家级一等奖（示例）",
          en: "First Prize, National Graduate Electronic Design & Spectrum Sensing Challenge (Placeholder)"
        },
        {
          year: "2022",
          zh: "优秀硕士学位论文 / 优秀毕业生（示例）",
          en: "Outstanding Master's Thesis & Outstanding Graduate Award (Placeholder)"
        }
      ]
    },
    {
      categoryZh: "发明专利与软件著作权",
      categoryEn: "Patents & Software Copyrights",
      items: [
        {
          year: "2025",
          zh: "国家发明专利：一种复杂电磁干扰下的非合作无人机开集射频指纹识别方法（示例：CN11XXXXXXXA，导师第一/学生第二）",
          en: "Invention Patent: An Open-Set RF Fingerprinting Method for Non-Cooperative UAVs Under Co-Channel Interference (Placeholder: CN11XXXXXXXA)"
        },
        {
          year: "2024",
          zh: "计算机软件著作权：低空无人机电磁频谱实时监测与分析系统 V1.0（示例）",
          en: "Software Copyright: Low-Altitude UAV Electromagnetic Spectrum Real-Time Monitoring System V1.0 (Placeholder)"
        }
      ]
    },
    {
      categoryZh: "参与项目与学术服务",
      categoryEn: "Projects & Academic Service",
      items: [
        {
          year: "2023–2026",
          zh: "参与国家自然科学基金面上/重点项目：《低空复杂电磁环境非合作目标频谱认知与智能识别》（核心骨干，示例）",
          en: "Core Member, NSFC Grant on Spectrum Cognition and Intelligent Identification of Non-Cooperative Low-Altitude Targets (Placeholder)"
        },
        {
          year: "2024–2026",
          zh: "期刊审稿人（Reviewer）：IEEE TIM, IEEE IoTJ, IEEE Wireless Communications Letters 等（示例）",
          en: "Journal/Conference Reviewer: IEEE TIM, IEEE IoTJ, IEEE WCL (Placeholder)"
        }
      ]
    }
  ]
};
