/* Interactive behavior for AI Video Production HQ Control Room (EN / AR RTL/BiDi) */
(function () {
  "use strict";

  const I18N = window.STUDIO_I18N;
  if (!I18N) return;

  function detectInitialLang() {
    try {
      const q = new URLSearchParams(window.location.search).get("lang");
      if (q === "ar" || q === "en") return q;
      const saved = localStorage.getItem("hq_lang");
      if (saved === "ar" || saved === "en") return saved;
    } catch (e) {}
    return "en";
  }

  const state = {
    lang: detectInitialLang(),
    heroIdx: 0,
    castLang: "ALL",
    selectedCastId: "sofia",
    engineSort: "rank",
    gateIdx: 0,
    reelLang: "ALL",
    bpLayer: 0
  };

  function getData() {
    return I18N[state.lang] || I18N.en;
  }

  /* Safe DOM formatter:
     - ⟦...⟧ => <span class="bidi-ltr" dir="ltr">...</span>
     - ⟪...⟫ => <span>...</span> (with recursive ⟦...⟧ support)
  */
  function appendBidiSegments(parent, text) {
    const str = String(text);
    const re = /⟦([^⟧]+)⟧/g;
    let last = 0;
    let m;
    while ((m = re.exec(str)) !== null) {
      if (m.index > last) {
        parent.appendChild(document.createTextNode(str.slice(last, m.index)));
      }
      const span = document.createElement("span");
      span.className = "bidi-ltr";
      span.setAttribute("dir", "ltr");
      span.textContent = m[1];
      parent.appendChild(span);
      last = re.lastIndex;
    }
    if (last < str.length) {
      parent.appendChild(document.createTextNode(str.slice(last)));
    }
  }

  function setFormattedText(node, text) {
    if (!node) return;
    const str = text === undefined || text === null ? "" : String(text);
    node.replaceChildren();
    const re = /⟪([^⟫]+)⟫/g;
    let last = 0;
    let m;
    while ((m = re.exec(str)) !== null) {
      if (m.index > last) {
        appendBidiSegments(node, str.slice(last, m.index));
      }
      const wrap = document.createElement("span");
      appendBidiSegments(wrap, m[1]);
      node.appendChild(wrap);
      last = re.lastIndex;
    }
    if (last < str.length) {
      appendBidiSegments(node, str.slice(last));
    }
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) setFormattedText(node, text);
    return node;
  }

  function isPureLtrToken(str) {
    return /^[\x20-\x7E×–—≥≤]+$/.test(String(str || "").trim());
  }

  /* ArrowUp/Down/Left/Right keyboard navigation for listbox & tablist (RTL-aware) */
  function attachArrowNav(container, itemSelector, horizontalOnly) {
    if (!container) return;
    container.addEventListener("keydown", (e) => {
      const keys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Home", "End"];
      if (!keys.includes(e.key)) return;
      const items = Array.from(container.querySelectorAll(itemSelector));
      if (!items.length) return;
      const currentIdx = items.indexOf(document.activeElement);
      if (currentIdx === -1) return;

      e.preventDefault();
      const isRtl = document.documentElement.dir === "rtl";
      const nextKey = isRtl && horizontalOnly ? "ArrowLeft" : "ArrowRight";
      const prevKey = isRtl && horizontalOnly ? "ArrowRight" : "ArrowLeft";

      let nextIdx = currentIdx;
      if (e.key === nextKey || e.key === "ArrowDown") {
        nextIdx = (currentIdx + 1) % items.length;
      } else if (e.key === prevKey || e.key === "ArrowUp") {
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
  const heroSchematic = (function () {
    const container = document.getElementById("hero-schematic");
    if (!container) return { render: function () {} };

    function renderDetail(idx) {
      const item = getData().pipeline[idx] || getData().pipeline[0];
      setFormattedText(document.getElementById("hs-stage"), item.stage);
      setFormattedText(document.getElementById("hs-metric"), item.metric);
      setFormattedText(document.getElementById("hs-title"), item.title);
      setFormattedText(document.getElementById("hs-body"), item.body);
      const link = document.getElementById("hs-link");
      setFormattedText(link, item.linkLabel);
      link.setAttribute("href", item.href);

      container.querySelectorAll(".sch-node").forEach((btn, i) => {
        btn.classList.toggle("active", i === idx);
        btn.setAttribute("aria-pressed", String(i === idx));
      });
    }

    function render() {
      const DATA = getData();
      container.replaceChildren();
      DATA.pipeline.forEach((step, idx) => {
        const btn = el("button", "sch-node" + (idx === state.heroIdx ? " active" : ""));
        btn.type = "button";
        btn.setAttribute("role", "listitem");
        btn.setAttribute("aria-pressed", String(idx === state.heroIdx));
        const num = el("span", "sch-num", "0" + (idx + 1));
        num.setAttribute("dir", "ltr");
        btn.appendChild(num);
        btn.appendChild(el("span", "sch-short", step.short));
        btn.addEventListener("click", () => {
          state.heroIdx = idx;
          renderDetail(idx);
        });
        container.appendChild(btn);
      });
      renderDetail(state.heroIdx);
    }

    attachArrowNav(container, ".sch-node", true);
    return { render };
  })();

  /* 2. Cast & Persistent Worlds */
  const castSection = (function () {
    const filterWrap = document.getElementById("cast-filter");
    const roster = document.getElementById("cast-roster");
    const thumbs = document.getElementById("roster-thumbs");
    if (!roster || !thumbs || !filterWrap) return { render: function () {} };

    function getFiltered() {
      const cast = getData().cast;
      return state.castLang === "ALL"
        ? cast
        : cast.filter((c) => c.lang === state.castLang);
    }

    function updateMonitor(persona) {
      const ui = getData().ui;
      const langEl = document.getElementById("am-lang");
      langEl.textContent = persona.lang;
      langEl.className = "lang-chip " + persona.lang.toLowerCase();
      setFormattedText(document.getElementById("am-name"), persona.name);
      setFormattedText(document.getElementById("am-meta"), persona.role);
      setFormattedText(document.getElementById("am-views"), persona.views);
      setFormattedText(document.getElementById("am-world-val"), persona.worldSummary);

      const pair = document.getElementById("am-pair");
      const pFrame = document.getElementById("am-portrait-frame");
      const pImg = document.getElementById("am-portrait-img");
      pImg.src = persona.portrait;
      pImg.alt = persona.name + ui.altPortraitSuffix;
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
        envImg.alt = persona.name + ui.altEnvMid + persona.envLabel;
        setFormattedText(document.getElementById("am-env-label"), persona.envLabel);
      } else {
        envFrame.hidden = true;
        envNote.hidden = false;
        setFormattedText(document.getElementById("am-env-note-text"), persona.envNote);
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
      const DATA = getData();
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
        const chip = el("span", "lang-chip " + c.lang.toLowerCase(), c.lang);
        chip.setAttribute("dir", "ltr");
        nameLine.appendChild(chip);
        info.appendChild(nameLine);
        info.appendChild(el("div", "roster-env", c.envLabel));
        btn.appendChild(info);

        const m = el("span", "roster-metric mono-num", c.metricShort);
        if (isPureLtrToken(c.metricShort)) m.setAttribute("dir", "ltr");
        btn.appendChild(m);

        btn.addEventListener("click", () => {
          state.selectedCastId = c.id;
          updateMonitor(c);
        });
        roster.appendChild(btn);
      });

      const current = DATA.cast.find((c) => c.id === state.selectedCastId) || list[0];
      updateMonitor(current);
    }

    function renderThumbs() {
      const DATA = getData();
      const ui = DATA.ui;
      thumbs.replaceChildren();
      DATA.cast.forEach((c) => {
        const b = el("button", "thumb-btn" + (c.id === state.selectedCastId ? " active" : ""));
        b.type = "button";
        b.dataset.id = c.id;
        b.setAttribute("role", "option");
        b.setAttribute("aria-selected", String(c.id === state.selectedCastId));
        b.setAttribute("aria-label", ui.ariaInspectPrefix + c.name + " (" + c.lang + ")");
        const img = el("img");
        img.src = c.portrait;
        img.alt = c.name;
        img.loading = "lazy";
        b.appendChild(img);

        const cap = el("div", "thumb-cap");
        cap.appendChild(el("span", "", c.name));
        const tLang = el("span", "thumb-lang", c.lang);
        tLang.setAttribute("dir", "ltr");
        cap.appendChild(tLang);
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
    }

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

    attachArrowNav(roster, ".roster-row", false);
    attachArrowNav(thumbs, ".thumb-btn", true);
    attachArrowNav(filterWrap, ".filter-btn", true);

    function render() {
      renderThumbs();
      renderRoster();
    }

    return { render };
  })();

  /* 3. 8-Engine Video Bake-Off Table */
  const bakeOffSection = (function () {
    const tbody = document.getElementById("engine-tbody");
    const sortWrap = document.getElementById("engine-sort");
    if (!tbody || !sortWrap) return { render: function () {} };

    function renderRows() {
      const DATA = getData();
      const sorted = DATA.engines.slice().sort((a, b) => {
        if (state.engineSort === "cost") return a.costSort - b.costSort;
        if (state.engineSort === "speed") return a.speedSort - b.speedSort;
        if (state.engineSort === "identity") return b.idSort - a.idSort;
        return a.rank - b.rank;
      });

      tbody.replaceChildren();
      sorted.forEach((eng) => {
        const tr = el("tr", eng.isWinner ? "is-winner" : "");

        const tdName = el("td");
        const nameWrap = el("div", "eng-name-wrap");
        const titleLine = el("div", "eng-name");
        const nameSpan = el("span", "", eng.name);
        nameSpan.setAttribute("dir", "ltr");
        titleLine.appendChild(nameSpan);
        if (eng.isWinner) titleLine.appendChild(el("span", "win-tag", DATA.ui.winTag));
        nameWrap.appendChild(titleLine);
        nameWrap.appendChild(el("span", "eng-sub", eng.sub));
        tdName.appendChild(nameWrap);
        tr.appendChild(tdName);

        const tdCost = el("td", "metric-bar-cell");
        const costVal = el("span", "metric-val" + (eng.isWinner ? " cyan" : ""), eng.costLabel);
        if (isPureLtrToken(eng.costLabel)) costVal.setAttribute("dir", "ltr");
        tdCost.appendChild(costVal);
        const cBar = el("div", "inline-bar");
        const cFill = el("span");
        cFill.style.width = eng.costBar + "%";
        cFill.style.background = eng.costColor;
        cBar.appendChild(cFill);
        tdCost.appendChild(cBar);
        tr.appendChild(tdCost);

        const tdSpeed = el("td", "metric-bar-cell");
        const speedVal = el("span", "metric-val", eng.speedLabel);
        if (isPureLtrToken(eng.speedLabel)) speedVal.setAttribute("dir", "ltr");
        tdSpeed.appendChild(speedVal);
        const sBar = el("div", "inline-bar");
        const sFill = el("span");
        sFill.style.width = eng.speedBar + "%";
        sFill.style.background = eng.isWinner ? "var(--cyan)" : (eng.speedSort >= 300 ? "var(--rose)" : "#64748B");
        sBar.appendChild(sFill);
        tdSpeed.appendChild(sBar);
        tr.appendChild(tdSpeed);

        const tdId = el("td", "metric-bar-cell");
        const idVal = el("span", "metric-val" + (eng.idSort >= 0.984 ? " lime" : ""), eng.idLabel);
        if (isPureLtrToken(eng.idLabel)) idVal.setAttribute("dir", "ltr");
        tdId.appendChild(idVal);
        const iBar = el("div", "inline-bar");
        const iFill = el("span");
        iFill.style.width = eng.idBar + "%";
        iFill.style.background = eng.idSort >= 0.98 ? "var(--lime)" : (eng.idSort < 0.7 ? "var(--rose)" : "#64748B");
        iBar.appendChild(iFill);
        tdId.appendChild(iBar);
        tr.appendChild(tdId);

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

    attachArrowNav(sortWrap, ".filter-btn", true);
    return { render: renderRows };
  })();

  /* 4. 6-Gate PreShipMediaQAGate Inspector */
  const qaSection = (function () {
    const tabs = document.getElementById("qa-gate-tabs");
    if (!tabs) return { render: function () {} };

    function selectGate(idx) {
      state.gateIdx = idx;
      const g = getData().qaGates[idx] || getData().qaGates[0];
      setFormattedText(document.getElementById("gi-code"), g.code);
      setFormattedText(document.getElementById("gi-name"), g.name);
      setFormattedText(document.getElementById("gi-role"), g.role);
      setFormattedText(document.getElementById("gi-desc"), g.desc);
      setFormattedText(document.getElementById("gi-metric"), g.metric);

      tabs.querySelectorAll(".gate-tab").forEach((b, i) => {
        const active = i === idx;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
    }

    function render() {
      const DATA = getData();
      tabs.replaceChildren();
      DATA.qaGates.forEach((g, idx) => {
        const btn = el("button", "gate-tab" + (idx === state.gateIdx ? " active" : ""));
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(idx === state.gateIdx));
        btn.appendChild(el("span", "gt-num", g.code));
        const gtName = el("span", "gt-name", g.name);
        gtName.setAttribute("dir", "ltr");
        btn.appendChild(gtName);
        btn.addEventListener("click", () => selectGate(idx));
        tabs.appendChild(btn);
      });
      selectGate(state.gateIdx);
    }

    attachArrowNav(tabs, ".gate-tab", true);
    return { render };
  })();

  /* 5. Live Curated 9:16 Video Reel */
  const reelSection = (function () {
    const grid = document.getElementById("reel-grid");
    const filter = document.getElementById("reel-filter");
    if (!grid || !filter) return { render: function () {} };

    function pauseOthers(activeVideo) {
      document.querySelectorAll("video").forEach((v) => {
        if (v !== activeVideo && !v.paused) v.pause();
      });
    }

    function renderReels() {
      const DATA = getData();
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
        video.setAttribute("aria-label", r.name + " (" + r.lang + ") " + r.title.replace(/[⟦⟧]/g, ""));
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
        const chip = el("span", "lang-chip " + r.lang.toLowerCase(), r.lang);
        chip.setAttribute("dir", "ltr");
        nameSpan.appendChild(chip);
        head.appendChild(nameSpan);
        head.appendChild(el("span", "reel-views mono-num", r.views));
        meta.appendChild(head);

        meta.appendChild(el("p", "reel-title", r.title));

        const tags = el("div", "beat-tags");
        r.tags.forEach((t) => {
          const tagEl = el("span", "beat-tag", t);
          if (isPureLtrToken(t)) tagEl.setAttribute("dir", "ltr");
          tags.appendChild(tagEl);
        });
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

    attachArrowNav(filter, ".filter-btn", true);
    return { render: renderReels };
  })();

  /* 6. 4-Tier AI HQ Command Center */
  const hqSection = (function () {
    const stack = document.getElementById("hq-stack");
    if (!stack) return { render: function () {} };

    function render() {
      const DATA = getData();
      stack.replaceChildren();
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

    return { render };
  })();

  /* 7. Reference Architecture Blueprint */
  const blueprintSection = (function () {
    const tabs = document.getElementById("bp-tabs");
    const detail = document.getElementById("bp-detail");
    const flowNodes = document.querySelectorAll(".bp-node");
    if (!tabs || !detail) return { render: function () {} };

    function renderLayer(idx) {
      state.bpLayer = idx;
      const layer = getData().blueprintLayers[idx] || getData().blueprintLayers[0];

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
        const dd = el("dd", "", s.v);
        if (isPureLtrToken(s.v)) dd.setAttribute("dir", "ltr");
        row.appendChild(dd);
        dl.appendChild(row);
      });
      box.appendChild(dl);

      detail.appendChild(left);
      detail.appendChild(box);
    }

    function render() {
      const DATA = getData();
      tabs.replaceChildren();
      DATA.blueprintLayers.forEach((layer, idx) => {
        const btn = el("button", "bp-tab" + (idx === state.bpLayer ? " active" : ""));
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(idx === state.bpLayer));
        btn.appendChild(el("span", "bpt-num", layer.num));
        btn.appendChild(el("span", "bpt-name", layer.tabName));
        btn.addEventListener("click", () => renderLayer(idx));
        tabs.appendChild(btn);
      });
      renderLayer(state.bpLayer);
    }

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

    attachArrowNav(tabs, ".bp-tab", true);
    return { render };
  })();

  /* Bilingual Switcher & Static DOM Sync */
  function syncLangToggles(lang, ui) {
    document.querySelectorAll(".lang-toggle").forEach((btn) => {
      btn.setAttribute("aria-label", ui.langToggleAria);
      btn.querySelectorAll("[data-lang-opt]").forEach((opt) => {
        opt.classList.toggle("active", opt.dataset.langOpt === lang);
      });
    });
  }

  function applyLanguage(lang, updateUrl) {
    const next = lang === "ar" ? "ar" : "en";
    state.lang = next;
    const DATA = getData();
    const ui = DATA.ui;

    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
    document.title = ui.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.dataset.i18n;
      if (ui[key] !== undefined) {
        setFormattedText(node, ui[key]);
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((node) => {
      const key = node.dataset.i18nAria;
      if (ui[key] !== undefined) {
        node.setAttribute("aria-label", ui[key]);
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((node) => {
      const key = node.dataset.i18nAlt;
      if (ui[key] !== undefined) {
        node.setAttribute("alt", ui[key]);
      }
    });

    syncLangToggles(next, ui);

    try {
      localStorage.setItem("hq_lang", next);
    } catch (e) {}

    if (updateUrl) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", next);
        window.history.replaceState(null, "", url.toString());
      } catch (e) {}
    }

    heroSchematic.render();
    castSection.render();
    bakeOffSection.render();
    qaSection.render();
    reelSection.render();
    hqSection.render();
    blueprintSection.render();
  }

  /* Navigation, Mobile Drawer, Language Toggle & Scroll Progress */
  function initChrome() {
    document.querySelectorAll(".lang-toggle").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const opt = e.target.closest("[data-lang-opt]");
        let targetLang = state.lang === "ar" ? "en" : "ar";
        if (opt && opt.dataset.langOpt !== state.lang) {
          targetLang = opt.dataset.langOpt;
        }
        applyLanguage(targetLang, true);
      });
    });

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

    let rafPending = false;
    function updateScrollUI() {
      rafPending = false;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      if (bar && docH > 0) {
        const ratio = Math.min(1, Math.max(0, window.scrollY / docH));
        bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
      }
      const vh = window.innerHeight || 900;
      document.querySelectorAll(".reveal-target:not(.is-revealed)").forEach((node) => {
        if (node.getBoundingClientRect().top < vh * 0.95) {
          node.classList.add("is-revealed");
        }
      });
      let current = "";
      for (const s of sections) {
        if (s.getBoundingClientRect().top <= 140) current = s.id;
      }
      navLinks.forEach((a) => a.classList.toggle("active", a.dataset.nav === current));
    }

    function onScroll() {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    updateScrollUI();
  }

  /* 60FPS GPU Scroll Reveal for Chapters Below the Fold */
  function initScrollReveal() {
    const targets = document.querySelectorAll("#cast-worlds .container, #bake-off .container, #engine-qa .container, #reel .container, #ai-hq .container, #blueprint .container, #contact .footer-grid");
    if (!targets.length || !("IntersectionObserver" in window)) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("reveal-ready");
    const vh = window.innerHeight || 900;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: "0px 0px -24px 0px" });

    targets.forEach((elNode) => {
      elNode.classList.add("reveal-target");
      const rect = elNode.getBoundingClientRect();
      if (rect.top < vh * 0.95) {
        elNode.classList.add("is-revealed");
      } else {
        io.observe(elNode);
      }
    });
  }

  /* Flagship 16:9 Cinema Film Controls & Hero Jump */
  function initCinemaFilm() {
    const stage = document.getElementById("cinema-stage");
    const video = document.getElementById("cinema-film-video");
    const playBtn = document.getElementById("cinema-play-btn");
    const jumpBtn = document.getElementById("cta-cinema-jump");
    if (!stage || !video || !playBtn) return;

    function startFilm() {
      document.querySelectorAll("video").forEach((v) => {
        if (v !== video && !v.paused) v.pause();
      });
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }

    playBtn.addEventListener("click", startFilm);

    video.addEventListener("play", () => {
      stage.classList.add("is-playing");
      document.querySelectorAll("video").forEach((v) => {
        if (v !== video && !v.paused) v.pause();
      });
    });

    video.addEventListener("ended", () => {
      stage.classList.remove("is-playing");
    });

    if (jumpBtn) {
      jumpBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.getElementById("cinema-film");
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        startFilm();
      });
    }
  }

  initChrome();
  initScrollReveal();
  initCinemaFilm();
  applyLanguage(state.lang, false);
})();
