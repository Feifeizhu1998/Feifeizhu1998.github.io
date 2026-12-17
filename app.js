(function () {
  const DATA = window.SITE_DATA;
  let lang = DATA.defaultLang || "en";

  const LABELS = {
    en: {
      switchBtn: "中文",
      navPubs: "Publications",
      navEdu: "Education",
      navRes: "Code & Datasets",
      secEdu: "Education",
      secInterests: "Research Interests",
      secPubs: "Publications",
      secRes: "Code & Datasets",
      secHighlights: "Academic Highlights",
      doiBtn: "DOI / IEEE Xplore",
      scholarBtn: "Google Scholar",
      codeBtn: "Code",
      dataBtn: "Dataset",
      bibBtn: "BibTeX",
      copyBtn: "Copy",
      copiedBtn: "Copied ✓"
    },
    zh: {
      switchBtn: "English",
      navPubs: "学术论文",
      navEdu: "学历与方向",
      navRes: "代码与数据集",
      secEdu: "学历背景",
      secInterests: "研究方向",
      secPubs: "学术论文",
      secRes: "开源代码与数据集",
      secHighlights: "所获成果",
      doiBtn: "DOI / IEEE 原文",
      scholarBtn: "Google Scholar 引用",
      codeBtn: "代码",
      dataBtn: "数据集",
      bibBtn: "BibTeX",
      copyBtn: "复制",
      copiedBtn: "已复制 ✓"
    }
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function highlightAuthors(authors) {
    let out = esc(authors);
    (DATA.profile.highlightAuthorNames || []).forEach((name) => {
      const target = esc(name);
      out = out.split(target).join(`<span class="me">${target}</span>`);
    });
    return out;
  }

  function render() {
    const t = LABELS[lang];
    const p = DATA.profile[lang];
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (t[k]) el.textContent = t[k];
    });
    document.getElementById("lang-btn").textContent = t.switchBtn;

    // Photo
    const photo = document.getElementById("profile-photo");
    photo.onerror = function () {
      if (photo.src.indexOf("avatar-placeholder.svg") === -1) {
        photo.src = DATA.profile.avatarFallback;
      }
    };
    photo.src = DATA.profile.avatar;

    // Profile
    document.getElementById("nav-name").textContent = p.name;
    document.getElementById("profile-name").textContent = p.name;
    document.getElementById("profile-role").textContent = p.role;
    document.getElementById("profile-affil").textContent = p.affiliation;
    document.getElementById("profile-advisor").innerHTML =
      `${esc(p.advisorPrefix)}<a href="${esc(DATA.profile.advisorUrl)}" target="_blank" rel="noopener"><strong>${esc(p.advisorName)}</strong></a>${esc(p.advisorNote)}`;
    document.getElementById("profile-bio").textContent = p.bio;

    const L = DATA.profile.links || {};
    const pills = [];
    if (p.email) {
      pills.push(`<a class="pill-link" href="mailto:${esc(p.email)}">Email</a>`);
    }
    if (L.googleScholar) {
      pills.push(`<a class="pill-link" href="${esc(L.googleScholar)}" target="_blank" rel="noopener">Google Scholar</a>`);
    }
    if (L.orcid) {
      pills.push(`<a class="pill-link" href="${esc(L.orcid)}" target="_blank" rel="noopener">ORCID</a>`);
    }
    if (L.github) {
      pills.push(`<a class="pill-link" href="${esc(L.github)}" target="_blank" rel="noopener">GitHub</a>`);
    }
    document.getElementById("profile-links").innerHTML = pills.join("");

    // Education
    document.getElementById("edu-container").innerHTML = (DATA.education || [])
      .map((e) => {
        const info = e[lang];
        return `
          <div class="edu-item">
            <div class="edu-period">${esc(e.period)}</div>
            <div class="edu-school">${esc(info.school)}</div>
            <p class="edu-degree">${esc(info.degree)}</p>
            <p class="edu-note">${esc(info.note)}</p>
          </div>
        `;
      })
      .join("");

    // Research Interests
    document.getElementById("interests-list").innerHTML = (DATA.researchInterests[lang] || [])
      .map((item) => `<li>${esc(item)}</li>`)
      .join("");

    // Publications
    const allBibs = {};
    document.getElementById("pubs-container").innerHTML = (DATA.publicationGroups || [])
      .map((group) => {
        const gTitle = lang === "zh" ? group.titleZh : group.titleEn;
        const itemsHtml = (group.items || [])
          .map((pub) => {
            allBibs[pub.id] = pub.bibtex;
            const actions = [];
            if (pub.doiUrl) {
              actions.push(`<a class="action-tag" href="${esc(pub.doiUrl)}" target="_blank" rel="noopener">${esc(t.doiBtn)}</a>`);
            }
            if (pub.scholarUrl) {
              actions.push(`<a class="action-tag" href="${esc(pub.scholarUrl)}" target="_blank" rel="noopener">${esc(t.scholarBtn)}</a>`);
            }
            if (pub.codeUrl) {
              actions.push(`<a class="action-tag" href="${esc(pub.codeUrl)}" target="_blank" rel="noopener">${esc(t.codeBtn)}</a>`);
            }
            if (pub.datasetUrl) {
              actions.push(`<a class="action-tag" href="${esc(pub.datasetUrl)}" target="_blank" rel="noopener">${esc(t.dataBtn)}</a>`);
            }
            if (pub.bibtex) {
              actions.push(`<button class="action-tag bib-btn" type="button" data-id="${esc(pub.id)}">${esc(t.bibBtn)}</button>`);
            }

            return `
              <li class="pub-item">
                <div class="pub-header-line">
                  <span class="pub-badge">${esc(pub.badge)}</span>
                  <a class="pub-title" href="${esc(pub.doiUrl || "#")}" target="_blank" rel="noopener">${esc(pub.title)}</a>
                </div>
                <p class="pub-authors">${highlightAuthors(pub.authors)}</p>
                <p class="pub-venue">${esc(pub.venue)}</p>
                <div class="pub-actions">${actions.join("")}</div>
                <div class="bib-panel" id="bib-${esc(pub.id)}" hidden>
                  <button class="bib-copy" type="button" data-copy="${esc(pub.id)}">${esc(t.copyBtn)}</button>
                  <pre><code>${esc(pub.bibtex)}</code></pre>
                </div>
              </li>
            `;
          })
          .join("");

        return `
          <div class="pub-group">
            <h3 class="pub-group-heading">${esc(gTitle)}</h3>
            <ol class="pub-ol">${itemsHtml}</ol>
          </div>
        `;
      })
      .join("");

    document.querySelectorAll(".bib-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panel = document.getElementById("bib-" + btn.getAttribute("data-id"));
        if (panel) panel.hidden = !panel.hidden;
      });
    });

    document.querySelectorAll(".bib-copy").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-copy");
        if (allBibs[id] && navigator.clipboard) {
          navigator.clipboard.writeText(allBibs[id]).then(() => {
            btn.textContent = LABELS[lang].copiedBtn;
            setTimeout(() => {
              btn.textContent = LABELS[lang].copyBtn;
            }, 1600);
          });
        }
      });
    });

    // Code & Datasets
    document.getElementById("res-container").innerHTML = (DATA.resources[lang] || [])
      .map(
        (r) => `
        <div class="res-box">
          <div class="res-type">${esc(r.type)}</div>
          <h3 class="res-name">${esc(r.name)}</h3>
          <p class="res-desc">${esc(r.desc)}</p>
          <a class="res-link" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.linkText)}</a>
        </div>
      `
      )
      .join("");

    // Highlights
    document.getElementById("highlights-list").innerHTML = (DATA.highlights[lang] || [])
      .map((h) => `<li>${esc(h)}</li>`)
      .join("");

    // Footer
    document.getElementById("footer-text").textContent = `© ${new Date().getFullYear()} Feifei Zhu · Nanjing University of Aeronautics and Astronautics`;
  }

  document.getElementById("lang-btn").addEventListener("click", () => {
    lang = lang === "en" ? "zh" : "en";
    render();
  });

  render();
})();
