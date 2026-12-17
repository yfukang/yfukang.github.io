/* 作品集渲染：数据与内联架构图来自 data.js（面向 HR 与技术面试官） */
(function () {
  const DATA = window.PORTFOLIO_DATA || {};
  const DIAGRAMS = window.PORTFOLIO_DIAGRAMS || {};
  const projects = DATA.projects || [];

  const $ = (sel, root) => (root || document).querySelector(sel);

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function renderInlineSvg(slotEl, diagramKey) {
    slotEl.replaceChildren();
    const raw = DIAGRAMS[diagramKey];
    if (!raw) return false;
    const doc = new DOMParser().parseFromString(raw, "image/svg+xml");
    const svg = doc.documentElement;
    if (!svg || svg.nodeName.toLowerCase() !== "svg") return false;
    slotEl.append(document.importNode(svg, true));
    return true;
  }

  const categoryLabel = { engineering: "工程与系统", research: "算法与科研", ops: "云原生平台" };
  const catalogFilters = [
    { key: "all", label: "全部延伸工程" },
    { key: "ai", label: "AI / 算法 / 算子" },
    { key: "infra", label: "全栈 / 后端 / 云原生" },
    { key: "oss", label: "开源工具与基准" },
  ];

  /* ---------- detail drawer & inline SVG lightbox ---------- */
  const drawer = $("#project-drawer");
  const drawerPanel = $(".drawer-panel", drawer);
  const drawerMeta = $("#drawer-meta");
  const drawerTitle = $("#drawer-title");
  const drawerOneLiner = $("#drawer-one-liner");
  const drawerMetrics = $("#drawer-metrics");
  const drawerBody = $("#drawer-body");
  const drawerCloseBtn = $("#drawer-close");
  const drawerDiagramWrap = $("#drawer-diagram-wrap");
  const drawerDiagramBtn = $("#drawer-diagram-btn");
  const drawerDiagramSlot = $("#drawer-diagram-slot");

  const lightbox = $("#diagram-lightbox");
  const lightboxSlot = $("#lightbox-slot");
  const lightboxCloseBtn = $("#lightbox-close");

  let lastTrigger = null;
  let currentProject = null;
  let backdropPointerDown = false;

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

  function openDrawer(p, triggerEl) {
    currentProject = p;
    lastTrigger = triggerEl || document.activeElement;

    drawerMeta.replaceChildren();
    drawerMeta.append(
      el(
        "span",
        "chip " + (p.category === "research" ? "research" : p.category === "ops" ? "ops" : ""),
        p.domain_label || categoryLabel[p.category] || p.category
      )
    );
    if (p.period) drawerMeta.append(el("span", "card-period", p.period));

    drawerTitle.textContent = p.name || "";
    drawerOneLiner.textContent = p.one_liner || "";

    if (p.diagram && renderInlineSvg(drawerDiagramSlot, p.diagram)) {
      drawerDiagramWrap.hidden = false;
    } else {
      drawerDiagramSlot.replaceChildren();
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
    if (detail.summary) addDrawerSection("核心亮点与方法论", detail.summary, false);
    addDrawerSection("技术难点与破局方案", detail.challenges, true);
    addDrawerSection("系统架构与核心能力", detail.architecture || p.highlights, true);
    addDrawerSection("可验证成果与专利沉淀", detail.outcomes, true);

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
      linkSec.append(el("h4", null, "在线体验与开源地址"));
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
    if (!renderInlineSvg(lightboxSlot, currentProject.diagram)) return;
    lightbox.hidden = false;
    lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (lightbox.hidden) return;
    lightbox.hidden = true;
    if (drawerDiagramBtn && !drawer.hidden) drawerDiagramBtn.focus();
  }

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

  /* ---------- featured cards ---------- */
  const featured = $("#featured");
  projects
    .filter((p) => p.featured)
    .forEach((p) => {
      const card = el("article", "card reveal");

      const top = el("div", "card-top");
      const badges = el("div", "card-badges");
      badges.append(
        el(
          "span",
          "chip " + (p.category === "research" ? "research" : p.category === "ops" ? "ops" : ""),
          p.domain_label || categoryLabel[p.category] || p.category
        )
      );
      if (p.diagram && DIAGRAMS[p.diagram]) {
        badges.append(el("span", "chip has-diagram", "含架构图"));
      }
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

      if (p.stack && p.stack.length) {
        const tags = el("div", "tags");
        p.stack.slice(0, 5).forEach((s) => tags.append(el("span", "tag", s)));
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
      const detailBtn = el(
        "button",
        "card-action-btn",
        p.diagram && DIAGRAMS[p.diagram] ? "架构图与难点详情 →" : "技术难点与成果 →"
      );
      detailBtn.type = "button";
      detailBtn.addEventListener("click", () => openDrawer(p, detailBtn));
      footer.append(detailBtn);
      card.append(footer);

      featured.append(card);
    });

  /* ---------- secondary catalog (non-featured) ---------- */
  const secondaryProjects = projects.filter((p) => !p.featured);
  const filterBar = $("#catalog-filters");
  const catalogList = $("#catalog-list");
  let activeFilter = "all";

  function matchesCatalog(p, key) {
    if (key === "all") return true;
    const text = [p.name, p.domain_label, ...(p.tags || []), ...(p.stack || [])].join(" ").toLowerCase();
    if (key === "ai") {
      return p.category === "research" || /hip|triton|rocm|sglang|langgraph|aigc|vlm/.test(text);
    }
    if (key === "oss") {
      return (p.links && p.links.some((l) => l.url.includes("github.com"))) || /开源/.test(text);
    }
    if (key === "infra") {
      return p.category === "ops" || /spring|next\.js|k3s|argo|grpc|docker|后端/.test(text);
    }
    return true;
  }

  function renderCatalog() {
    catalogList.replaceChildren();
    secondaryProjects
      .filter((p) => matchesCatalog(p, activeFilter))
      .forEach((p) => {
        const row = el("div", "row is-clickable");
        row.tabIndex = 0;
        row.setAttribute("role", "button");
        row.setAttribute("aria-label", "查看项目详情：" + p.name);

        row.append(el("div", "row-venue", p.period || ""));

        const main = el("div", "row-main");
        const title = el("h3");
        title.append(document.createTextNode(p.name));
        if (p.domain_label) title.append(el("span", "chip " + (p.category === "research" ? "research" : p.category === "ops" ? "ops" : ""), p.domain_label));
        main.append(title);
        main.append(el("p", null, p.one_liner));

        if (p.stack && p.stack.length) {
          const chips = el("div", "row-meta-chips");
          p.stack.slice(0, 5).forEach((s) => chips.append(el("span", "tag", s)));
          main.append(chips);
        }
        row.append(main);

        const right = el("div", "row-result");
        const highlightMetric = p.metrics && p.metrics.length ? p.metrics[0].value + " · " + p.metrics[0].label : "";
        right.append(document.createTextNode(highlightMetric));
        right.append(el("span", "row-more", "查看难点与成果 →"));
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

  catalogFilters.forEach((f) => {
    const count = secondaryProjects.filter((p) => matchesCatalog(p, f.key)).length;
    const btn = el("button", "filter-tab" + (f.key === activeFilter ? " active" : ""), f.label + " (" + count + ")");
    btn.type = "button";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", f.key === activeFilter ? "true" : "false");
    btn.addEventListener("click", () => {
      activeFilter = f.key;
      filterBar.querySelectorAll(".filter-tab").forEach((b, idx) => {
        const active = catalogFilters[idx].key === activeFilter;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderCatalog();
    });
    filterBar.append(btn);
  });
  renderCatalog();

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

  /* ---------- header + nav + scroll reveal ---------- */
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
