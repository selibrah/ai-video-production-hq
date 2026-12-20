/* Verified primary production data — strictly organic metrics, benchmarks, and architecture */
window.STUDIO_DATA = {
  pipeline: [
    {
      stage: "Stage 01",
      short: "Anchor",
      metric: "0 cr / ref",
      title: "Identity Anchor Lock",
      body: "Nano Banana 3 reference portraits lock facial geometry, wardrobe, and natural lighting before any video generation runs.",
      href: "#cast-worlds",
      linkLabel: "Open Cast & Worlds"
    },
    {
      stage: "Stage 02",
      short: "World",
      metric: "6 plates",
      title: "Persistent Environment Plates",
      body: "Dedicated salon, cafecito, van cab, breakroom, dining kitchen, and garage plates anchor multi-episode continuity.",
      href: "#cast-worlds",
      linkLabel: "Inspect World Pairs"
    },
    {
      stage: "Stage 03",
      short: "Flow",
      metric: "$0.00 cash",
      title: "Google Flow Omni 1.2 (Veo-3)",
      body: "Winner of the 8-engine bake-off: 0.9845 ArcFace cosine, ~1409 Elo, native WAV audio, and 1.00× pacing from monthly pool credits.",
      href: "#bake-off",
      linkLabel: "Compare 8 Engines"
    },
    {
      stage: "Stage 04",
      short: "FastCut",
      metric: "5.58s avg",
      title: "Rust + libass + FFmpeg GPU",
      body: "Structured [A]→[B]→[C] assembly cuts render latency ~7× versus Remotion (39.25s) and ~4× versus HTML/CDP (22.9s avg).",
      href: "#engine-qa",
      linkLabel: "View Speed Benchmark"
    },
    {
      stage: "Stage 05",
      short: "QA Gate",
      metric: "6 gates",
      title: "PreShipMediaQAGate (4,370L)",
      body: "Fail-closed Vision v4 checks (ArcFace, WhisperX, ocrmac, Light-ASD, DeepGaze III, PDQ) quarantined 23 defective TTS renders.",
      href: "#engine-qa",
      linkLabel: "Inspect All 6 Gates"
    },
    {
      stage: "Stage 06",
      short: "Reel",
      metric: "2.11M+ views",
      title: "Curated Organic Fleet",
      body: "213 shipped videos across 39 tested cinematic and hook structures delivering 941,091 unique viewers and 4,650 organic followers.",
      href: "#reel",
      linkLabel: "Watch Live Reel"
    },
    {
      stage: "Stage 07",
      short: "HQ Scale",
      metric: "~80% filtered",
      title: "Multi-Brand Director Blueprint",
      body: "4-layer architecture pairing brief locks, multi-engine routing, pre-workshop Vision QA, and sub-6s timestamp re-edits.",
      href: "#blueprint",
      linkLabel: "Explore Blueprint"
    }
  ],

  cast: [
    {
      id: "sofia",
      name: "Sofia",
      lang: "ES",
      role: "Series Lead · Spanish Fleet",
      views: "1.1M+ views",
      metricShort: "1.1M+",
      portrait: "assets/images/persona-sofia-es.jpg",
      portraitFile: "persona-sofia-es.jpg",
      portraitRatio: "portrait",
      env: null,
      envLabel: "Warehouse + Home Kitchen",
      worldSummary: "Warehouse + Home Kitchen",
      envNote: "Flagship Spanish cast member driving 39 tracked reels totaling 1,232,452 timeseries views with 37.5% 3-second retention.",
      specs: [
        { k: "Tracked Reels", v: "39 reels" },
        { k: "Top Single Reel", v: "255,434" },
        { k: "#2 / #3 Reels", v: "110K / 102K" },
        { k: "3s Retention", v: "37.5%" }
      ]
    },
    {
      id: "carlos",
      name: "Carlos",
      lang: "ES",
      role: "Commuter Arc · Spanish Fleet",
      views: "548.2K views",
      metricShort: "548.2K",
      portrait: "assets/images/persona-carlos-es.jpg",
      portraitFile: "persona-carlos-es.jpg",
      portraitRatio: "portrait",
      env: null,
      envLabel: "Cabin POV + Home Kitchen",
      worldSummary: "Vehicle Cabin + Home Kitchen",
      envNote: "Midday commuter format transitioning cleanly from natural daylight cabin framing into kitchen anchor continuity.",
      specs: [
        { k: "Organic Views", v: "548.2K" },
        { k: "Anchor Format", v: "9:16 portrait" },
        { k: "Structure", v: "[A]→[B]→[C]" },
        { k: "Audio Engine", v: "Native Flow" }
      ]
    },
    {
      id: "marisol",
      name: "Marisol",
      lang: "ES",
      role: "Chairside Stories · Spanish Fleet",
      views: "123.4K views",
      metricShort: "123.4K",
      portrait: "assets/images/persona-marisol-es.jpg",
      portraitFile: "persona-marisol-es.jpg",
      portraitRatio: "landscape",
      env: "assets/images/env-marisol-salon.jpg",
      envLabel: "Salon Station",
      worldSummary: "Salon Station"
    },
    {
      id: "elena",
      name: "Elena",
      lang: "ES",
      role: "Shift Routine · Spanish Fleet",
      views: "91.3K views",
      metricShort: "91.3K",
      portrait: "assets/images/persona-elena-es.jpg",
      portraitFile: "persona-elena-es.jpg",
      portraitRatio: "landscape",
      env: "assets/images/env-elena-cafecito.jpg",
      envLabel: "Miami Cafecito",
      worldSummary: "Miami Cafecito"
    },
    {
      id: "hector",
      name: "Hector",
      lang: "ES",
      role: "Route Dispatch · Spanish Fleet",
      views: "22.9K views",
      metricShort: "22.9K",
      portrait: "assets/images/persona-hector-es.jpg",
      portraitFile: "persona-hector-es.jpg",
      portraitRatio: "landscape",
      env: "assets/images/env-hector-van.jpg",
      envLabel: "Van Cab",
      worldSummary: "Van Cab"
    },
    {
      id: "denise",
      name: "Denise",
      lang: "EN",
      role: "Flagship EN Launch · 53, Atlanta",
      views: "Flagship [A2]",
      metricShort: "EN Lead",
      portrait: "assets/images/persona-denise-en.jpg",
      portraitFile: "persona-denise-en.jpg",
      portraitRatio: "landscape",
      env: "assets/images/env-denise-breakroom.jpg",
      envLabel: "Atlanta Breakroom",
      worldSummary: "Atlanta Breakroom"
    },
    {
      id: "grace",
      name: "Grace",
      lang: "EN",
      role: "Flagship EN Launch · 62, San Diego",
      views: "Flagship EN",
      metricShort: "EN Cast",
      portrait: "assets/images/persona-grace-en.jpg",
      portraitFile: "persona-grace-en.jpg",
      portraitRatio: "landscape",
      env: "assets/images/env-grace-kitchen.jpg",
      envLabel: "San Diego Dining Kitchen",
      worldSummary: "San Diego Dining Kitchen"
    },
    {
      id: "ray",
      name: "Ray",
      lang: "EN",
      role: "Flagship EN Launch · 58, Tulsa",
      views: "Flagship EN",
      metricShort: "EN Cast",
      portrait: "assets/images/persona-ray-en.jpg",
      portraitFile: "persona-ray-en.jpg",
      portraitRatio: "landscape",
      env: "assets/images/env-ray-garage.jpg",
      envLabel: "Tulsa Garage Shop",
      worldSummary: "Tulsa Garage Shop"
    }
  ],

  engines: [
    {
      rank: 1,
      name: "Google Flow Omni 1.2 (Veo-3)",
      sub: "24 cr/8s pool · Native WAV + 1.00× pacing · ~1409 Elo",
      costLabel: "$0.00 incremental",
      costSort: 0,
      costBar: 4,
      costColor: "var(--cyan)",
      speedLabel: "144–150s",
      speedSort: 147,
      speedBar: 35,
      idLabel: "0.9845",
      idSort: 0.9845,
      idBar: 92,
      verdictClass: "win",
      verdict: "Winner · Active",
      note: "Zero marginal cash + 0 cr Nano Banana 3 anchor frames + reliable native audio sync.",
      isWinner: true
    },
    {
      rank: 2,
      name: "Muse 2",
      sub: "Per-clip API · Strong motion fidelity",
      costLabel: "$0.96 / clip",
      costSort: 0.96,
      costBar: 30,
      costColor: "var(--gold)",
      speedLabel: "134s",
      speedSort: 134,
      speedBar: 32,
      idLabel: "0.9808",
      idSort: 0.9808,
      idBar: 86,
      verdictClass: "alt",
      verdict: "Backup Candidate",
      note: "Solid visual quality, but paid per-clip unit economics raise daily fleet run rate.",
      isWinner: false
    },
    {
      rank: 3,
      name: "Wan 2.2 Animate + LatentSync",
      sub: "2-pass pipeline · 40–50% first-pass yield",
      costLabel: "$0.04–$0.08 / s",
      costSort: 0.48,
      costBar: 18,
      costColor: "var(--rose)",
      speedLabel: "2-pass (variable)",
      speedSort: 360,
      speedBar: 78,
      idLabel: "Pass-dependent",
      idSort: 0.5,
      idBar: 45,
      verdictClass: "rej",
      verdict: "Rejected · Yield",
      note: "Only 40–50% first-pass yield; rework cycles erase the nominal per-second rate.",
      isWinner: false
    },
    {
      rank: 4,
      name: "Kling Motion Control",
      sub: "Per-second API · Motion-driven pipeline",
      costLabel: "$0.10–$0.17 / s",
      costSort: 1.08,
      costBar: 34,
      costColor: "var(--rose)",
      speedLabel: "API-queued",
      speedSort: 300,
      speedBar: 62,
      idLabel: "Not ranked",
      idSort: 0.4,
      idBar: 40,
      verdictClass: "rej",
      verdict: "Rejected · Scale",
      note: "Rejected on high-volume scaling unit economics for multi-beat daily episodes.",
      isWinner: false
    },
    {
      rank: 5,
      name: "HappyWan",
      sub: "Highest raw cosine · Slow queue throughput",
      costLabel: "$1.68 / clip",
      costSort: 1.68,
      costBar: 52,
      costColor: "var(--rose)",
      speedLabel: "417s (~7 min)",
      speedSort: 417,
      speedBar: 100,
      idLabel: "0.9913",
      idSort: 0.9913,
      idBar: 100,
      verdictClass: "rej",
      verdict: "Rejected · Latency",
      note: "Highest raw facial cosine, yet ~7 min/clip stalls batch studio throughput.",
      isWinner: false
    },
    {
      rank: 6,
      name: "PixVerse V7",
      sub: "Per-clip API · Slow multi-beat turnaround",
      costLabel: "$1.71 / clip",
      costSort: 1.71,
      costBar: 53,
      costColor: "var(--rose)",
      speedLabel: "319s (~5+ min)",
      speedSort: 319,
      speedBar: 76,
      idLabel: "0.9885",
      idSort: 0.9885,
      idBar: 96,
      verdictClass: "rej",
      verdict: "Rejected · Both",
      note: "Over 5 minutes per clip plus high per-clip cost limits rapid iteration.",
      isWinner: false
    },
    {
      rank: 7,
      name: "Kling 4",
      sub: "No native WAV audio output",
      costLabel: "$1.88 / clip",
      costSort: 1.88,
      costBar: 58,
      costColor: "var(--rose)",
      speedLabel: "136s",
      speedSort: 136,
      speedBar: 33,
      idLabel: "N/A (no audio)",
      idSort: 0.3,
      idBar: 30,
      verdictClass: "rej",
      verdict: "Rejected · Audio",
      note: "Missing native WAV audio breaks automated end-to-end lip-sync assembly.",
      isWinner: false
    },
    {
      rank: 8,
      name: "Seedance 2.5",
      sub: "480p resolution cap only",
      costLabel: "$3.23 / clip",
      costSort: 3.23,
      costBar: 100,
      costColor: "var(--rose)",
      speedLabel: "132s",
      speedSort: 132,
      speedBar: 31,
      idLabel: "0.9633",
      idSort: 0.9633,
      idBar: 68,
      verdictClass: "rej",
      verdict: "Rejected · 480p",
      note: "Highest unit cost, lowest resolution (480p only), and weakest cosine lock.",
      isWinner: false
    }
  ],

  qaGates: [
    {
      code: "GATE 01",
      name: "ArcFace",
      role: "Facial identity cosine verification",
      desc: "Embeds face crops from every scene beat and compares cosine similarity against the locked character anchor so personas never silently morph between cuts.",
      metric: "0.9845 cosine on Flow Omni 1.2"
    },
    {
      code: "GATE 02",
      name: "WhisperX",
      role: "Word-level ASR timing & script integrity",
      desc: "Extracts word-level timestamps from rendered audio tracks to verify subtitle alignment, pacing cadence, and missing or garbled spoken words.",
      metric: "Auto-blocks desynced TTS beats"
    },
    {
      code: "GATE 03",
      name: "ocrmac",
      role: "Burned-in caption & label OCR audit",
      desc: "Runs native macOS Vision OCR across keyframes to verify on-screen captions, overlays, and text readability remain legible with zero clipped characters.",
      metric: "Native Vision OCR pass"
    },
    {
      code: "GATE 04",
      name: "Light-ASD",
      role: "Active speaker lip-sync verification",
      desc: "Matches mouth motion trajectories directly to active vocal audio intervals to catch frozen faces, wrong-speaker motion, or drifted dubbing.",
      metric: "Per-beat lip-sync lock"
    },
    {
      code: "GATE 05",
      name: "DeepGaze III",
      role: "Visual saliency & attention mapping",
      desc: "Predicts viewer eye-fixation hotspots across the opening hook and mid-beat transitions to confirm framing keeps focus on face and story action.",
      metric: "Supports 37.5% 3s retention lead"
    },
    {
      code: "GATE 06",
      name: "PDQ",
      role: "Perceptual frame deduplication",
      desc: "Computes perceptual hashes across clips and masters to prevent duplicate uploads, accidental recycled frames, or stale cut re-exports.",
      metric: "Zero duplicate master leaks"
    }
  ],

  reels: [
    {
      id: "sofia",
      name: "Sofia",
      lang: "ES",
      views: "1.1M+ views",
      title: "Warehouse Aisle Trilogy — v3 FastCut",
      video: "assets/videos/reel-sofia-es.mp4",
      poster: "assets/posters/reel-sofia-es.jpg",
      tags: ["[A]→[B]→[C]", "21.7s", "ES", "v3 Cut"]
    },
    {
      id: "carlos",
      name: "Carlos",
      lang: "ES",
      views: "548.2K views",
      title: "2 PM Commuter Arc — Option B FastCut",
      video: "assets/videos/reel-carlos-es.mp4",
      poster: "assets/posters/reel-carlos-es.jpg",
      tags: ["[A]→[B]→[C]", "22.9s", "ES", "Cabin→Kitchen"]
    },
    {
      id: "elena",
      name: "Elena",
      lang: "ES",
      views: "91.3K views",
      title: "5-Thing Shift Routine — Option B FastCut",
      video: "assets/videos/reel-elena-es.mp4",
      poster: "assets/posters/reel-elena-es.jpg",
      tags: ["[A]→[B]→[C]", "22.9s", "ES", "Cafecito World"]
    },
    {
      id: "denise",
      name: "Denise",
      lang: "EN",
      views: "Golden-Ear [A2]",
      title: "Aisle-Rank Flagship — Breakroom Continuity",
      video: "assets/videos/reel-denise-en.mp4",
      poster: "assets/posters/reel-denise-en.jpg",
      tags: ["[A2] Flagship", "21.5s", "EN", "Atlanta"]
    },
    {
      id: "ray",
      name: "Ray",
      lang: "EN",
      views: "EN Launch Cut",
      title: "2 PM Garage Crash — Persistent Shop World",
      video: "assets/videos/reel-ray-en.mp4",
      poster: "assets/posters/reel-ray-en.jpg",
      tags: ["[A]→[B]→[C]", "23.2s", "EN", "Tulsa Garage"]
    }
  ],

  hqTiers: [
    {
      tier: "Tier 0",
      cost: "0 LLM tokens",
      color: "var(--lime)",
      title: "Deterministic Gates",
      model: "Python + Rust Local Binaries",
      items: [
        "PreShipMediaQAGate (4,370 lines, 6 fail-closed gates)",
        "Architecture Linter (2,951 lines) blocking drift",
        "Compact live world_state (<8 KB) injected per run"
      ],
      proof: "100% exact · zero hallucinations"
    },
    {
      tier: "Tier 1",
      cost: "Multimodal Hands",
      color: "var(--cyan)",
      title: "Execution & Vision QA",
      model: "Gemini Helium",
      items: [
        "#1 on blind M52-v2 benchmark (58.5 / 60)",
        "30 / 30 hidden red-team checks passed",
        "Frame/audio inspection and multi-file builds"
      ],
      proof: "1.91× faster execution throughput"
    },
    {
      tier: "Tier 2",
      cost: "<60k ctx CEO",
      color: "var(--gold)",
      title: "Thin Architect & Verifier",
      model: "Gemini Neon",
      items: [
        "Orchestrates specs, architecture, and hard debugging",
        "Enforces Builder != Verifier independent audits",
        "Zero large media reads inside command thread"
      ],
      proof: "Orthogonal P0 cross-model discovery"
    },
    {
      tier: "Tier 3",
      cost: "Strategy Only",
      color: "var(--rose)",
      title: "Unit Economics & Kill Lists",
      model: "Gemini Carbon",
      items: [
        "Multi-engine cost vs throughput bake-off audits",
        "Portfolio kill lists and architectural trade-offs",
        "Reserved strictly for high-leverage decisions"
      ],
      proof: "Excluded from routine media QA"
    }
  ],

  blueprintLayers: [
    {
      num: "Layer 01",
      tabName: "Creative Brief & Locks",
      title: "Structured Multi-Brand Creative Briefs",
      summary: "Every brand or show enters through a versioned JSON schema locking persona rosters, tone guidelines, visual worlds, aspect-ratio targets, and forbidden patterns before a single credit is spent.",
      points: [
        "Versioned character + environment anchor registries per brand workspace",
        "Script templates mapped to proven 6-beat cinematic and review arcs",
        "Pre-flight rule linter blocks retired personas, off-brand terms, and duplicate hooks"
      ],
      specTitle: "Input Contract",
      specs: [
        { k: "Schema Unit", v: "Brand + Cast + World" },
        { k: "Tested Arcs", v: "39 structures" },
        { k: "Anchor Cost", v: "0 cr Nano Banana 3" },
        { k: "RTL Support", v: "Native Arabic BiDi" }
      ]
    },
    {
      num: "Layer 02",
      tabName: "Engine Router",
      title: "Anchor-Locked Multi-Engine Router",
      summary: "Decouples creative scripts from any single video vendor. Jobs dispatch through a scored routing table weighing incremental cost, latency SLA, native WAV audio, and ArcFace identity cosine.",
      points: [
        "Google Flow Omni 1.2 (Veo-3) default lane for $0.00 incremental pool runs",
        "Automated fallback policy to Muse 2 when burst queues exceed SLA thresholds",
        "Queue backpressure via RabbitMQ/Redis workers with idempotent clip receipts"
      ],
      specTitle: "Routing Telemetry",
      specs: [
        { k: "Primary Engine", v: "Flow Omni 1.2" },
        { k: "Identity Floor", v: "≥ 0.98 cosine" },
        { k: "Audio Requirement", v: "Native WAV sync" },
        { k: "Async Queue", v: "RabbitMQ / Redis" }
      ]
    },
    {
      num: "Layer 03",
      tabName: "Pre-Workshop QA",
      title: "Automated Pre-Workshop Vision QA (~80% Filtered)",
      summary: "Runs deterministic multi-signal checks ahead of human creative directors so reviewers only inspect strong cuts instead of burning studio hours hunting lip-sync glitches or voice defects.",
      points: [
        "6 fail-closed gates: ArcFace, WhisperX, ocrmac, Light-ASD, DeepGaze III, PDQ",
        "Roughly 80% of raw defects quarantined automatically before workshop review",
        "Every flagged anomaly outputs exact millisecond timestamp markers for targeted repair"
      ],
      specTitle: "QA Gate Surface",
      specs: [
        { k: "Gate Codebase", v: "4,370L Python" },
        { k: "Defect Filter", v: "~80% pre-human" },
        { k: "Blind Audit", v: "92.64 / 100 SHIP" },
        { k: "Quarantine Log", v: "23 TTS blocked" }
      ]
    },
    {
      num: "Layer 04",
      tabName: "FastCut & Dual Output",
      title: "Timestamp-to-Rust Re-Edit (<6s) & Dual Format",
      summary: "Human director feedback converts directly into timestamped edit deltas compiled by Rust FastCut in under 6 seconds, emitting both 16:9 cinema masters and 9:16 social cuts with intact Arabic RTL/BiDi captions.",
      points: [
        "Single edit manifest renders 16:9 cinema horizontal + 9:16 vertical cuts",
        "Native Arabic cursive ligatures and BiDi isolation for mixed Arabic/Latin scripts",
        "Sub-6s Rust + libass + FFmpeg GPU turnaround enables real-time live review sessions"
      ],
      specTitle: "Delivery Spec",
      specs: [
        { k: "Re-Edit Latency", v: "5.58s avg (<6s)" },
        { k: "Output Ratios", v: "16:9 + 9:16" },
        { k: "Script Direction", v: "RTL/BiDi + LTR" },
        { k: "Codec Target", v: "H.264 +faststart" }
      ]
    }
  ]
};
