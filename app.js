(function () {
  const DATA = window.SITE_DATA;
  let lang = DATA.defaultLang || "zh";

  const I18N = {
    zh: {
      switchBtn: "English",
      navEdu: "学历与方向",
      navPubs: "学术论文",
      navRes: "代码与数据集",
      navAch: "所获成果",
      secEdu: "学历背景",
      secInterests: "研究方向",
      secPubs: "学术论文",
      secRes: "开源代码与数据集",
      secAch: "所获成果",
      doi: "DOI",
      scholar: "Google Scholar",
      bib: "BibTeX",
      copy: "复制",
      copied: "已复制",
      reqToggleOpen: "[百度网盘下载申请]",
      reqToggleClose: "[收起申请栏]",
      lblName: "姓名 *",
      lblOrg: "所在单位（高校/科研院所） *",
      lblEmail: "学术/工作邮箱 *",
      phName: "请输入您的真实姓名",
      phOrg: "例如：南京航空航天大学",
      phEmail: "用于接收百度网盘链接与提取码",
      btnSubmitReq: "提交个人申请",
      dsFormHint: "（仅限非商业学术研究用途，核实后点对点发送网盘链接）",
      errIncomplete: "请完整填写您的姓名、所在单位与有效接收邮箱。",
      respSuccessPrefix: "已受理 ",
      respSuccessMid: "（",
      respSuccessSuffix:
        "）的百度网盘数据集申请请求。请点击下方任一方式完成登记发送，核实后将及时把百度网盘下载链接与提取码发送至您的邮箱：",
      sendIssueBtn: "[提交申请登记单（推荐）]",
      sendMailBtn: "[发送邮件申请]",
      copyReqBtn: "[复制申请文本]"
    },
    en: {
      switchBtn: "中文",
      navEdu: "Education",
      navPubs: "Publications",
      navRes: "Code & Datasets",
      navAch: "Achievements",
      secEdu: "Education",
      secInterests: "Research Interests",
      secPubs: "Publications",
      secRes: "Code & Datasets",
      secAch: "Research Achievements",
      doi: "DOI",
      scholar: "Google Scholar",
      bib: "BibTeX",
      copy: "Copy",
      copied: "Copied",
      reqToggleOpen: "[Request Baidu Netdisk Access]",
      reqToggleClose: "[Hide Request Form]",
      lblName: "Full Name *",
      lblOrg: "Institution / Affiliation *",
      lblEmail: "Institutional Email *",
      phName: "Your full name",
      phOrg: "e.g., University / Research Institute",
      phEmail: "Email to receive Baidu Netdisk link & code",
      btnSubmitReq: "Submit Request",
      dsFormHint: "(Non-commercial academic use only; link & extraction code sent upon verification)",
      errIncomplete: "Please fill in your full name, affiliation, and a valid email address.",
      respSuccessPrefix: "Application prepared for ",
      respSuccessMid: " (",
      respSuccessSuffix:
        "). Please confirm submission via the link below; the Baidu Netdisk link and extraction code will be sent to your email upon verification: ",
      sendIssueBtn: "[Confirm & Send Application]",
      sendMailBtn: "[Send via Email]",
      copyReqBtn: "[Copy Application Text]"
    }
  };

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatAuthors(authors) {
    let out = esc(authors);
    (DATA.profile.highlightAuthorNames || []).forEach((n) => {
      const target = esc(n);
      out = out.split(target).join(`<span class="author-self">${target}</span>`);
    });
    return out;
  }

  function render() {
    const t = I18N[lang];
    const p = DATA.profile[lang];
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });
    document.getElementById("lang-btn").textContent = t.switchBtn;

    // Photo
    const img = document.getElementById("profile-img");
    img.onerror = function () {
      if (img.src.indexOf("avatar-placeholder.svg") === -1) {
        img.src = DATA.profile.avatarFallback;
      }
    };
    img.src = DATA.profile.avatar;

    // Profile
    document.getElementById("nav-name").textContent = p.name;
    document.getElementById("profile-name").textContent = p.name;
    document.getElementById("profile-role").textContent = p.role;
    document.getElementById("profile-affil").textContent = p.affiliation;

    const L = DATA.profile.links || {};
    const linkItems = [];
    if (DATA.profile.requestEmail) {
      linkItems.push(`<a href="mailto:${esc(DATA.profile.requestEmail)}">Email</a>`);
    }
    if (L.googleScholar) {
      linkItems.push(`<a href="${esc(L.googleScholar)}" target="_blank" rel="noopener">Google Scholar</a>`);
    }
    if (L.orcid) {
      linkItems.push(`<a href="${esc(L.orcid)}" target="_blank" rel="noopener">ORCID</a>`);
    }
    if (L.github) {
      linkItems.push(`<a href="${esc(L.github)}" target="_blank" rel="noopener">GitHub</a>`);
    }
    document.getElementById("profile-links").innerHTML = linkItems.join(" &nbsp;/&nbsp; ");
    document.getElementById("profile-bio").innerHTML =
      `${esc(p.bioBeforeAdvisor)}<a href="${esc(DATA.profile.advisorUrl)}" target="_blank" rel="noopener">${esc(p.advisorName)}</a>${esc(p.bioAfterAdvisor)}`;

    // Education
    const sep = lang === "zh" ? "，" : ", ";
    document.getElementById("edu-list").innerHTML = (DATA.education || [])
      .map((e) => {
        const info = e[lang];
        const detailHtml =
          info.advisorName && e.advisorUrl
            ? `${esc(info.detail)}<a href="${esc(e.advisorUrl)}" target="_blank" rel="noopener">${esc(info.advisorName)}</a>${esc(info.detailAfter || "")}`
            : esc(info.detail);
        return `<li><span class="edu-time">${esc(e.period)}</span> <strong>${esc(info.school)}</strong>${sep}${detailHtml}</li>`;
      })
      .join("");

    // Research Interests
    document.getElementById("interests-list").innerHTML = (DATA.researchInterests[lang] || [])
      .map((x) => `<li>${esc(x)}</li>`)
      .join("");

    // Publications
    const bibMap = {};
    document.getElementById("pubs-container").innerHTML = (DATA.publicationGroups || [])
      .map((g) => {
        const gTitle = lang === "zh" ? g.titleZh : g.titleEn;
        const rows = (g.items || [])
          .map((pub) => {
            bibMap[pub.id] = pub.bibtex;
            const links = [];
            if (pub.doiUrl) {
              links.push(`[<a href="${esc(pub.doiUrl)}" target="_blank" rel="noopener">${esc(t.doi)}</a>]`);
            }
            if (pub.scholarUrl) {
              links.push(`[<a href="${esc(pub.scholarUrl)}" target="_blank" rel="noopener">${esc(t.scholar)}</a>]`);
            }
            if (pub.bibtex) {
              links.push(`[<button type="button" class="bracket-btn bib-toggle" data-id="${esc(pub.id)}">${esc(t.bib)}</button>]`);
            }
            return `
              <li class="pub-entry">
                ${formatAuthors(pub.authors)},
                "<span class="pub-title-text">${esc(pub.title)}</span>,"
                <span class="pub-venue-text">${esc(pub.venue)}</span>
                <span class="pub-brackets">${links.join(" ")}</span>
                <div class="bib-block" id="bib-${esc(pub.id)}" hidden>
                  <button type="button" class="bib-copy-btn" data-copy="${esc(pub.id)}">${esc(t.copy)}</button>
                  <pre><code>${esc(pub.bibtex)}</code></pre>
                </div>
              </li>
            `;
          })
          .join("");
        return `<h3 class="pub-subhead">${esc(gTitle)}</h3><ol class="pub-list">${rows}</ol>`;
      })
      .join("");

    document.querySelectorAll(".bib-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const box = document.getElementById("bib-" + btn.getAttribute("data-id"));
        if (box) box.hidden = !box.hidden;
      });
    });

    document.querySelectorAll(".bib-copy-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-copy");
        if (bibMap[id] && navigator.clipboard) {
          navigator.clipboard.writeText(bibMap[id]).then(() => {
            btn.textContent = I18N[lang].copied;
            setTimeout(() => {
              btn.textContent = I18N[lang].copy;
            }, 1500);
          });
        }
      });
    });

    // Code & Datasets
    const cd = DATA.codeAndDatasets[lang];
    document.getElementById("ds-title").textContent = cd.datasetTitle;
    document.getElementById("ds-desc").textContent = cd.datasetDesc;
    document.getElementById("code-title").textContent = cd.codeTitle;
    document.getElementById("code-desc").textContent = cd.codeDesc;
    document.getElementById("code-link").href = cd.codeUrl;

    const dsForm = document.getElementById("ds-request-form");
    document.getElementById("toggle-ds-form").textContent = dsForm.hidden ? t.reqToggleOpen : t.reqToggleClose;
    document.getElementById("req-name").placeholder = t.phName;
    document.getElementById("req-org").placeholder = t.phOrg;
    document.getElementById("req-email").placeholder = t.phEmail;

    // Achievements
    document.getElementById("ach-list").innerHTML = (DATA.achievements[lang] || [])
      .map((a) => `<li>${esc(a)}</li>`)
      .join("");

    document.getElementById("footer-copy").textContent = `© ${new Date().getFullYear()} Feifei Zhu · Nanjing University of Aeronautics and Astronautics`;
  }

  // Language switch
  document.getElementById("lang-btn").addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    render();
  });

  // Dataset Baidu Netdisk request form toggle & personal response handler
  const dsForm = document.getElementById("ds-request-form");
  const toggleBtn = document.getElementById("toggle-ds-form");
  const respBox = document.getElementById("ds-response-msg");

  toggleBtn.addEventListener("click", () => {
    dsForm.hidden = !dsForm.hidden;
    toggleBtn.textContent = dsForm.hidden ? I18N[lang].reqToggleOpen : I18N[lang].reqToggleClose;
  });

  dsForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const t = I18N[lang];
    const name = document.getElementById("req-name").value.trim();
    const org = document.getElementById("req-org").value.trim();
    const email = document.getElementById("req-email").value.trim();

    if (!name || !org || !email || email.indexOf("@") === -1) {
      respBox.hidden = false;
      respBox.textContent = t.errIncomplete;
      return;
    }

    const subject = `[Dataset Request / 百度网盘数据集申请] ${name} - ${org}`;
    const bodyText =
      `申请人姓名 (Name): ${name}\n` +
      `所在单位 (Affiliation): ${org}\n` +
      `接收邮箱 (Email): ${email}\n` +
      `申请内容: 申请获取无人机射频信号识别数据集百度网盘下载链接与提取码（承诺仅用于非商业学术研究）。`;

    const issueUrl =
      `${DATA.profile.requestIssueRepo}/issues/new?title=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

    const actionLinks = [];
    if (DATA.profile.requestEmail) {
      const mailUrl = `mailto:${DATA.profile.requestEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
      actionLinks.push(`<a href="${esc(mailUrl)}">${esc(t.sendMailBtn)}</a>`);
    }
    actionLinks.push(`<a href="${esc(issueUrl)}" target="_blank" rel="noopener">${esc(t.sendIssueBtn)}</a>`);
    actionLinks.push(`<button type="button" class="bracket-btn" id="copy-req-text">${esc(t.copyReqBtn)}</button>`);

    respBox.hidden = false;
    respBox.innerHTML =
      `${esc(t.respSuccessPrefix)}<strong>${esc(name)}</strong>${esc(t.respSuccessMid)}${esc(org)} · ${esc(email)}${esc(t.respSuccessSuffix)} ` +
      actionLinks.join(" &nbsp; ");

    const copyReqBtn = document.getElementById("copy-req-text");
    if (copyReqBtn && navigator.clipboard) {
      copyReqBtn.addEventListener("click", () => {
        navigator.clipboard.writeText(bodyText).then(() => {
          copyReqBtn.textContent = `[${I18N[lang].copied}]`;
        });
      });
    }
  });

  render();
})();
