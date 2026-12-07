/* 作品集渲染：数据来自 data.js（由 ../registry.json 生成） */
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

  /* ---------- hero stats ---------- */
  const statsBox = $("#hero-stats");
  (DATA.heroStats || []).forEach((s) => {
    const row = el("div", "stat-row");
    row.append(el("span", "stat-label", s.label));
    const value = el("span", "stat-value", s.value);
    if (s.unit) {
      const small = el("small", null, s.unit);
      value.append(small);
    }
    row.append(value);
    statsBox.append(row);
  });

  /* ---------- featured cards ---------- */
  const featured = $("#featured");
  projects.filter((p) => p.featured).forEach((p) => {
    const card = el("article", "card reveal");

    const top = el("div", "card-top");
    top.append(el("span", "chip " + (p.category === "research" ? "research" : ""), categoryLabel[p.category] || p.category));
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

    if (p.links && p.links.length) {
      const links = el("div", "card-links");
      p.links.forEach((l) => {
        const a = el("a", null, l.label + " ↗");
        a.href = l.url;
        a.target = "_blank";
        a.rel = "noopener";
        links.append(a);
      });
      card.append(links);
    }

    featured.append(card);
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

  /* ---------- engineering rows ---------- */
  const eng = $("#engineering-list");
  projects
    .filter((p) => !p.featured && p.category !== "research")
    .forEach((p) => {
      const row = el("div", "row reveal");
      row.append(el("div", "row-venue", p.period || ""));

      const main = el("div", "row-main");
      main.append(el("h3", null, p.name));
      main.append(el("p", null, p.one_liner));
      row.append(main);

      row.append(el("div", "row-result", p.role || ""));
      eng.append(row);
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

  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const sections = navLinks
    .map((a) => document.getElementById(a.dataset.nav))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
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
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    document.querySelectorAll(".reveal").forEach((node) => revealObserver.observe(node));
  } else {
    document.querySelectorAll(".reveal").forEach((node) => node.classList.add("visible"));
  }
})();
