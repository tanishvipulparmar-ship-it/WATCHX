/* ==========================================================================
   TRAVELTEC GMT — SCROLL-DRIVEN CANVAS ENGINE & INTERACTIVE EXPERIENCES
   ========================================================================== */

(() => {
  "use strict";

  const TOTAL_FRAMES = 96;
  const FRAME_PATH = (i) => `assets/frames/frame_${String(i + 1).padStart(3, "0")}.webp`;

  // Exact horological components mapped in source video coordinates (u, v) on exploded frame ~58
  const COMPONENTS = [
    {
      num: "01",
      short: "Sapphire Crystal",
      title: "Domed Sapphire Crystal",
      badge: "LAYER 01 · OPTICS",
      metric: "DUAL-SIDE AR",
      spec: "MOHS 9 · DOMED",
      desc: "Precision-ground curved sapphire crystal treated with double-sided anti-reflective coating for uncompromising clarity across all three time zones.",
      u: 0.032,
      v: 0.25,
      below: false,
      band: { left: 0.2, width: 7.2 },
      details: [
        ["MATERIAL", "Synthetic Sapphire"],
        ["TREATMENT", "Dual Anti-Reflective"],
        ["PROFILE", "Domed Contour"],
      ],
    },
    {
      num: "02",
      short: "24H GMT Bezel",
      title: "24-Hour GMT Bezel & Flange",
      badge: "LAYER 02 · TIMEZONE RING",
      metric: "EAST / WEST",
      spec: "24H BIDIRECTIONAL",
      desc: "High-contrast anodized 24-hour GMT scale paired with a patented internal flange ring that rotates smoothly forward or backward in one-hour jumps.",
      u: 0.125,
      v: 0.21,
      below: false,
      band: { left: 7.5, width: 11.5 },
      details: [
        ["SCALE", "24-Hour Engraved"],
        ["CONTROL", "10H Monopusher"],
        ["DIRECTION", "Bidirectional Jump"],
      ],
    },
    {
      num: "03",
      short: "Azure Dial",
      title: "Azure Chronograph Dial",
      badge: "LAYER 03 · FACEPLATE",
      metric: "TRIPLE REGISTER",
      spec: "SUNRAY AZURE",
      desc: "Electric azure sunray dial framed by recessed matte-black chronograph sub-dials, luminous indices, and a synchronized date aperture at 4:30.",
      u: 0.246,
      v: 0.72,
      below: true,
      band: { left: 19.2, width: 12.8 },
      details: [
        ["FINISH", "Electric Azure Sunray"],
        ["COUNTERS", "12h · 30m · Seconds"],
        ["APERTURE", "Date at 4:30"],
      ],
    },
    {
      num: "04",
      short: "Date Wheel",
      title: "Synchronized Date Ring",
      badge: "LAYER 04 · INDICATION",
      metric: "AUTO-SYNC",
      spec: "DUAL-DIRECTION",
      desc: "Skeletonized numeric date ring engineered to jump automatically forward or backward whenever the local hour hand crosses midnight.",
      u: 0.352,
      v: 0.27,
      below: false,
      band: { left: 31.8, width: 8.6 },
      details: [
        ["MECHANISM", "Quick-Jump Cam"],
        ["LINKAGE", "Local Hour Driven"],
        ["DISPLAY", "High-Contrast Print"],
      ],
    },
    {
      num: "05",
      short: "CFB 1901.1",
      title: "Automatic Chronograph Movement",
      badge: "LAYER 05 · CALIBRE",
      metric: "COSC CHRONOMETER",
      spec: "28.6 MM × 7.3 MM",
      desc: "COSC-certified Caliber CFB 1901.1 housing 39 ruby jewels, beating at 28,800 vph (4 Hz) with a 42-hour power reserve and integrated GMT switching module.",
      u: 0.486,
      v: 0.22,
      below: false,
      band: { left: 40.0, width: 17.8 },
      details: [
        ["CALIBRE", "CFB 1901.1 Automatic"],
        ["FREQUENCY", "28,800 vph · 4 Hz"],
        ["RESERVE", "42 Hours · 39 Jewels"],
      ],
    },
    {
      num: "06",
      short: "Steel Case",
      title: "46.6 mm Stainless Steel Case",
      badge: "LAYER 06 · CHASSIS",
      metric: "5 ATM RATED",
      spec: "Ø 46.6 × 15.5 MM",
      desc: "Architectural 316L stainless steel mid-case combining satin-brushed flanks, chamfered lugs, and a lateral sapphire window viewing the GMT gear train.",
      u: 0.658,
      v: 0.21,
      below: false,
      band: { left: 57.5, width: 16.5 },
      details: [
        ["ALLOY", "316L Stainless Steel"],
        ["DIMENSIONS", "46.6 mm × 15.5 mm"],
        ["SEALING", "50 m / 5 ATM"],
      ],
    },
    {
      num: "07",
      short: "Crown & Pushers",
      title: "Azure Crown & Twin Pushers",
      badge: "LAYER 07 · CONTROLS",
      metric: "SCREW-DOWN",
      spec: "VORTEX INLAY",
      desc: "Precision-machined screw-down crown accented with an azure medallion inlay, flanked by sculpted start/stop and reset chronograph pushers.",
      u: 0.798,
      v: 0.62,
      below: true,
      band: { left: 73.5, width: 10.5 },
      details: [
        ["CROWN", "Screw-Down + Inlay"],
        ["PUSHERS", "Contoured Steel Pair"],
        ["FEEL", "Tactile Crisp Actuation"],
      ],
    },
    {
      num: "08",
      short: "Rubber Strap",
      title: "Vulcanized Strap & Clasp",
      badge: "LAYER 08 · ERGONOMICS",
      metric: "FOLDING CLASP",
      spec: "CONTRAST STITCH",
      desc: "Custom-molded azure vulcanized rubber strap embossed with TravelTec signature relief, contrast steel stitching, and a brushed deployant clasp.",
      u: 0.935,
      v: 0.50,
      below: true,
      band: { left: 83.2, width: 16.5 },
      details: [
        ["STRAP", "Vulcanized Azure Rubber"],
        ["DETAIL", "Contrast Steel Stitching"],
        ["BUCKLE", "Brushed Folding Clasp"],
      ],
    },
  ];

  // ========================================================================
  // DOM REFERENCES
  // ========================================================================
  const preloader = document.getElementById("preloader");
  const preloaderBar = document.getElementById("preloader-bar");
  const preloaderPct = document.getElementById("preloader-pct");
  const preloaderRing = document.getElementById("preloader-ring");
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const stage = document.getElementById("experience");
  const canvas = document.getElementById("watch-canvas");
  const ctx = canvas.getContext("2d", { alpha: false });
  const railProgress = document.getElementById("rail-progress");
  const railDots = Array.from(document.querySelectorAll(".rail-dot"));
  const frameReadout = document.getElementById("frame-readout");
  const scrollCue = document.getElementById("scroll-cue");
  const storyBeats = Array.from(document.querySelectorAll(".story-beat"));

  const autoplayBtn = document.getElementById("autoplay-btn");
  const autoplayLabel = document.getElementById("autoplay-label");
  const iconPlay = document.getElementById("icon-play");
  const iconPause = document.getElementById("icon-pause");

  const hotspotLayer = document.getElementById("hotspot-layer");
  const readoutNum = document.getElementById("readout-num");
  const readoutTitle = document.getElementById("readout-title");
  const readoutDesc = document.getElementById("readout-desc");
  const readoutSpec = document.getElementById("readout-spec");

  // ========================================================================
  // FRAME PRELOADER (Priority sparse frames first -> instant scrubbing)
  // ========================================================================
  const frames = new Array(TOTAL_FRAMES).fill(null);
  const loaded = new Array(TOTAL_FRAMES).fill(false);
  let loadedCount = 0;
  let preloaderDismissed = false;
  const RING_CIRCUMFERENCE = 2 * Math.PI * 20;

  function updatePreloaderUI() {
    const pct = Math.min(100, Math.round((loadedCount / TOTAL_FRAMES) * 100));
    preloaderBar.style.width = `${pct}%`;
    preloaderPct.textContent = `${pct}%`;
    preloaderRing.style.strokeDashoffset = String(RING_CIRCUMFERENCE * (1 - pct / 100));
  }

  function dismissPreloader() {
    if (preloaderDismissed) return;
    preloaderDismissed = true;
    preloader.classList.add("done");
  }

  function loadFrame(index) {
    return new Promise((resolve) => {
      if (loaded[index]) {
        resolve(frames[index]);
        return;
      }
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        frames[index] = img;
        loaded[index] = true;
        loadedCount += 1;
        updatePreloaderUI();
        if (index === 0) {
          drawFrame(0);
        }
        resolve(img);
      };
      img.onerror = () => {
        loadedCount += 1;
        updatePreloaderUI();
        resolve(null);
      };
      img.src = FRAME_PATH(index);
    });
  }

  async function startPreloading() {
    // Load frame 0 + key anchors across the sequence first so scrubbing is immediately fluid
    const priorityIndices = [0, 12, 24, 36, 48, 57, 68, 80, 95];
    const safetyTimer = setTimeout(dismissPreloader, 2600);

    await Promise.all(priorityIndices.map(loadFrame));
    clearTimeout(safetyTimer);
    drawFrame(getClosestLoadedIndex(currentFrameIndex));
    dismissPreloader();

    // Stream remaining frames silently in parallel batches of 8
    const remaining = [];
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      if (!loaded[i]) remaining.push(i);
    }
    const BATCH = 8;
    for (let i = 0; i < remaining.length; i += BATCH) {
      const slice = remaining.slice(i, i + BATCH);
      await Promise.all(slice.map(loadFrame));
    }
  }

  function getClosestLoadedIndex(target) {
    if (loaded[target] && frames[target]) return target;
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      if (target - offset >= 0 && loaded[target - offset] && frames[target - offset]) {
        return target - offset;
      }
      if (target + offset < TOTAL_FRAMES && loaded[target + offset] && frames[target + offset]) {
        return target + offset;
      }
    }
    return 0;
  }

  // ========================================================================
  // CANVAS SIZING & COORDINATE PROJECTION
  // ========================================================================
  let canvasW = 0;
  let canvasH = 0;
  let drawRect = { x: 0, y: 0, w: 1280, h: 720 };
  let lastDrawnIndex = -1;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasW = window.innerWidth;
    canvasH = window.innerHeight;
    canvas.width = Math.round(canvasW * dpr);
    canvas.height = Math.round(canvasH * dpr);
    canvas.style.width = `${canvasW}px`;
    canvas.style.height = `${canvasH}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lastDrawnIndex = -1;
    drawFrame(getClosestLoadedIndex(currentFrameIndex));
    positionHotspots();
  }

  function drawFrame(index) {
    const img = frames[index];
    if (!img || !img.naturalWidth) return;

    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    // Smart contain scaling guarantees the full exploded watch (edge-to-edge crystal to strap)
    // is never clipped on any aspect ratio, while matching 16:9 screens edge-to-edge
    const scaleContain = Math.min(canvasW / iw, canvasH / ih);
    const scaleCover = Math.max(canvasW / iw, canvasH / ih);
    const aspect = canvasW / canvasH;
    const frameAspect = iw / ih;
    // Gently allow tiny fill zoom only when viewport is very close to 16:9
    const useScale =
      Math.abs(aspect - frameAspect) < 0.14 ? Math.min(scaleCover, scaleContain * 1.03) : scaleContain;

    const w = iw * useScale;
    const h = ih * useScale;
    const x = (canvasW - w) / 2;
    const y = (canvasH - h) / 2;
    drawRect = { x, y, w, h };

    // Obsidian base fill behind any letterbox edges on ultra-tall / ultra-wide displays
    const bgGrad = ctx.createRadialGradient(
      canvasW * 0.5,
      canvasH * 0.5,
      Math.min(canvasW, canvasH) * 0.08,
      canvasW * 0.5,
      canvasH * 0.5,
      Math.max(canvasW, canvasH) * 0.72
    );
    bgGrad.addColorStop(0, "#04162b");
    bgGrad.addColorStop(0.65, "#020812");
    bgGrad.addColorStop(1, "#010409");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, canvasW, canvasH);

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, x, y, w, h);
    lastDrawnIndex = index;
    positionHotspots();
  }

  // ========================================================================
  // EXPLODED VIEW HOTSPOTS (Locked precisely to rendered canvas frame)
  // ========================================================================
  const hotspotButtons = [];
  let activeHotspotIndex = 4; // Default highlight: Caliber CFB 1901.1

  function buildHotspots() {
    COMPONENTS.forEach((comp, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const edgeClass = idx === 0 ? " label-left" : idx === COMPONENTS.length - 1 ? " label-right" : "";
      btn.className = `hotspot-pin${comp.below ? " label-below" : ""}${edgeClass}${
        idx === activeHotspotIndex ? " active" : ""
      }`;
      btn.setAttribute("aria-label", `${comp.num}: ${comp.title}`);
      btn.innerHTML = `<span class="hotspot-num">${comp.num}</span><span class="hotspot-label">${comp.short}</span>`;

      const select = () => {
        activeHotspotIndex = idx;
        hotspotButtons.forEach((b, i) => b.classList.toggle("active", i === idx));
        readoutNum.textContent = `${comp.num} / 08`;
        readoutTitle.textContent = comp.title;
        readoutDesc.textContent = comp.desc;
        readoutSpec.textContent = comp.spec;
      };

      btn.addEventListener("mouseenter", select);
      btn.addEventListener("click", select);
      hotspotLayer.appendChild(btn);
      hotspotButtons.push(btn);
    });
  }

  function positionHotspots() {
    COMPONENTS.forEach((comp, idx) => {
      const btn = hotspotButtons[idx];
      if (!btn) return;
      const px = drawRect.x + comp.u * drawRect.w;
      const py = drawRect.y + comp.v * drawRect.h;
      btn.style.left = `${px}px`;
      btn.style.top = `${py}px`;
    });
  }

  // ========================================================================
  // SCROLL PROGRESS, LERP SCRUBBING & STORY BEATS
  // ========================================================================
  let targetProgress = 0;
  let currentProgress = 0;
  let currentFrameIndex = 0;
  let rafId = null;

  // Auto-Scrub playback state
  let isAutoPlaying = false;
  let autoLastTs = 0;

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function computeStageProgress() {
    const rect = stage.getBoundingClientRect();
    const scrollable = stage.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return 0;
    return clamp01(-rect.top / scrollable);
  }

  function updateBeats(progress) {
    const fadeMargin = 0.045;
    storyBeats.forEach((beat) => {
      const start = parseFloat(beat.dataset.start);
      const end = parseFloat(beat.dataset.end);

      let alpha = 0;
      if (progress >= start && progress <= end) {
        if (start === 0 && progress < fadeMargin) {
          alpha = 1;
        } else if (end > 1 && progress > 1 - fadeMargin) {
          alpha = 1;
        } else {
          const inFade = clamp01((progress - start) / fadeMargin);
          const outFade = clamp01((end - progress) / fadeMargin);
          alpha = Math.min(inFade, outFade);
        }
      }

      const translateY = (1 - alpha) * 18;
      beat.style.opacity = alpha.toFixed(3);
      beat.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
      beat.style.visibility = alpha > 0.02 ? "visible" : "hidden";
      beat.classList.toggle("interactive", alpha > 0.35);
    });

    // Scroll cue fades away right after scrolling begins
    scrollCue.style.opacity = progress < 0.03 ? "1" : "0";

    // Right-side chapter progress rail
    railProgress.style.height = `${(progress * 100).toFixed(2)}%`;
    const chapterRanges = [
      [0.0, 0.21],
      [0.21, 0.44],
      [0.44, 0.71],
      [0.71, 0.89],
      [0.89, 1.01],
    ];
    railDots.forEach((dot, i) => {
      const [a, b] = chapterRanges[i];
      dot.classList.toggle("active", progress >= a && progress < b);
    });
  }

  function tick(ts) {
    if (isAutoPlaying) {
      if (!autoLastTs) autoLastTs = ts;
      const dt = (ts - autoLastTs) / 1000;
      autoLastTs = ts;
      const scrollable = stage.offsetHeight - window.innerHeight;
      const speed = 0.085; // ~11.7s full cinematic sweep
      const next = targetProgress + speed * dt;
      if (next >= 1) {
        setAutoPlay(false);
        window.scrollTo({ top: scrollable, behavior: "instant" });
      } else {
        window.scrollTo({ top: next * scrollable, behavior: "instant" });
        targetProgress = next;
      }
    } else {
      autoLastTs = 0;
    }

    const diff = targetProgress - currentProgress;
    if (Math.abs(diff) > 0.00035) {
      currentProgress += diff * 0.14;
    } else {
      currentProgress = targetProgress;
    }

    const idx = Math.round(currentProgress * (TOTAL_FRAMES - 1));
    currentFrameIndex = idx;

    const bestIdx = getClosestLoadedIndex(idx);
    if (bestIdx !== lastDrawnIndex) {
      drawFrame(bestIdx);
    }

    frameReadout.textContent = `FRAME ${String(idx + 1).padStart(3, "0")} / ${String(TOTAL_FRAMES).padStart(3, "0")}`;
    updateBeats(currentProgress);

    if (isAutoPlaying || Math.abs(targetProgress - currentProgress) > 0.00035) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function requestTick() {
    if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function setAutoPlay(enabled) {
    isAutoPlaying = enabled;
    autoplayBtn.setAttribute("aria-pressed", String(enabled));
    autoplayLabel.textContent = enabled ? "Pause" : "Auto-Scrub";
    iconPlay.hidden = enabled;
    iconPause.hidden = !enabled;
    if (enabled) {
      if (computeStageProgress() > 0.98) {
        window.scrollTo({ top: 0, behavior: "instant" });
        targetProgress = 0;
        currentProgress = 0;
      }
      autoLastTs = 0;
      requestTick();
    }
  }

  function onScroll() {
    const scrollY = window.scrollY;
    header.classList.toggle("scrolled", scrollY > 40);
    targetProgress = computeStageProgress();
    requestTick();
    updateActiveNav();
  }

  function scrollToStageProgress(p) {
    setAutoPlay(false);
    const scrollable = stage.offsetHeight - window.innerHeight;
    const stageTop = stage.offsetTop;
    window.scrollTo({ top: stageTop + p * scrollable, behavior: "smooth" });
  }

  // Cancel autoplay immediately on manual user interaction
  ["wheel", "touchstart", "mousedown", "keydown"].forEach((ev) => {
    window.addEventListener(
      ev,
      (e) => {
        if (isAutoPlaying && !autoplayBtn.contains(e.target)) {
          setAutoPlay(false);
        }
      },
      { passive: true }
    );
  });

  autoplayBtn.addEventListener("click", () => {
    setAutoPlay(!isAutoPlaying);
  });

  railDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      scrollToStageProgress(parseFloat(dot.dataset.progress));
    });
  });

  document.querySelectorAll("[data-scroll-to]").forEach((el) => {
    el.addEventListener("click", () => {
      scrollToStageProgress(parseFloat(el.dataset.scrollTo));
    });
  });

  // ========================================================================
  // SECTION NAV HIGHLIGHT & REVEAL OBSERVER
  // ========================================================================
  const sections = ["experience", "anatomy", "caliber", "specifications"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateActiveNav() {
    const pivot = window.scrollY + window.innerHeight * 0.35;
    let activeId = "experience";
    for (const sec of sections) {
      if (pivot >= sec.offsetTop) activeId = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  // ========================================================================
  // SECTION 02: INTERACTIVE ANATOMY LAYER TABS
  // ========================================================================
  const anatomyTabs = Array.from(document.querySelectorAll(".anatomy-tab"));
  const anatomyMarker = document.getElementById("anatomy-focus-marker");
  const layerBadge = document.getElementById("layer-badge");
  const layerMetric = document.getElementById("layer-metric");
  const layerTitle = document.getElementById("layer-title");
  const layerDesc = document.getElementById("layer-desc");
  const layerSpecs = document.getElementById("layer-specs");

  function selectAnatomyLayer(idx) {
    const comp = COMPONENTS[idx];
    if (!comp) return;
    anatomyTabs.forEach((tab, i) => {
      const isActive = i === idx;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });
    anatomyMarker.style.left = `${comp.band.left}%`;
    anatomyMarker.style.width = `${comp.band.width}%`;
    layerBadge.textContent = comp.badge;
    layerMetric.textContent = comp.metric;
    layerTitle.textContent = comp.title;
    layerDesc.textContent = comp.desc;
    layerSpecs.innerHTML = comp.details
      .map(([k, v]) => `<div><span class="mono">${k}</span><strong>${v}</strong></div>`)
      .join("");
  }

  anatomyTabs.forEach((tab) => {
    tab.addEventListener("click", () => selectAnatomyLayer(parseInt(tab.dataset.layer, 10)));
  });

  // ========================================================================
  // SECTION 03: INTERACTIVE 3-TIME-ZONE GMT FLANGE SIMULATOR
  // ========================================================================
  const CITIES = {
    "-12": "Baker Island",
    "-11": "Pago Pago",
    "-10": "Honolulu",
    "-9": "Anchorage",
    "-8": "Los Angeles",
    "-7": "Denver",
    "-6": "Chicago",
    "-5": "New York",
    "-4": "Halifax",
    "-3": "São Paulo",
    "-2": "South Georgia",
    "-1": "Azores",
    "0": "London / UTC",
    "1": "Luzern / CET",
    "2": "Athens / EET",
    "3": "Dubai -1 / MSK",
    "4": "Dubai / GST",
    "5": "Karachi / PKT",
    "6": "Dhaka / BST",
    "7": "Bangkok / ICT",
    "8": "Singapore / SGT",
    "9": "Tokyo / JST",
    "10": "Sydney / AEST",
    "11": "Noumea / NCT",
    "12": "Auckland / NZST",
  };

  let gmtOffset = 2;
  const simRing = document.getElementById("sim-ring");
  const simZoneLabel = document.getElementById("sim-zone-label");
  const simFlangeTime = document.getElementById("sim-flange-time");
  const clockLocal = document.getElementById("clock-local");
  const clockHome = document.getElementById("clock-home");
  const clockTz3 = document.getElementById("clock-tz3");
  const clockTz3City = document.getElementById("clock-tz3-city");
  const btnWest = document.getElementById("btn-west");
  const btnEast = document.getElementById("btn-east");

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function formatOffset(offset) {
    const sign = offset >= 0 ? "+" : "-";
    return `GMT ${sign}${pad2(Math.abs(offset))}:00`;
  }

  function updateSimulatorClocks() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;

    const getTimeStr = (offsetHours, showSec = true) => {
      const d = new Date(utcMs + offsetHours * 3600000);
      const base = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
      return showSec ? `${base}:${pad2(d.getSeconds())}` : base;
    };

    clockLocal.textContent = getTimeStr(1); // Luzern CET
    clockHome.textContent = getTimeStr(5.5); // Mumbai IST
    clockTz3.textContent = getTimeStr(gmtOffset);
    simFlangeTime.textContent = getTimeStr(gmtOffset, false);

    const cityName = CITIES[String(gmtOffset)] || "Meridian";
    clockTz3City.textContent = cityName;
    simZoneLabel.textContent = `${formatOffset(gmtOffset)} · ${cityName.toUpperCase()}`;

    // Each hour shifts the 24-hour flange by 15 degrees
    simRing.style.transform = `rotate(${-gmtOffset * 15}deg)`;
  }

  btnWest.addEventListener("click", () => {
    gmtOffset = gmtOffset <= -12 ? 12 : gmtOffset - 1;
    updateSimulatorClocks();
  });

  btnEast.addEventListener("click", () => {
    gmtOffset = gmtOffset >= 12 ? -12 : gmtOffset + 1;
    updateSimulatorClocks();
  });

  // ========================================================================
  // PRIVATE INQUIRY MODAL
  // ========================================================================
  const modal = document.getElementById("inquiry-modal");
  const formView = document.getElementById("modal-form-view");
  const successView = document.getElementById("modal-success-view");
  const form = document.getElementById("inquiry-form");
  const successBoutique = document.getElementById("success-boutique");

  function openModal() {
    formView.hidden = false;
    successView.hidden = true;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", openModal);
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    successBoutique.textContent = data.get("boutique") || "Zurich";
    formView.hidden = true;
    successView.hidden = false;
    form.reset();
  });

  // ========================================================================
  // INIT
  // ========================================================================
  buildHotspots();
  selectAnatomyLayer(0);
  resizeCanvas();
  updateBeats(0);
  updateSimulatorClocks();
  setInterval(updateSimulatorClocks, 1000);

  window.addEventListener("resize", resizeCanvas, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });

  startPreloading();
})();
