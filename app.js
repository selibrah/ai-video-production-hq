/* Interactive behavior for AI Video Production HQ Control Room */
(function () {
  "use strict";

  const DATA = window.STUDIO_DATA;
  if (!DATA) return;

  const state = {
    heroIdx: 0,
    castLang: "ALL",
    selectedCastId: "sofia",
    engineSort: "rank",
    gateIdx: 0,
    reelLang: "ALL",
    bpLayer: 0
  };

  /* Helper: safe element builder */
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  /* Helper: ArrowUp/Down/Left/Right keyboard navigation for listbox & tablist */
  function attachArrowNav(container, itemSelector) {
    if (!container) return;
    container.addEventListener("keydown", (e) => {
      const keys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"];
      if (!keys.includes(e.key)) return;
      const items = Array.from(container.querySelectorAll(itemSelector));
      if (!items.length) return;
      const currentIdx = items.indexOf(document.activeElement);
      if (currentIdx === -1) return;

      e.preventDefault();
      let nextIdx = currentIdx;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        nextIdx = (currentIdx + 1) % items.length;
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        nextIdx = (currentIdx - 1 + items.length) % items.length;
      } else if (e.key === "Home") {
        nextIdx = 0;
      } else if (e.key === "End") {
        nextIdx = items.length - 1;
      }
      const target = items[nextIdx];
      target.focus();
      target.click();
    });
  }

  /* 1. Hero Interactive 7-Stage Schematic */
  function initHeroSchematic() {
    const container = document.getElementById("hero-schematic");
    if (!container) return;

    function renderDetail(idx) {
      const item = DATA.pipeline[idx];
      document.getElementById("hs-stage").textContent = item.stage;
      document.getElementById("hs-metric").textContent = item.metric;
      document.getElementById("hs-title").textContent = item.title;
      document.getElementById("hs-body").textContent = item.body;
      const link = document.getElementById("hs-link");
      link.textContent = item.linkLabel;
      link.setAttribute("href", item.href);

      container.querySelectorAll(".sch-node").forEach((btn, i) => {
        btn.classList.toggle("active", i === idx);
        btn.setAttribute("aria-pressed", String(i === idx));
      });
    }

    DATA.pipeline.forEach((step, idx) => {
      const btn = el("button", "sch-node" + (idx === 0 ? " active" : ""));
      btn.type = "button";
      btn.setAttribute("role", "listitem");
      btn.setAttribute("aria-pressed", String(idx === 0));
      btn.appendChild(el("span", "sch-num", "0" + (idx + 1)));
      btn.appendChild(el("span", "sch-short", step.short));
      btn.addEventListener("click", () => {
        state.heroIdx = idx;
        renderDetail(idx);
      });
      container.appendChild(btn);
    });

    renderDetail(0);
  }

  /* 2. Cast & Persistent Worlds */
  function initCast() {
    const filterWrap = document.getElementById("cast-filter");
    const roster = document.getElementById("cast-roster");
    const thumbs = document.getElementById("roster-thumbs");
    if (!roster || !thumbs) return;

    function getFiltered() {
      return state.castLang === "ALL"
        ? DATA.cast
        : DATA.cast.filter((c) => c.lang === state.castLang);
    }

    function updateMonitor(persona) {
      document.getElementById("am-lang").textContent = persona.lang;
      document.getElementById("am-lang").className = "lang-chip " + persona.lang.toLowerCase();
      document.getElementById("am-name").textContent = persona.name;
      document.getElementById("am-meta").textContent = persona.role;
      document.getElementById("am-views").textContent = persona.views;
      document.getElementById("am-world-val").textContent = persona.worldSummary;

      const pair = document.getElementById("am-pair");
      const pFrame = document.getElementById("am-portrait-frame");
      const pImg = document.getElementById("am-portrait-img");
      pImg.src = persona.portrait;
      pImg.alt = persona.name + " character anchor portrait";
      document.getElementById("am-anchor-file").textContent = persona.portraitFile;

      const isPortrait = persona.portraitRatio === "portrait";
      pair.classList.toggle("portrait-mode", isPortrait);
      pFrame.classList.toggle("portrait-ratio", isPortrait);

      const envFrame = document.getElementById("am-env-frame");
      const envNote = document.getElementById("am-env-note");

      if (persona.env) {
        envFrame.hidden = false;
        envNote.hidden = true;
        const envImg = document.getElementById("am-env-img");
        envImg.src = persona.env;
        envImg.alt = persona.name + " persistent environment plate: " + persona.envLabel;
        document.getElementById("am-env-label").textContent = persona.envLabel;
      } else {
        envFrame.hidden = true;
        envNote.hidden = false;
        document.getElementById("am-env-note-text").textContent = persona.envNote;
        const specDl = document.getElementById("am-mini-spec");
        specDl.replaceChildren();
        (persona.specs || []).forEach((s) => {
          const wrap = el("div");
          wrap.appendChild(el("dt", "", s.k));
          wrap.appendChild(el("dd", "", s.v));
          specDl.appendChild(wrap);
        });
      }

      roster.querySelectorAll(".roster-row").forEach((b) => {
        const active = b.dataset.id === persona.id;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      thumbs.querySelectorAll(".thumb-btn").forEach((b) => {
        const active = b.dataset.id === persona.id;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
    }

    function renderRoster() {
      const list = getFiltered();
      if (!list.some((c) => c.id === state.selectedCastId)) {
        state.selectedCastId = list[0].id;
      }
      roster.replaceChildren();
      list.forEach((c) => {
        const btn = el("button", "roster-row" + (c.id === state.selectedCastId ? " active" : ""));
        btn.type = "button";
        btn.dataset.id = c.id;
        btn.setAttribute("role", "option");
        btn.setAttribute("aria-selected", String(c.id === state.selectedCastId));

        const img = el("img", "roster-avatar");
        img.src = c.portrait;
        img.alt = "";
        img.loading = "lazy";
        btn.appendChild(img);

        const info = el("div", "roster-info");
        const nameLine = el("div", "roster-name-line");
        nameLine.appendChild(el("span", "roster-name", c.name));
        nameLine.appendChild(el("span", "lang-chip " + c.lang.toLowerCase(), c.lang));
        info.appendChild(nameLine);
        info.appendChild(el("div", "roster-env", c.envLabel));
        btn.appendChild(info);

        btn.appendChild(el("span", "roster-metric mono-num", c.metricShort));

        btn.addEventListener("click", () => {
          state.selectedCastId = c.id;
          updateMonitor(c);
        });
        roster.appendChild(btn);
      });

      const current = DATA.cast.find((c) => c.id === state.selectedCastId) || list[0];
      updateMonitor(current);
    }

    /* All 8 thumbnail strip */
    DATA.cast.forEach((c) => {
      const b = el("button", "thumb-btn" + (c.id === state.selectedCastId ? " active" : ""));
      b.type = "button";
      b.dataset.id = c.id;
      b.setAttribute("role", "option");
      b.setAttribute("aria-selected", String(c.id === state.selectedCastId));
      b.setAttribute("aria-label", "Inspect " + c.name + " (" + c.lang + ")");
      const img = el("img");
      img.src = c.portrait;
      img.alt = c.name + " portrait";
      img.loading = "lazy";
      b.appendChild(img);

      const cap = el("div", "thumb-cap");
      cap.appendChild(el("span", "", c.name));
      cap.appendChild(el("span", "thumb-lang", c.lang));
      b.appendChild(cap);

      b.addEventListener("click", () => {
        if (state.castLang !== "ALL" && state.castLang !== c.lang) {
          state.castLang = "ALL";
          filterWrap.querySelectorAll(".filter-btn").forEach((fb) => {
            const on = fb.dataset.lang === "ALL";
            fb.classList.toggle("active", on);
            fb.setAttribute("aria-selected", String(on));
          });
        }
        state.selectedCastId = c.id;
        renderRoster();
      });
      thumbs.appendChild(b);
    });

    filterWrap.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.castLang = btn.dataset.lang;
        filterWrap.querySelectorAll(".filter-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderRoster();
      });
    });

    attachArrowNav(roster, ".roster-row");
    attachArrowNav(thumbs, ".thumb-btn");
    attachArrowNav(filterWrap, ".filter-btn");
    renderRoster();
  }

  /* 3. 8-Engine Video Bake-Off Table */
  function initBakeOff() {
    const tbody = document.getElementById("engine-tbody");
    const sortWrap = document.getElementById("engine-sort");
    if (!tbody || !sortWrap) return;

    function renderRows() {
      const sorted = DATA.engines.slice().sort((a, b) => {
        if (state.engineSort === "cost") return a.costSort - b.costSort;
        if (state.engineSort === "speed") return a.speedSort - b.speedSort;
        if (state.engineSort === "identity") return b.idSort - a.idSort;
        return a.rank - b.rank;
      });

      tbody.replaceChildren();
      sorted.forEach((eng) => {
        const tr = el("tr", eng.isWinner ? "is-winner" : "");

        /* Engine name */
        const tdName = el("td");
        const nameWrap = el("div", "eng-name-wrap");
        const titleLine = el("div", "eng-name", eng.name);
        if (eng.isWinner) titleLine.appendChild(el("span", "win-tag", "WINNER"));
        nameWrap.appendChild(titleLine);
        nameWrap.appendChild(el("span", "eng-sub", eng.sub));
        tdName.appendChild(nameWrap);
        tr.appendChild(tdName);

        /* Cost */
        const tdCost = el("td", "metric-bar-cell");
        tdCost.appendChild(el("span", "metric-val" + (eng.isWinner ? " cyan" : ""), eng.costLabel));
        const cBar = el("div", "inline-bar");
        const cFill = el("span");
        cFill.style.width = eng.costBar + "%";
        cFill.style.background = eng.costColor;
        cBar.appendChild(cFill);
        tdCost.appendChild(cBar);
        tr.appendChild(tdCost);

        /* Speed */
        const tdSpeed = el("td", "metric-bar-cell");
        tdSpeed.appendChild(el("span", "metric-val", eng.speedLabel));
        const sBar = el("div", "inline-bar");
        const sFill = el("span");
        sFill.style.width = eng.speedBar + "%";
        sFill.style.background = eng.isWinner ? "var(--cyan)" : (eng.speedSort >= 300 ? "var(--rose)" : "#64748B");
        sBar.appendChild(sFill);
        tdSpeed.appendChild(sBar);
        tr.appendChild(tdSpeed);

        /* Identity */
        const tdId = el("td", "metric-bar-cell");
        tdId.appendChild(el("span", "metric-val" + (eng.idSort >= 0.984 ? " lime" : ""), eng.idLabel));
        const iBar = el("div", "inline-bar");
        const iFill = el("span");
        iFill.style.width = eng.idBar + "%";
        iFill.style.background = eng.idSort >= 0.98 ? "var(--lime)" : (eng.idSort < 0.7 ? "var(--rose)" : "#64748B");
        iBar.appendChild(iFill);
        tdId.appendChild(iBar);
        tr.appendChild(tdId);

        /* Notes & Decision */
        const tdNote = el("td");
        tdNote.appendChild(el("span", "status-verdict " + eng.verdictClass, eng.verdict));
        tdNote.appendChild(el("div", "decision-note", eng.note));
        tr.appendChild(tdNote);

        tbody.appendChild(tr);
      });
    }

    sortWrap.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.engineSort = btn.dataset.sort;
        sortWrap.querySelectorAll(".filter-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        renderRows();
      });
    });

    renderRows();
  }

  /* 4. 6-Gate PreShipMediaQAGate Inspector */
  function initQaGates() {
    const tabs = document.getElementById("qa-gate-tabs");
    if (!tabs) return;

    function selectGate(idx) {
      state.gateIdx = idx;
      const g = DATA.qaGates[idx];
      document.getElementById("gi-code").textContent = g.code;
      document.getElementById("gi-name").textContent = g.name;
      document.getElementById("gi-role").textContent = g.role;
      document.getElementById("gi-desc").textContent = g.desc;
      document.getElementById("gi-metric").textContent = g.metric;

      tabs.querySelectorAll(".gate-tab").forEach((b, i) => {
        const active = i === idx;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
    }

    DATA.qaGates.forEach((g, idx) => {
      const btn = el("button", "gate-tab" + (idx === 0 ? " active" : ""));
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === 0));
      btn.appendChild(el("span", "gt-num", g.code));
      btn.appendChild(el("span", "gt-name", g.name));
      btn.addEventListener("click", () => selectGate(idx));
      tabs.appendChild(btn);
    });

    attachArrowNav(tabs, ".gate-tab");
    selectGate(0);
  }

  /* 5. Live Curated 9:16 Video Reel */
  function initReel() {
    const grid = document.getElementById("reel-grid");
    const filter = document.getElementById("reel-filter");
    if (!grid || !filter) return;

    function pauseOthers(activeVideo) {
      grid.querySelectorAll("video").forEach((v) => {
        if (v !== activeVideo && !v.paused) v.pause();
      });
    }

    function renderReels() {
      const list = state.reelLang === "ALL"
        ? DATA.reels
        : DATA.reels.filter((r) => r.lang === state.reelLang);

      grid.replaceChildren();
      list.forEach((r) => {
        const card = el("article", "reel-card");
        const bezel = el("div", "phone-bezel");
        const wrap = el("div", "video-wrap");

        const video = el("video");
        video.controls = true;
        video.playsInline = true;
        video.preload = "metadata";
        video.poster = r.poster;
        video.setAttribute("aria-label", r.name + " (" + r.lang + ") " + r.title);
        const src = el("source");
        src.src = r.video;
        src.type = "video/mp4";
        video.appendChild(src);
        video.addEventListener("play", () => pauseOthers(video));

        wrap.appendChild(video);
        bezel.appendChild(wrap);
        card.appendChild(bezel);

        const meta = el("div", "reel-meta");
        const head = el("div", "reel-head");
        const nameSpan = el("span", "reel-name", r.name + " ");
        nameSpan.appendChild(el("span", "lang-chip " + r.lang.toLowerCase(), r.lang));
        head.appendChild(nameSpan);
        head.appendChild(el("span", "reel-views mono-num", r.views));
        meta.appendChild(head);

        meta.appendChild(el("p", "reel-title", r.title));

        const tags = el("div", "beat-tags");
        r.tags.forEach((t) => tags.appendChild(el("span", "beat-tag", t)));
        meta.appendChild(tags);

        card.appendChild(meta);
        grid.appendChild(card);
      });
    }

    filter.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.reelLang = btn.dataset.lang;
        filter.querySelectorAll(".filter-btn").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("active", active);
          b.setAttribute("aria-selected", String(active));
        });
        renderReels();
      });
    });

    attachArrowNav(filter, ".filter-btn");
    renderReels();
  }

  /* 6. 4-Tier AI HQ Command Center */
  function initHqTiers() {
    const stack = document.getElementById("hq-stack");
    if (!stack) return;

    DATA.hqTiers.forEach((t) => {
      const card = el("article", "tier-card");
      card.style.setProperty("--tier-color", t.color);

      const top = el("div", "tier-top");
      top.appendChild(el("span", "tier-code mono-num", t.tier));
      top.appendChild(el("span", "tier-cost mono-num", t.cost));
      card.appendChild(top);

      card.appendChild(el("h3", "", t.title));
      card.appendChild(el("div", "tier-model", t.model));

      const ul = el("ul", "tier-list");
      t.items.forEach((txt) => ul.appendChild(el("li", "", txt)));
      card.appendChild(ul);

      card.appendChild(el("div", "tier-proof", t.proof));
      stack.appendChild(card);
    });
  }

  /* 7. Reference Architecture Blueprint */
  function initBlueprint() {
    const tabs = document.getElementById("bp-tabs");
    const detail = document.getElementById("bp-detail");
    const flowNodes = document.querySelectorAll(".bp-node");
    if (!tabs || !detail) return;

    function renderLayer(idx) {
      state.bpLayer = idx;
      const layer = DATA.blueprintLayers[idx];

      tabs.querySelectorAll(".bp-tab").forEach((b, i) => {
        const active = i === idx;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      flowNodes.forEach((n, i) => n.classList.toggle("active", i === idx));

      detail.replaceChildren();
      const left = el("div");
      left.appendChild(el("span", "stage-index mono-num", layer.num));
      left.appendChild(el("h3", "", layer.title));
      left.appendChild(el("p", "", layer.summary));
      const ul = el("ul", "bp-points");
      layer.points.forEach((pt) => ul.appendChild(el("li", "", pt)));
      left.appendChild(ul);

      const box = el("aside", "bp-spec-box");
      box.appendChild(el("div", "bp-spec-title", layer.specTitle));
      const dl = el("dl", "bp-spec-list");
      layer.specs.forEach((s) => {
        const row = el("div");
        row.appendChild(el("dt", "", s.k));
        row.appendChild(el("dd", "", s.v));
        dl.appendChild(row);
      });
      box.appendChild(dl);

      detail.appendChild(left);
      detail.appendChild(box);
    }

    DATA.blueprintLayers.forEach((layer, idx) => {
      const btn = el("button", "bp-tab" + (idx === 0 ? " active" : ""));
      btn.type = "button";
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === 0));
      btn.appendChild(el("span", "bpt-num", layer.num));
      btn.appendChild(el("span", "bpt-name", layer.tabName));
      btn.addEventListener("click", () => renderLayer(idx));
      tabs.appendChild(btn);
    });

    flowNodes.forEach((node, idx) => {
      node.setAttribute("role", "button");
      node.setAttribute("tabindex", "0");
      node.addEventListener("click", () => renderLayer(idx));
      node.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          renderLayer(idx);
        }
      });
    });

    attachArrowNav(tabs, ".bp-tab");
    renderLayer(0);
  }

  /* Navigation, Mobile Drawer & Scroll Progress */
  function initChrome() {
    const toggle = document.querySelector(".menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (toggle && drawer) {
      function closeDrawer(restoreFocus) {
        if (drawer.hidden) return;
        drawer.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        if (restoreFocus) toggle.focus();
      }
      toggle.addEventListener("click", () => {
        const open = drawer.hidden;
        drawer.hidden = !open;
        toggle.setAttribute("aria-expanded", String(open));
      });
      drawer.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => closeDrawer(false));
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !drawer.hidden) {
          e.preventDefault();
          closeDrawer(true);
        }
      });
    }

    const bar = document.getElementById("scroll-progress-bar");
    const navLinks = document.querySelectorAll(".stage-nav a");
    const sections = Array.from(navLinks)
      .map((a) => document.getElementById(a.dataset.nav))
      .filter(Boolean);

    function onScroll() {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (bar && docH > 0) {
        const pct = Math.min(100, Math.max(0, (window.scrollY / docH) * 100));
        bar.style.width = pct.toFixed(1) + "%";
      }
      let current = "";
      for (const s of sections) {
        if (s.getBoundingClientRect().top <= 140) current = s.id;
      }
      navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === current));
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  initHeroSchematic();
  initCast();
  initBakeOff();
  initQaGates();
  initReel();
  initHqTiers();
  initBlueprint();
  initChrome();
})();
