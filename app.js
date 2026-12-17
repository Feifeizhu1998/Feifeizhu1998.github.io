(function () {
  const DATA = window.SITE_DATA;
  let currentLang = DATA.defaultLang || "zh";
  let currentPubFilter = "all";

  const I18N = {
    zh: {
      banner:
        "提示：当前页面包含 [示例占位] 数据。把个人照片存为 assets/profile.jpg、并在 data.js 中修改真实履历后，将 showTemplateBanner 设为 false 即可隐藏此提示。",
      navAbout: "简介",
      navEdu: "学历与导师",
      navResearch: "研究方向",
      navPubs: "论文与引用",
      navResources: "数据集与代码",
      navAwards: "所获成果",
      langBtn: "English",
      advisorLabel: "导师：",
      advisorHome: "导师主页",
      labHome: "课题组主页",
      researchFocusLabel: "研究领域：",
      secEducation: "学历背景",
      secAdvisor: "导师与课题组",
      secResearch: "研究方向",
      secResearchSub: "聚焦非合作无人机电磁频谱感知、射频指纹识别与边缘智能部署",
      secPubs: "代表性论文与引用链接",
      pubScholarPrefix: "完整论文列表与实时引用统计请访问 ",
      filterAll: "全部",
      filterJournal: "期刊论文",
      filterConf: "会议论文",
      citedBy: "被引 ",
      btnPdf: "PDF 全文",
      btnDoi: "DOI / 原文链接",
      btnScholar: "Google Scholar 引用",
      btnCode: "开源代码",
      btnDataset: "配套数据集",
      btnBibtex: "BibTeX 引用",
      copyBib: "复制 BibTeX",
      copiedBib: "已复制 ✓",
      secDatasets: "开源数据集",
      secDatasetsSub: "面向低空复杂电磁环境的无人机基带 I/Q 与时频谱图基准数据集",
      datasetDownload: "获取数据集",
      datasetDoc: "数据说明文档",
      licenseLabel: "开源协议：",
      secCode: "开源代码",
      secCodeSub: "论文复现代码、信号预处理工具箱与软件无线电（SDR）实时监测原型",
      viewRepo: "访问 GitHub 仓库 →",
      secAwards: "所获成果",
      secAwardsSub: "荣誉奖励、发明专利/软著、参与科研项目与学术审稿服务",
      cvLabel: "个人简历 (CV)",
      emailLabel: "邮箱联系"
    },
    en: {
      banner:
        "Template Notice: Entries marked [Placeholder] are sample demonstrations. Place your photo at assets/profile.jpg, update data.js, and set showTemplateBanner: false to hide this banner.",
      navAbout: "About",
      navEdu: "Education & Advisor",
      navResearch: "Research",
      navPubs: "Publications",
      navResources: "Datasets & Code",
      navAwards: "Achievements",
      langBtn: "中文",
      advisorLabel: "Advisor: ",
      advisorHome: "Advisor Homepage",
      labHome: "Lab Website",
      researchFocusLabel: "Research Focus: ",
      secEducation: "Education Background",
      secAdvisor: "Advisor & Research Group",
      secResearch: "Research Interests",
      secResearchSub: "Non-cooperative UAV spectrum sensing, RF fingerprinting, and edge SDR intelligence",
      secPubs: "Selected Publications & Citations",
      pubScholarPrefix: "For full publication list and live citation metrics, visit ",
      filterAll: "All",
      filterJournal: "Journal",
      filterConf: "Conference",
      citedBy: "Citations: ",
      btnPdf: "PDF",
      btnDoi: "DOI / Publisher",
      btnScholar: "Google Scholar Cite",
      btnCode: "Code",
      btnDataset: "Dataset",
      btnBibtex: "BibTeX",
      copyBib: "Copy BibTeX",
      copiedBib: "Copied ✓",
      secDatasets: "Open Datasets",
      secDatasetsSub: "Baseband I/Q and time-frequency spectrogram benchmarks for UAV RF detection & RFF",
      datasetDownload: "Download Dataset",
      datasetDoc: "Documentation",
      licenseLabel: "License: ",
      secCode: "Open-Source Code",
      secCodeSub: "Reproducible PyTorch toolboxes, paper implementations, and real-time USRP SDR pipelines",
      viewRepo: "View on GitHub →",
      secAwards: "Honors & Achievements",
      secAwardsSub: "Awards, patents, research grants, and academic reviewer service",
      cvLabel: "Curriculum Vitae",
      emailLabel: "Email"
    }
  };

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatAuthors(authorsStr) {
    let html = escapeHtml(authorsStr);
    (DATA.profile.highlightAuthorNames || []).forEach((myName) => {
      const escaped = escapeHtml(myName);
      html = html.split(escaped).join(`<span class="author-me">${escaped}</span>`);
    });
    return html;
  }

  function renderProfile(t) {
    const p = DATA.profile[currentLang];
    const adv = DATA.advisor[currentLang];

    const avatarEl = document.getElementById("profile-avatar");
    avatarEl.onerror = function () {
      if (avatarEl.src.indexOf("avatar-placeholder.svg") === -1) {
        avatarEl.src = DATA.profile.avatarFallback;
      }
    };
    avatarEl.src = DATA.profile.avatar;

    document.getElementById("nav-brand").textContent = p.name;
    document.getElementById("profile-name").textContent = p.name;
    document.getElementById("profile-role").textContent = p.role;
    document.getElementById("profile-affiliation").textContent = p.affiliation;

    document.getElementById("profile-advisor-quick").innerHTML =
      `${escapeHtml(t.advisorLabel)}<a href="#education">${escapeHtml(adv.name)}</a> · ${escapeHtml(adv.labName)}`;

    document.getElementById("profile-tagline").textContent = p.tagline;
    document.getElementById("profile-bio").textContent = p.bio;

    const links = DATA.profile.links || {};
    const chips = [];
    if (p.email) {
      chips.push(`<a class="social-chip" href="mailto:${escapeHtml(p.email)}">✉️ ${escapeHtml(p.email)}</a>`);
    }
    if (links.googleScholar) {
      chips.push(`<a class="social-chip" href="${escapeHtml(links.googleScholar)}" target="_blank" rel="noopener">🎓 Google Scholar</a>`);
    }
    if (links.github) {
      chips.push(`<a class="social-chip" href="${escapeHtml(links.github)}" target="_blank" rel="noopener">💻 GitHub</a>`);
    }
    if (links.orcid) {
      chips.push(`<a class="social-chip" href="${escapeHtml(links.orcid)}" target="_blank" rel="noopener">🆔 ORCID</a>`);
    }
    if (links.researchGate) {
      chips.push(`<a class="social-chip" href="${escapeHtml(links.researchGate)}" target="_blank" rel="noopener">🔬 ResearchGate</a>`);
    }
    if (p.cvUrl) {
      chips.push(`<a class="social-chip" href="${escapeHtml(p.cvUrl)}" target="_blank" rel="noopener">📄 ${escapeHtml(t.cvLabel)}</a>`);
    }
    document.getElementById("social-links").innerHTML = chips.join("");
  }

  function renderEducationAndAdvisor(t) {
    const eduContainer = document.getElementById("education-list");
    eduContainer.innerHTML = (DATA.education || [])
      .map((item) => {
        const info = item[currentLang];
        return `
          <article class="timeline-item">
            <span class="timeline-period">${escapeHtml(item.period)}</span>
            <h3 class="timeline-degree">${escapeHtml(info.degree)}</h3>
            <p class="timeline-school">${escapeHtml(info.school)} · ${escapeHtml(info.department)}</p>
            <p class="timeline-details">${escapeHtml(info.details)}</p>
          </article>
        `;
      })
      .join("");

    const adv = DATA.advisor[currentLang];
    document.getElementById("advisor-card").innerHTML = `
      <div>
        <h3 class="advisor-name">${escapeHtml(adv.name)}</h3>
        <p class="advisor-title">${escapeHtml(adv.title)}</p>
      </div>
      <div class="advisor-lab">
        <strong>${escapeHtml(adv.labName)}</strong>
        <span>${escapeHtml(adv.affiliation)}</span>
      </div>
      <p class="advisor-focus"><strong>${escapeHtml(t.researchFocusLabel)}</strong>${escapeHtml(adv.researchFocus)}</p>
      <div class="advisor-actions">
        ${adv.homepageUrl ? `<a class="link-btn" href="${escapeHtml(adv.homepageUrl)}" target="_blank" rel="noopener">🔗 ${escapeHtml(t.advisorHome)}</a>` : ""}
        ${adv.labUrl ? `<a class="link-btn" href="${escapeHtml(adv.labUrl)}" target="_blank" rel="noopener">🏛️ ${escapeHtml(t.labHome)}</a>` : ""}
      </div>
    `;
  }

  function renderResearch() {
    const grid = document.getElementById("research-grid");
    grid.innerHTML = (DATA.researchAreas || [])
      .map((area) => {
        const info = area[currentLang];
        const tagsHtml = (info.tags || [])
          .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
          .join("");
        return `
          <article class="info-card">
            <div>
              <h3 class="card-title">${escapeHtml(info.title)}</h3>
              <p class="card-desc">${escapeHtml(info.desc)}</p>
            </div>
            <div class="tag-list">${tagsHtml}</div>
          </article>
        `;
      })
      .join("");
  }

  function renderPublications(t) {
    const scholarUrl = (DATA.profile.links && DATA.profile.links.googleScholar) || "https://scholar.google.com/";
    document.getElementById("pub-scholar-note").innerHTML =
      `${escapeHtml(t.pubScholarPrefix)}<a href="${escapeHtml(scholarUrl)}" target="_blank" rel="noopener">Google Scholar ↗</a>`;

    const list = (DATA.publications || []).filter(
      (pub) => currentPubFilter === "all" || pub.type === currentPubFilter
    );

    const container = document.getElementById("publications-list");
    container.innerHTML = list
      .map((pub) => {
        const info = pub[currentLang];
        const L = pub.links || {};
        const btns = [];
        if (L.pdf) {
          btns.push(`<a class="link-btn" href="${escapeHtml(L.pdf)}" target="_blank" rel="noopener">📄 ${escapeHtml(t.btnPdf)}</a>`);
        }
        if (L.doi) {
          btns.push(`<a class="link-btn" href="${escapeHtml(L.doi)}" target="_blank" rel="noopener">🔗 ${escapeHtml(t.btnDoi)}</a>`);
        }
        if (L.scholarCite) {
          btns.push(`<a class="link-btn" href="${escapeHtml(L.scholarCite)}" target="_blank" rel="noopener">🎓 ${escapeHtml(t.btnScholar)}</a>`);
        }
        if (L.code) {
          btns.push(`<a class="link-btn" href="${escapeHtml(L.code)}" target="_blank" rel="noopener">💻 ${escapeHtml(t.btnCode)}</a>`);
        }
        if (L.dataset) {
          btns.push(`<a class="link-btn" href="${escapeHtml(L.dataset)}">📊 ${escapeHtml(t.btnDataset)}</a>`);
        }
        if (pub.bibtex) {
          btns.push(`<button class="link-btn bib-toggle-btn" type="button" data-bib-id="${escapeHtml(pub.id)}">❝ ${escapeHtml(t.btnBibtex)}</button>`);
        }

        const citeHtml = L.scholarCite
          ? `<a class="cite-badge" href="${escapeHtml(L.scholarCite)}" target="_blank" rel="noopener">${escapeHtml(t.citedBy)}${escapeHtml(pub.citationsCount)}</a>`
          : "";

        return `
          <article class="pub-card">
            <img class="pub-thumb" src="${escapeHtml(pub.thumbnail)}" alt="Paper schematic" loading="lazy" />
            <div>
              <div class="pub-meta-top">
                <span class="venue-badge">${escapeHtml(pub.venueBadge)}</span>
                <span class="year-badge">${escapeHtml(pub.year)}</span>
                ${citeHtml}
              </div>
              <h3 class="pub-title">${escapeHtml(info.title)}</h3>
              <p class="pub-authors">${formatAuthors(pub.authors)}</p>
              <p class="pub-venue">${escapeHtml(info.venue)}</p>
              <p class="pub-summary">${escapeHtml(info.summary)}</p>
              <div class="pub-links">${btns.join("")}</div>
              <div class="bibtex-box" id="bib-${escapeHtml(pub.id)}" hidden>
                <button class="copy-bib-btn" type="button" data-copy-id="${escapeHtml(pub.id)}">${escapeHtml(t.copyBib)}</button>
                <pre><code>${escapeHtml(pub.bibtex)}</code></pre>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Bind BibTeX toggle & copy buttons
    container.querySelectorAll(".bib-toggle-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = document.getElementById("bib-" + btn.getAttribute("data-bib-id"));
        if (box) box.hidden = !box.hidden;
      });
    });

    container.querySelectorAll(".copy-bib-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pubId = btn.getAttribute("data-copy-id");
        const target = (DATA.publications || []).find((x) => x.id === pubId);
        if (target && target.bibtex && navigator.clipboard) {
          navigator.clipboard.writeText(target.bibtex).then(() => {
            btn.textContent = I18N[currentLang].copiedBib;
            setTimeout(() => {
              btn.textContent = I18N[currentLang].copyBib;
            }, 1800);
          });
        }
      });
    });
  }

  function renderDatasetsAndCode(t) {
    document.getElementById("datasets-grid").innerHTML = (DATA.datasets || [])
      .map((ds) => {
        const info = ds[currentLang];
        const specs = currentLang === "zh" ? ds.specs : ds.specsEn;
        const specsHtml = (specs || []).map((s) => `<span class="tag">${escapeHtml(s)}</span>`).join("");
        return `
          <article class="info-card">
            <div>
              <div class="pub-meta-top">
                <span class="venue-badge">${escapeHtml(ds.badge)}</span>
              </div>
              <h3 class="card-title">${escapeHtml(ds.name)}</h3>
              <p class="card-desc">${escapeHtml(info.desc)}</p>
              <div class="tag-list" style="margin-bottom: 0.85rem;">${specsHtml}</div>
            </div>
            <div>
              <p style="margin: 0 0 0.65rem; font-size: 0.8rem; color: var(--text-muted);">
                ${escapeHtml(t.licenseLabel)}${escapeHtml(info.license)}
              </p>
              <div class="pub-links">
                ${ds.links && ds.links.download ? `<a class="link-btn" href="${escapeHtml(ds.links.download)}" target="_blank" rel="noopener">📦 ${escapeHtml(t.datasetDownload)}</a>` : ""}
                ${ds.links && ds.links.doc ? `<a class="link-btn" href="${escapeHtml(ds.links.doc)}" target="_blank" rel="noopener">📘 ${escapeHtml(t.datasetDoc)}</a>` : ""}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    document.getElementById("code-grid").innerHTML = (DATA.codeRepos || [])
      .map((repo) => {
        const info = repo[currentLang];
        return `
          <article class="info-card">
            <div>
              <div class="pub-meta-top">
                <span class="venue-badge">${escapeHtml(repo.lang)}</span>
                <span class="year-badge">${escapeHtml(repo.status)}</span>
              </div>
              <h3 class="card-title">💻 ${escapeHtml(repo.name)}</h3>
              <p class="card-desc">${escapeHtml(info.desc)}</p>
            </div>
            <div>
              <a class="link-btn" href="${escapeHtml(repo.url)}" target="_blank" rel="noopener">${escapeHtml(t.viewRepo)}</a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderAchievements() {
    document.getElementById("achievements-grid").innerHTML = (DATA.achievements || [])
      .map((group) => {
        const title = currentLang === "zh" ? group.categoryZh : group.categoryEn;
        const itemsHtml = (group.items || [])
          .map(
            (it) => `
            <li class="award-item">
              <span class="award-year">${escapeHtml(it.year)}</span>
              <span>${escapeHtml(it[currentLang])}</span>
            </li>
          `
          )
          .join("");
        return `
          <article class="info-card" style="justify-content: flex-start;">
            <h3 class="card-title">${escapeHtml(title)}</h3>
            <ul class="award-list">${itemsHtml}</ul>
          </article>
        `;
      })
      .join("");
  }

  function renderAll() {
    const t = I18N[currentLang];
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";

    // Banner
    const bannerEl = document.getElementById("template-banner");
    if (DATA.showTemplateBanner && !bannerEl.dataset.dismissed) {
      bannerEl.hidden = false;
      document.getElementById("banner-text").textContent = t.banner;
    } else {
      bannerEl.hidden = true;
    }

    // Static data-i18n labels
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });

    document.getElementById("lang-toggle").textContent = t.langBtn;

    renderProfile(t);
    renderEducationAndAdvisor(t);
    renderResearch();
    renderPublications(t);
    renderDatasetsAndCode(t);
    renderAchievements();

    const year = new Date().getFullYear();
    document.getElementById("footer-copy").textContent = `© ${year} ${DATA.profile[currentLang].name}. All rights reserved.`;
  }

  // Events
  document.getElementById("lang-toggle").addEventListener("click", () => {
    currentLang = currentLang === "zh" ? "en" : "zh";
    renderAll();
  });

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const html = document.documentElement;
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    document.getElementById("theme-icon").textContent = next === "dark" ? "🌙" : "☀️";
  });

  document.getElementById("banner-close").addEventListener("click", () => {
    const bannerEl = document.getElementById("template-banner");
    bannerEl.dataset.dismissed = "1";
    bannerEl.hidden = true;
  });

  document.querySelectorAll("#pub-filters .filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#pub-filters .filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentPubFilter = btn.getAttribute("data-filter");
      renderPublications(I18N[currentLang]);
    });
  });

  renderAll();
})();
