/* 作品集渲染：数据来自 data.js（由 ../registry.json 脱敏生成） */
(function () {
  const DATA = window.PORTFOLIO_DATA || {};
  const projects = DATA.projects || [];

  const $ = (sel, root) => (root || document).querySelector(sel);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  const categoryLabel = { engineering: "工程", research: "科研", ops: "运维" };
  const scopeMeta = {
    personal: { label: "个人主导", cls: "scope-personal" },
    "co-founder": { label: "联合创立", cls: "scope-cofounder" },
    team: { label: "团队核心", cls: "scope-team" },
  };
  const pillarFilters = [
    { key: "all", label: "全部项目" },
    { key: "core-venture", label: "核心创业 · 奇点序列" },
    { key: "research", label: "个人科研" },
    { key: "personal-flagship", label: "个人主导工程" },
    { key: "ecosystem", label: "生态与技术储备" },
  ];

  const perspectives = {
    all: {
      label: "全景模式",
      hint: "展示全部 6 大代表作与 15 项全量矩阵",
      order: ["ominiflow", "singseq-quant", "guanxiang-vocal", "cvpr2027", "hbdc-dance-assistant", "grad-exam-ra"],
    },
    recruiter: {
      label: "面试官视角",
      hint: "前置 CVPR 2027、个人主导全栈与 OminiFlow 网关工程",
      order: ["cvpr2027", "ominiflow", "hbdc-dance-assistant", "grad-exam-ra", "singseq-quant", "guanxiang-vocal"],
    },
    investor: {
      label: "投资人 / 合作方视角",
      hint: "前置三大商业与科研支柱及苏州双实体矩阵",
      order: ["ominiflow", "singseq-quant", "guanxiang-vocal", "hbdc-dance-assistant", "cvpr2027", "grad-exam-ra"],
    },
  };
  let activePerspective = "all";

  /* ---------- detail drawer & lightbox ---------- */
  const drawer = $("#project-drawer");
  const drawerMeta = $("#drawer-meta");
  const drawerTitle = $("#drawer-title");
  const drawerOneLiner = $("#drawer-one-liner");
  const drawerRoleNote = $("#drawer-role-note");
  const drawerMetrics = $("#drawer-metrics");
  const drawerBody = $("#drawer-body");
  const drawerCloseBtn = $("#drawer-close");
  const drawerCopyBtn = $("#drawer-copy-btn");
  const drawerCopyStatus = $("#drawer-copy-status");
  const drawerDiagramWrap = $("#drawer-diagram-wrap");
  const drawerDiagramBtn = $("#drawer-diagram-btn");
  const drawerDiagramImg = $("#drawer-diagram-img");

  const lightbox = $("#diagram-lightbox");
  const lightboxImg = $("#lightbox-img");
  const lightboxCloseBtn = $("#lightbox-close");

  let lastTrigger = null;
  let currentProject = null;

  function addDrawerSection(titleText, items, isList) {
    if (!items || !items.length) return;
    const sec = el("div", "drawer-section");
    sec.append(el("h4", null, titleText));
    if (isList) {
      const ul = el("ul");
      items.forEach((item) => ul.append(el("li", null, item)));
      sec.append(ul);
    } else {
      sec.append(el("p", null, items));
    }
    drawerBody.append(sec);
  }

  function formatProjectMarkdown(p) {
    const lines = [
      `### ${p.name}｜${p.role || ""}（${p.period || ""}）`,
      `- 定位：${p.one_liner || ""}`,
    ];
    if (p.detail && p.detail.role_note) {
      lines.push(`- 归属说明：${p.detail.role_note}`);
    }
    (p.highlights || []).forEach((h) => lines.push(`- ${h}`));
    if (p.stack && p.stack.length) {
      lines.push(`- 技术栈：${p.stack.join(" · ")}`);
    }
    return lines.join("\n");
  }

  function openDrawer(p, triggerEl) {
    currentProject = p;
    lastTrigger = triggerEl || document.activeElement;
    drawerCopyStatus.textContent = "";

    drawerMeta.replaceChildren();
    const scope = scopeMeta[p.team_scope];
    if (scope) drawerMeta.append(el("span", "chip " + scope.cls, scope.label));
    drawerMeta.append(
      el("span", "chip " + (p.category === "research" ? "research" : p.category === "ops" ? "ops" : ""), categoryLabel[p.category] || p.category)
    );
    if (p.period) drawerMeta.append(el("span", "card-period", p.period));

    drawerTitle.textContent = p.name || "";
    drawerOneLiner.textContent = p.one_liner || "";

    const roleNote = (p.detail && p.detail.role_note) || p.role || "";
    drawerRoleNote.textContent = "归属与角色：" + roleNote;

    if (p.diagram) {
      drawerDiagramImg.src = p.diagram;
      drawerDiagramImg.alt = p.name + " 架构图";
      drawerDiagramWrap.hidden = false;
    } else {
      drawerDiagramImg.removeAttribute("src");
      drawerDiagramWrap.hidden = true;
    }

    drawerMetrics.replaceChildren();
    if (p.metrics && p.metrics.length) {
      drawerMetrics.hidden = false;
      p.metrics.forEach((m) => {
        const box = el("div", "metric");
        box.append(el("span", "metric-value", m.value));
        box.append(el("span", "metric-label", m.label));
        drawerMetrics.append(box);
      });
    } else {
      drawerMetrics.hidden = true;
    }

    drawerBody.replaceChildren();
    const detail = p.detail || {};
    if (detail.summary) addDrawerSection("项目概览", detail.summary, false);
    addDrawerSection("系统架构与实现", detail.architecture || p.highlights, true);
    addDrawerSection("核心难点与工程边界", detail.challenges, true);
    addDrawerSection("验证与交付成果", detail.outcomes, true);

    if (p.stack && p.stack.length) {
      const stackSec = el("div", "drawer-section");
      stackSec.append(el("h4", null, "技术栈"));
      const chips = el("div", "chips");
      p.stack.forEach((s) => chips.append(el("span", null, s)));
      stackSec.append(chips);
      drawerBody.append(stackSec);
    }

    if (p.links && p.links.length) {
      const linkSec = el("div", "drawer-section");
      linkSec.append(el("h4", null, "公开验证入口"));
      const links = el("div", "drawer-links");
      p.links.forEach((l) => {
        const a = el("a", null, l.label + " ↗");
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        links.append(a);
      });
      linkSec.append(links);
      drawerBody.append(linkSec);
    }

    drawer.hidden = false;
    document.body.classList.add("drawer-open");
    drawerCloseBtn.focus();
  }

  function closeDrawer() {
    if (drawer.hidden) return;
    drawer.hidden = true;
    document.body.classList.remove("drawer-open");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  function openLightbox() {
    if (!currentProject || !currentProject.diagram) return;
    lightboxImg.src = currentProject.diagram;
    lightboxImg.alt = currentProject.name + " 架构大图";
    lightbox.hidden = false;
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    if (drawerDiagramBtn && !drawer.hidden) drawerDiagramBtn.focus();
  }

  const drawerPanel = $(".drawer-panel", drawer);
  let backdropPointerDown = false;

  drawerPanel.addEventListener("click", (e) => {
    e.stopPropagation();
  });
  drawerCloseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeDrawer();
  });
  drawer.addEventListener("pointerdown", (e) => {
    backdropPointerDown = e.target === drawer;
  });
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer && backdropPointerDown) closeDrawer();
    backdropPointerDown = false;
  });
  drawerDiagramBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    openLightbox();
  });
  lightboxCloseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeLightbox();
  });
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  drawerCopyBtn.addEventListener("click", async () => {
    if (!currentProject) return;
    const text = formatProjectMarkdown(currentProject);
    try {
      await navigator.clipboard.writeText(text);
      drawerCopyStatus.textContent = "已复制到剪贴板";
    } catch (_err) {
      drawerCopyStatus.textContent = "当前环境不支持自动复制";
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!lightbox.hidden) {
      closeLightbox();
    } else if (!drawer.hidden) {
      closeDrawer();
    }
  });

  /* ---------- hero stats ---------- */
  const statsBox = $("#hero-stats");
  (DATA.heroStats || []).forEach((s) => {
    const row = el("div", "stat-row");
    row.append(el("span", "stat-label", s.label));
    const value = el("span", "stat-value", s.value);
    if (s.unit) value.append(el("small", null, s.unit));
    row.append(value);
    statsBox.append(row);
  });

  /* ---------- perspective switcher & featured cards ---------- */
  const featured = $("#featured");
  const perspectivePills = $("#perspective-pills");
  const perspectiveHint = $("#perspective-hint");

  function renderFeatured() {
    featured.replaceChildren();
    const order = perspectives[activePerspective].order;
    const list = projects
      .filter((p) => p.featured)
      .sort((a, b) => {
        const ia = order.indexOf(a.id);
        const ib = order.indexOf(b.id);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
      });

    list.forEach((p) => {
      const card = el("article", "card");

      const top = el("div", "card-top");
      const badges = el("div", "card-badges");
      badges.append(
        el("span", "chip " + (p.category === "research" ? "research" : p.category === "ops" ? "ops" : ""), categoryLabel[p.category] || p.category)
      );
      const scope = scopeMeta[p.team_scope];
      if (scope) badges.append(el("span", "chip " + scope.cls, scope.label));
      if (p.diagram) badges.append(el("span", "chip has-diagram", "含架构图"));
      top.append(badges);
      top.append(el("span", "card-period", p.period || ""));
      card.append(top);

      card.append(el("h3", null, p.name));
      card.append(el("p", null, p.one_liner));

      if (p.metrics && p.metrics.length) {
        const metrics = el("div", "metrics");
        p.metrics.slice(0, 4).forEach((m) => {
          const box = el("div", "metric");
          box.append(el("span", "metric-value", m.value));
          box.append(el("span", "metric-label", m.label));
          metrics.append(box);
        });
        card.append(metrics);
      }

      if (p.highlights && p.highlights.length) {
        const ul = el("ul");
        p.highlights.slice(0, 3).forEach((h) => ul.append(el("li", null, h)));
        card.append(ul);
      }

      if (p.tags && p.tags.length) {
        const tags = el("div", "tags");
        p.tags.slice(0, 5).forEach((t) => tags.append(el("span", "tag", t)));
        card.append(tags);
      }

      const footer = el("div", "card-footer");
      if (p.links && p.links.length) {
        const links = el("div", "card-links");
        p.links.slice(0, 2).forEach((l) => {
          const a = el("a", null, l.label + " ↗");
          a.href = l.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          links.append(a);
        });
        footer.append(links);
      }
      const detailBtn = el("button", "card-action-btn", p.diagram ? "架构图与深度详情 →" : "查看深度详情 →");
      detailBtn.type = "button";
      detailBtn.addEventListener("click", () => openDrawer(p, detailBtn));
      footer.append(detailBtn);
      card.append(footer);

      featured.append(card);
    });
  }

  Object.keys(perspectives).forEach((key) => {
    const cfg = perspectives[key];
    const btn = el("button", "perspective-pill" + (key === activePerspective ? " active" : ""), cfg.label);
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", key === activePerspective ? "true" : "false");
    btn.addEventListener("click", () => {
      activePerspective = key;
      perspectiveHint.textContent = cfg.hint;
      perspectivePills.querySelectorAll(".perspective-pill").forEach((b, i) => {
        const isAct = Object.keys(perspectives)[i] === activePerspective;
        b.classList.toggle("active", isAct);
        b.setAttribute("aria-selected", isAct ? "true" : "false");
      });
      renderFeatured();
    });
    perspectivePills.append(btn);
  });
  perspectiveHint.textContent = perspectives[activePerspective].hint;
  renderFeatured();

  /* ---------- catalog filter + rows ---------- */
  const filterBar = $("#catalog-filters");
  const catalogList = $("#catalog-list");
  let activeFilter = "all";

  function matchesFilter(p, key) {
    if (key === "all") return true;
    if (key === "ecosystem") return p.pillar === "ecosystem" || p.pillar === "engineering";
    return p.pillar === key;
  }

  function renderCatalog() {
    catalogList.replaceChildren();
    projects
      .filter((p) => matchesFilter(p, activeFilter))
      .forEach((p) => {
        const row = el("div", "row is-clickable");
        row.tabIndex = 0;
        row.setAttribute("role", "button");
        row.setAttribute("aria-label", "查看项目详情：" + p.name);

        row.append(el("div", "row-venue", p.period || ""));

        const main = el("div", "row-main");
        const title = el("h3");
        title.append(document.createTextNode(p.name));
        const scope = scopeMeta[p.team_scope];
        if (scope) title.append(el("span", "chip " + scope.cls, scope.label));
        if (p.diagram) title.append(el("span", "chip has-diagram", "含架构图"));
        main.append(title);
        main.append(el("p", null, p.one_liner));

        if (p.stack && p.stack.length) {
          const chips = el("div", "row-meta-chips");
          p.stack.slice(0, 5).forEach((s) => chips.append(el("span", "tag", s)));
          main.append(chips);
        }
        row.append(main);

        const right = el("div", "row-result");
        right.append(document.createTextNode(p.role || ""));
        right.append(el("span", "row-more", "点击展开详情 →"));
        row.append(right);

        row.addEventListener("click", () => openDrawer(p, row));
        row.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openDrawer(p, row);
          }
        });
        catalogList.append(row);
      });
  }

  pillarFilters.forEach((f) => {
    const count = projects.filter((p) => matchesFilter(p, f.key)).length;
    const btn = el("button", "filter-tab" + (f.key === activeFilter ? " active" : ""), f.label + " (" + count + ")");
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", f.key === activeFilter ? "true" : "false");
    btn.addEventListener("click", () => {
      activeFilter = f.key;
      filterBar.querySelectorAll(".filter-tab").forEach((b, idx) => {
        const active = pillarFilters[idx].key === activeFilter;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderCatalog();
    });
    filterBar.append(btn);
  });
  renderCatalog();

  /* ---------- ventures & milestones ---------- */
  const ventureGrid = $("#venture-grid");
  (DATA.ventures || []).forEach((v) => {
    const card = el("article", "venture-card");
    const top = el("div", "venture-top");
    top.append(el("span", "chip " + (v.tag === "法定实体" ? "scope-personal" : v.tag === "品牌矩阵" ? "scope-cofounder" : "scope-team"), v.tag || "实体"));
    top.append(el("span", "card-period", v.founded || ""));
    card.append(top);
    card.append(el("h3", null, v.name));
    card.append(el("div", "venture-meta", v.role + (v.capital ? " · " + v.capital : "")));
    card.append(el("p", null, v.focus));
    card.append(el("div", "venture-loc", v.location || ""));
    ventureGrid.append(card);
  });

  const milestoneStrip = $("#milestone-strip");
  (DATA.timeline || []).forEach((m) => {
    const node = el("div", "milestone-node");
    node.append(el("div", "milestone-year", m.year));
    node.append(el("div", "milestone-title", m.title));
    node.append(el("div", "milestone-desc", m.desc));
    milestoneStrip.append(node);
  });

  /* ---------- publications ---------- */
  const pubs = $("#publications");
  (DATA.publications || []).forEach((pub) => {
    const row = el("div", "row reveal");
    row.append(el("div", "row-venue", pub.venue));

    const main = el("div", "row-main");
    main.append(el("h3", null, pub.title));
    if (pub.note) main.append(el("p", null, pub.note));
    row.append(main);

    row.append(el("div", "row-result", pub.result));
    pubs.append(row);
  });

  /* ---------- experience ---------- */
  const timeline = $("#timeline");
  (DATA.experience || []).forEach((job) => {
    const wrap = el("div", "job reveal");

    const period = el("div", "job-period");
    period.append(el("strong", null, job.period));
    period.append(document.createTextNode(job.location || ""));
    wrap.append(period);

    const body = el("div");
    body.append(el("h3", null, job.company));
    body.append(el("div", "job-role", job.role));
    const ul = el("ul");
    (job.bullets || []).forEach((b) => ul.append(el("li", null, b)));
    body.append(ul);
    wrap.append(body);

    timeline.append(wrap);
  });

  /* ---------- skills ---------- */
  const skills = $("#skills-list");
  (DATA.skills || []).forEach((group) => {
    const box = el("div", "skill-group");
    box.append(el("h4", null, group.group));
    const chips = el("div", "chips");
    (group.items || []).forEach((item) => chips.append(el("span", null, item)));
    box.append(chips);
    skills.append(box);
  });

  /* ---------- honors ---------- */
  const honors = $("#honors-list");
  (DATA.honors || []).forEach((h) => honors.append(el("li", null, h)));

  /* ---------- header + nav ---------- */
  const header = $(".site-header");
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  const revealNodes = Array.from(document.querySelectorAll(".reveal"));

  function revealVisibleOrPassed() {
    const thresholdY = window.innerHeight * 0.98;
    revealNodes.forEach((node) => {
      if (node.classList.contains("visible")) return;
      const rect = node.getBoundingClientRect();
      if (rect.top <= thresholdY) {
        node.classList.add("visible");
      }
    });
  }

  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 8);
    if (window.scrollY < 140) {
      navLinks.forEach((a) => a.classList.remove("active"));
    }
    revealVisibleOrPassed();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const sections = navLinks
    .map((a) => document.getElementById(a.dataset.nav))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 140) return;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === entry.target.id));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => navObserver.observe(s));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -5% 0px", threshold: 0.01 }
    );
    revealNodes.forEach((node) => revealObserver.observe(node));
  } else {
    revealNodes.forEach((node) => node.classList.add("visible"));
  }
})();
