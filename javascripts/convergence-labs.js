/**
 * ADVANCED ANALYSIS — Convergence Simulation Workbench
 * Strictly accurate mathematical & anatomical solvers for UPSC Civil Services & Earth Sciences:
 *  1. South Asia Monsoon Isobars, Elevation-Adjusted Thermal Field & Coriolis Wind (Natural Earth 110m + Marching Squares)
 *  2. Ikeda–Parker–Sawai (1981) & Howard–Knutson (1984) 2D Curvilinear River Meander & Oxbow Cutoff Solver
 *  3. Paleoanthropological Lateral Craniometry & Pelvic-Femoral Bicondylar Valgus Workbench (SVG Anatomical Plates)
 *  4. Interactive Demographic Transition & Dependency Dividend Pyramid
 */
(function () {
  'use strict';

  const SIM = {
    mode: 'globe',
    globe: null,
    rafId: null,
    landGeoJSON: null,
    landPromise: null
  };

  /* --------------------------------------------------------------------------
     Shared Natural Earth Loader
     -------------------------------------------------------------------------- */
  function loadNaturalEarth() {
    if (window.__aa_cachedLandGeoJSON) {
      SIM.landGeoJSON = window.__aa_cachedLandGeoJSON;
      return Promise.resolve(SIM.landGeoJSON);
    }
    if (SIM.landGeoJSON) return Promise.resolve(SIM.landGeoJSON);
    if (SIM.landPromise) return SIM.landPromise;

    const candidates = window.location.pathname.includes('/Code0/')
      ? ['/Code0/assets/data/ne_110m_land.json', 'assets/data/ne_110m_land.json']
      : ['assets/data/ne_110m_land.json', '/assets/data/ne_110m_land.json'];

    SIM.landPromise = (async () => {
      for (const url of candidates) {
        try {
          const r = await fetch(url);
          if (r.ok) {
            SIM.landGeoJSON = await r.json();
            window.__aa_cachedLandGeoJSON = SIM.landGeoJSON;
            return SIM.landGeoJSON;
          }
        } catch (e) {}
      }
      return null;
    })();
    return SIM.landPromise;
  }

  function themePalette() {
    const isLight = document.body.getAttribute('data-md-color-scheme') === 'default';
    return {
      isLight,
      bg: isLight ? '#f4f7fa' : '#0b111b',
      panel: isLight ? '#ffffff' : '#121c2a',
      border: isLight ? '#cbd5e1' : '#2d3b4d',
      ink: isLight ? '#0f172a' : '#e2e8f0',
      muted: isLight ? '#475569' : '#94a3b8',
      accent: isLight ? '#0d7490' : '#4fc3e0',
      grid: isLight ? 'rgba(15, 23, 42, 0.08)' : 'rgba(148, 163, 184, 0.08)'
    };
  }

  /* ==========================================================================
     1. IKEDA–PARKER–SAWAI (1981) & HOWARD–KNUTSON (1984) RIVER MEANDER SOLVER
     ========================================================================== */
  const river = {
    nodes: [],
    oxbows: [],
    scars: [],
    tracers: [],
    Q: 180,          // Discharge m^3/s
    E: 1.5,          // Bank erodibility multiplier
    surge: 1.0,
    years: 0,
    lastCutoffYear: -10,
    paused: false,
    W_px: 22,
    W_m: 90,
    S0: 0.00075,     // Valley slope
    Cf: 0.012,
    uc: 0.85,        // Critical bank scour velocity m/s
    dsTarget: 7.5
  };

  function seedRiver() {
    river.nodes = [];
    river.oxbows = [];
    river.scars = [];
    river.tracers = [];
    river.years = 0;
    river.lastCutoffYear = -10;
    river.surge = 1.0;

    const xStart = 38, xEnd = 922, midY = 220;
    const count = 122;
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const x = xStart + t * (xEnd - xStart);
      // Balanced initial multi-bend alluvial wave across floodplain terraces
      const y = midY
        + 32 * Math.sin(t * Math.PI * 3.6)
        + 12 * Math.sin(t * Math.PI * 6.8 + 0.6);
      river.nodes.push({ x, y });
    }
    for (let k = 0; k < 70; k++) {
      river.tracers.push({ sFrac: Math.random(), lat: (Math.random() - 0.5) * 0.75 });
    }
  }

  function resamplePolyline(pts, dsTarget) {
    if (pts.length < 4) return pts;
    const cum = [0];
    for (let i = 1; i < pts.length; i++) {
      cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    }
    const total = cum[cum.length - 1];
    if (total < dsTarget * 4) return pts;
    const nNew = Math.min(340, Math.max(85, Math.round(total / dsTarget)));
    const out = [{ x: pts[0].x, y: pts[0].y }];
    let seg = 0;
    for (let k = 1; k < nNew - 1; k++) {
      const targetS = (k / (nNew - 1)) * total;
      while (seg < cum.length - 2 && cum[seg + 1] < targetS) seg++;
      const segLen = cum[seg + 1] - cum[seg];
      const f = segLen > 1e-6 ? (targetS - cum[seg]) / segLen : 0;
      out.push({
        x: pts[seg].x + (pts[seg + 1].x - pts[seg].x) * f,
        y: pts[seg].y + (pts[seg + 1].y - pts[seg].y) * f
      });
    }
    out.push({ x: pts[pts.length - 1].x, y: pts[pts.length - 1].y });
    return out;
  }

  function stepRiverPhysics(dtYears) {
    const pts = river.nodes;
    const n = pts.length;
    if (n < 12) return { H: 2.0, U: 1.0, sinuosity: 1.0 };

    let channelLen = 0;
    for (let i = 1; i < n; i++) {
      channelLen += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    }
    const valleyLen = Math.hypot(pts[n - 1].x - pts[0].x, pts[n - 1].y - pts[0].y) || 884;
    const sinuosity = Math.max(1.0, channelLen / valleyLen);

    // Manning open-channel hydraulics (MKS)
    const Q_eff = river.Q * river.surge;
    const W_m = 45 + 2.2 * Math.sqrt(Q_eff);
    river.W_m = W_m;
    const nRough = 0.03;
    const slope = river.S0 / sinuosity;
    const H = Math.pow((Q_eff * nRough) / (W_m * Math.sqrt(slope)), 0.6);
    const U = Q_eff / (W_m * H);

    // Pixel scaling: 1 px ≈ 4.2 m
    const pxToM = 4.2;
    const dsPx = channelLen / (n - 1);
    const dsM = dsPx * pxToM;
    const alphaM = (2 * river.Cf) / Math.max(0.4, H);
    const decay = Math.exp(-alphaM * dsM);

    // Compute unit tangents, outward normals, and signed geometric curvature
    const tx = new Float64Array(n);
    const ty = new Float64Array(n);
    const kappa = new Float64Array(n);

    for (let i = 0; i < n; i++) {
      const i0 = Math.max(0, i - 1);
      const i1 = Math.min(n - 1, i + 1);
      const dx = pts[i1].x - pts[i0].x;
      const dy = pts[i1].y - pts[i0].y;
      const len = Math.hypot(dx, dy) || 1;
      tx[i] = dx / len;
      ty[i] = dy / len;
    }

    for (let i = 1; i < n - 1; i++) {
      const v1x = pts[i].x - pts[i - 1].x, v1y = pts[i].y - pts[i - 1].y;
      const v2x = pts[i + 1].x - pts[i].x, v2y = pts[i + 1].y - pts[i].y;
      const l1 = Math.hypot(v1x, v1y) || 1, l2 = Math.hypot(v2x, v2y) || 1;
      const u1x = v1x / l1, u1y = v1y / l1;
      const u2x = v2x / l2, u2y = v2y / l2;
      // Positive kappa = bend arches upward (-y in canvas coords), outer cut-bank points along N = (ty, -tx)
      const cross = u1x * u2y - u1y * u2x;
      kappa[i] = cross / (0.5 * (l1 + l2));
    }

    // Howard & Knutson (1984) upstream curvature lag integral
    const kBar = new Float64Array(n);
    let num = 0, den = 0;
    for (let i = 1; i < n - 1; i++) {
      num = kappa[i] + decay * num;
      den = 1.0 + decay * den;
      kBar[i] = num / den;
    }

    // Displace along normal N = (ty, -tx) using exact Howard-Knutson (eL - dL) - (eR - dR) difference
    const nextPts = pts.map(p => ({ x: p.x, y: p.y }));
    const omega = -1.0, gamma = 2.5;
    const bEff = Math.max(48, W_m * 1.45);
    const maxStep = 0.85;
    const ucErode = Math.max(0.55, U * 0.86);
    const udSettle = Math.max(0.60, U * 1.04);

    // Gentle alluvial inlet wander triggers continuous downstream meander regeneration after cutoffs
    nextPts[1].y = 220 + Math.sin(river.years * 0.35) * 14;
    nextPts[2].y = 220 + Math.sin(river.years * 0.35 + 0.25) * 20;

    for (let i = 3; i < n - 3; i++) {
      const kScale = (omega * kappa[i] + gamma * kBar[i]) / pxToM;
      const A = Math.max(-0.85, Math.min(0.85, bEff * kScale));

      // Smooth bank velocities uL (+N outer on UP bend) and uR (-N outer on DOWN bend)
      const uL = U * (1.0 + A);
      const uR = U * (1.0 - A);

      const eL = Math.max(0, Math.pow(uL / ucErode, 2) - 1.0);
      const eR = Math.max(0, Math.pow(uR / ucErode, 2) - 1.0);
      const dL = 0.45 * Math.max(0, 1.0 - Math.pow(uL / udSettle, 2));
      const dR = 0.45 * Math.max(0, 1.0 - Math.pow(uR / udSettle, 2));

      // Continuous smoothed centerline displacement with zero discontinuity at A=0
      let mig = river.E * ((eL - dL) - (eR - dR)) * 0.42 * dtYears;
      mig = Math.max(-maxStep, Math.min(maxStep, mig));

      const nx = ty[i], ny = -tx[i];
      let targetX = pts[i].x + nx * mig;
      let targetY = pts[i].y + ny * mig;

      // Soft valley bluff containment keeping bends inside floodplain
      if (targetY < 58) targetY = 58 + (targetY - 58) * 0.22;
      if (targetY > 382) targetY = 382 + (targetY - 382) * 0.22;
      if (targetX < 32) targetX = 32;
      if (targetX > 928) targetX = 928;

      const lapX = 0.5 * (pts[i - 1].x + pts[i + 1].x) - pts[i].x;
      const lapY = 0.5 * (pts[i - 1].y + pts[i + 1].y) - pts[i].y;
      nextPts[i].x = targetX + lapX * 0.16;
      nextPts[i].y = targetY + lapY * 0.16;
    }

    // Topological neck cutoff & oxbow lake formation (cooldown avoids cascading simultaneous snaps)
    let cutOccurred = false;
    const minIndexSep = 20;
    const minLoopLen = river.W_px * 5.0;
    const neckCrit = river.W_px * 1.25;

    if (river.years - river.lastCutoffYear > 2.2) {
      for (let i = 6; i < n - minIndexSep - 6 && !cutOccurred; i++) {
        let arcLen = 0;
        for (let m = i + 1; m < i + minIndexSep; m++) {
          arcLen += Math.hypot(nextPts[m].x - nextPts[m - 1].x, nextPts[m].y - nextPts[m - 1].y);
        }
        for (let j = i + minIndexSep; j < n - 6; j++) {
          arcLen += Math.hypot(nextPts[j].x - nextPts[j - 1].x, nextPts[j].y - nextPts[j - 1].y);
          if (arcLen < minLoopLen) continue;
          const dist = Math.hypot(nextPts[i].x - nextPts[j].x, nextPts[i].y - nextPts[j].y);
          if (dist < neckCrit) {
            const oxbowLoop = nextPts.slice(i, j + 1).map(p => ({ x: p.x, y: p.y }));
            river.oxbows.push({ pts: oxbowLoop, age: 0 });
            if (river.oxbows.length > 6) river.oxbows.shift();
            const midPt = { x: 0.5 * (nextPts[i].x + nextPts[j].x), y: 0.5 * (nextPts[i].y + nextPts[j].y) };
            const spliced = nextPts.slice(0, i + 1);
            spliced.push(midPt);
            for (let k = j; k < nextPts.length; k++) spliced.push(nextPts[k]);
            river.nodes = resamplePolyline(spliced, river.dsTarget);
            river.lastCutoffYear = river.years;
            cutOccurred = true;
            break;
          }
        }
      }
    }

    if (!cutOccurred) {
      if (Math.floor(river.years * 2) % 8 === 0 && river.scars.length < 40) {
        if (Math.random() < 0.12) {
          river.scars.push(nextPts.filter((_, idx) => idx % 4 === 0));
          if (river.scars.length > 10) river.scars.shift();
        }
      }
      river.nodes = resamplePolyline(nextPts, river.dsTarget);
    }

    river.oxbows.forEach(o => { o.age += dtYears; });
    river.years += dtYears;
    return { H, U, sinuosity, kBar };
  }

  function setupRiverControls(wrap) {
    wrap.innerHTML = `
      <div class="lab-param-slider">
        <span>Discharge Q:</span>
        <input type="range" id="river-q" min="60" max="400" step="10" value="${river.Q}" style="width:92px;">
        <span id="river-q-val" style="color:var(--aa-accent-high);min-width:52px;">${river.Q} m³/s</span>
      </div>
      <div class="lab-param-slider">
        <span>Erodibility:</span>
        <input type="range" id="river-erode" min="0.5" max="3.0" step="0.1" value="${river.E}" style="width:82px;">
        <span id="river-e-val" style="color:var(--aa-accent-high);">${river.E.toFixed(1)}×</span>
      </div>
      <button type="button" class="lab-btn-small" id="btn-surge">⚡ Flood Surge</button>
      <button type="button" class="lab-btn-small" id="btn-river-pause">${river.paused ? '▶ Resume' : '⏸ Pause'}</button>
      <button type="button" class="lab-btn-small" id="btn-reset-river">↺ Reset Valley</button>
      <span id="river-metrics" style="font-family:var(--aa-font-mono);font-size:0.74rem;color:var(--aa-mint);font-weight:600;"></span>`;

    document.getElementById('river-q').oninput = (e) => {
      river.Q = parseInt(e.target.value, 10);
      document.getElementById('river-q-val').textContent = `${river.Q} m³/s`;
    };
    document.getElementById('river-erode').oninput = (e) => {
      river.E = parseFloat(e.target.value);
      document.getElementById('river-e-val').textContent = `${river.E.toFixed(1)}×`;
    };
    document.getElementById('btn-surge').onclick = () => {
      river.surge = 2.6;
      setTimeout(() => { river.surge = 1.0; }, 2200);
    };
    document.getElementById('btn-river-pause').onclick = (e) => {
      river.paused = !river.paused;
      e.target.textContent = river.paused ? '▶ Resume' : '⏸ Pause';
    };
    document.getElementById('btn-reset-river').onclick = () => seedRiver();
  }

  function startRiverLoop(canvas) {
    if (!river.nodes.length) seedRiver();
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;

    function drawFrame() {
      if (SIM.mode !== 'river') return;
      const pal = themePalette();
      const metrics = river.paused ? stepRiverPhysics(0) : stepRiverPhysics(0.065);

      // Alluvial floodplain background
      ctx.fillStyle = pal.isLight ? '#eef3f0' : '#0b1219';
      ctx.fillRect(0, 0, W, H);

      // Floodplain subtle valley elevation grid
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      for (let y = 40; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
      for (let x = 60; x < W; x += 80) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }

      // Scroll-bar paleochannel scars (abandoned bank migration ridges)
      river.scars.forEach((scar, idx) => {
        if (scar.length < 2) return;
        ctx.strokeStyle = pal.isLight ? `rgba(180, 140, 85, ${0.10 + idx * 0.01})` : `rgba(217, 179, 118, ${0.05 + idx * 0.008})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(scar[0].x, scar[0].y);
        for (let i = 1; i < scar.length; i++) ctx.lineTo(scar[i].x, scar[i].y);
        ctx.stroke();
      });

      // Abandoned Oxbow Lakes (greenish-teal isolated crescent cutoffs with silt plugs)
      river.oxbows.forEach(ox => {
        const pts = ox.pts;
        if (pts.length < 3) return;
        const fade = Math.max(0.22, 0.85 - ox.age * 0.0012);
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        // Marsh / clay-plug bank perimeter
        ctx.strokeStyle = pal.isLight ? `rgba(120, 113, 108, ${fade * 0.45})` : `rgba(148, 163, 184, ${fade * 0.25})`;
        ctx.lineWidth = river.W_px * 1.15;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.stroke();

        // Stagnant emerald-teal oxbow lagoon
        ctx.strokeStyle = pal.isLight ? `rgba(13, 148, 136, ${fade * 0.65})` : `rgba(45, 212, 191, ${fade * 0.48})`;
        ctx.lineWidth = river.W_px * 0.62;
        ctx.stroke();
        ctx.restore();
      });

      const pts = river.nodes;
      if (pts.length > 2) {
        // Point bar sand deposition on inner bends (rendered as warm sand offset along inner side)
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.strokeStyle = pal.isLight ? 'rgba(217, 159, 67, 0.36)' : 'rgba(240, 196, 92, 0.22)';
        ctx.lineWidth = river.W_px * 1.38;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.stroke();

        // Outer cut-bank scarp channel wall
        ctx.strokeStyle = pal.isLight ? '#0e7490' : '#0f3c4c';
        ctx.lineWidth = river.W_px;
        ctx.stroke();

        // High-velocity thalweg water core
        ctx.strokeStyle = pal.isLight ? '#06b6d4' : '#38bdf8';
        ctx.lineWidth = river.W_px * 0.66;
        ctx.stroke();
        ctx.restore();

        // Surface flow & helical tracer particles
        ctx.fillStyle = pal.isLight ? '#ffffff' : '#e0f2fe';
        const stepSpeed = 0.0022 * Math.max(0.5, metrics.U);
        river.tracers.forEach(tr => {
          if (!river.paused) {
            tr.sFrac += stepSpeed;
            if (tr.sFrac >= 1) tr.sFrac = 0;
          }
          const idxF = tr.sFrac * (pts.length - 2);
          const i0 = Math.floor(idxF), frac = idxF - i0;
          const p0 = pts[i0], p1 = pts[i0 + 1];
          const dx = p1.x - p0.x, dy = p1.y - p0.y;
          const len = Math.hypot(dx, dy) || 1;
          const nx = dy / len, ny = -dx / len;
          const px = p0.x + dx * frac + nx * tr.lat * (river.W_px * 0.28);
          const py = p0.y + dy * frac + ny * tr.lat * (river.W_px * 0.28);
          ctx.beginPath();
          ctx.arc(px, py, 1.7, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      // Legend & Live Hydrodynamic Telemetry Box (auto-sized so text never overflows)
      ctx.save();
      const hdrTxt = `IKEDA-PARKER / HOWARD-KNUTSON SOLVER`;
      const statTxt = `Year ${river.years.toFixed(0)} | Sinuosity σ=${metrics.sinuosity.toFixed(2)} | U=${metrics.U.toFixed(2)} m/s | H=${metrics.H.toFixed(2)} m`;
      const legendTxt = `Yellow: Point Bar Accretion • Teal Loop: Oxbow Cutoff`;
      ctx.font = '500 10.5px "JetBrains Mono", monospace';
      const boxW = Math.ceil(Math.max(360, ctx.measureText(statTxt).width + 24, ctx.measureText(legendTxt).width + 24));
      ctx.fillStyle = pal.isLight ? 'rgba(255,255,255,0.9)' : 'rgba(13,20,30,0.88)';
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1;
      ctx.fillRect(16, 14, boxW, 62);
      ctx.strokeRect(16, 14, boxW, 62);
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.ink;
      ctx.fillText(hdrTxt, 26, 33);
      ctx.font = '500 10.5px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.muted;
      ctx.fillText(statTxt, 26, 52);
      ctx.fillStyle = pal.accent;
      ctx.fillText(legendTxt, 26, 67);
      ctx.restore();

      const mEl = document.getElementById('river-metrics');
      if (mEl) mEl.textContent = `σ = ${metrics.sinuosity.toFixed(2)} | Cutoffs: ${river.oxbows.length}`;

      SIM.rafId = requestAnimationFrame(drawFrame);
    }
    drawFrame();
  }

  /* ==========================================================================
     2. SOUTH ASIA MONSOON ISOBARS, SMOOTH THERMAL FLIR & CORIOLIS WIND
     ========================================================================== */
  const thermo = {
    scenario: 'monsoon', // 'monsoon' | 'winter' | 'cyclone'
    showFLIR: true,
    showIsobars: true,
    showWind: true,
    particles: [],
    hoverInfo: null,
    listenersBound: false,
    cachedRaster: null,
    cachedKey: '',
    rasterW: 192,
    rasterH: 108,
    mapRect: { x: 24, y: 16, w: 726, h: 408 }
  };

  function setupThermoControls(wrap) {
    wrap.innerHTML = `
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <button type="button" class="lab-btn-small ${thermo.scenario === 'monsoon' ? 'active' : ''}" onclick="setThermoScenario('monsoon')">☀️ June SW Monsoon</button>
        <button type="button" class="lab-btn-small ${thermo.scenario === 'winter' ? 'active' : ''}" onclick="setThermoScenario('winter')">❄️ Jan Western Disturbance</button>
        <button type="button" class="lab-btn-small ${thermo.scenario === 'cyclone' ? 'active' : ''}" onclick="setThermoScenario('cyclone')">🌀 Bay of Bengal Cyclone</button>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <button type="button" class="lab-btn-small ${thermo.showFLIR ? 'active' : ''}" onclick="toggleThermoLayer('showFLIR')">🌡️ Smooth FLIR</button>
        <button type="button" class="lab-btn-small ${thermo.showIsobars ? 'active' : ''}" onclick="toggleThermoLayer('showIsobars')">〰️ Isobars (hPa)</button>
        <button type="button" class="lab-btn-small ${thermo.showWind ? 'active' : ''}" onclick="toggleThermoLayer('showWind')">💨 Coriolis Wind</button>
      </div>`;
  }

  window.setThermoScenario = (s) => {
    thermo.scenario = s;
    thermo.cachedKey = '';
    const dyn = document.getElementById('lab-controls-dynamic');
    if (dyn) setupThermoControls(dyn);
  };
  window.toggleThermoLayer = (key) => {
    thermo[key] = !thermo[key];
    const dyn = document.getElementById('lab-controls-dynamic');
    if (dyn) setupThermoControls(dyn);
  };

  // Evaluate synoptic SLP P(hPa) & surface/lapse-corrected Temp T(°C) from Geographic Lon/Lat
  function evalSynopticField(lon, lat, scenario, tPhase, isLand) {
    // Himalayan / Tibetan plateau orographic elevation profile (m -> km)
    const distTibet = Math.hypot((lon - 86.5) / 10.5, (lat - 33.2) / 4.2);
    const elevKm = isLand === false ? 0 : 4.8 * Math.exp(-distTibet * distTibet * 1.45);
    const landFlag = isLand !== false;

    if (scenario === 'monsoon') {
      const dLow = Math.hypot((lon - 71.5) / 9.5, (lat - 28.2) / 6.2);
      const dTrough = Math.hypot((lon - 83) / 12, (lat - 24.8) / 4.5);
      const dRidge = Math.hypot((lon - 59) / 14, (lat - 5) / 8);
      const P = 1009 - 15.5 * Math.exp(-dLow * dLow) - 6.0 * Math.exp(-dTrough * dTrough) + 8.5 * Math.exp(-dRidge * dRidge);

      const dThar = Math.hypot((lon - 71) / 7.5, (lat - 27.2) / 5.5);
      const baseT = landFlag ? 33.2 + 10.5 * Math.exp(-dThar * dThar) : 27.5 - Math.max(0, 15 - lat) * 0.1;
      const T = baseT - elevKm * 5.8;
      return { P, T };
    }

    if (scenario === 'winter') {
      const wdLon = 73.5 + Math.sin(tPhase) * 2.2;
      const dHigh = Math.hypot((lon - 87) / 12, (lat - 35) / 7);
      const dWD = Math.hypot((lon - wdLon) / 6.2, (lat - 31) / 4.8);
      const P = 1014 + 10.5 * Math.exp(-dHigh * dHigh) - 9.5 * Math.exp(-dWD * dWD) - (25 - lat) * 0.25;

      const baseT = landFlag ? (27.5 - Math.max(0, lat - 8) * 0.72) : (27.5 - Math.max(0, lat - 8) * 0.22);
      const T = baseT - elevKm * 6.5 - (landFlag ? 3.5 * Math.exp(-dHigh * dHigh) : 0);
      return { P, T };
    }

    // Tropical Cyclone over Bay of Bengal (~972 hPa eye near 87.2°E, 15.8°N)
    const cycLon = 87.0 + Math.cos(tPhase * 0.7) * 0.6;
    const cycLat = 15.8 + Math.sin(tPhase * 0.7) * 0.5;
    const r = Math.hypot((lon - cycLon) * Math.cos(cycLat * Math.PI / 180), lat - cycLat);
    const P = 1011 - 39 * Math.exp(-(r * r) / 7.2);
    const warmPool = Math.exp(-(r * r) / 24) * 3.8;
    const baseT = landFlag ? 29.5 - Math.max(0, lat - 20) * 0.6 : 28.8 + warmPool;
    const T = baseT - elevKm * 6.2;
    return { P, T };
  }

  // Scientific Inferno-FLIR RGB LUT (-14°C .. +44°C)
  function flirColorLUT(tempC) {
    const u = Math.max(0, Math.min(1, (tempC + 14) / 58));
    let r, g, b;
    if (u < 0.25) {
      const k = u / 0.25;
      r = 16 + k * 42; g = 18 + k * 24; b = 68 + k * 84;
    } else if (u < 0.5) {
      const k = (u - 0.25) / 0.25;
      r = 58 + k * 118; g = 42 + k * 14; b = 152 - k * 34;
    } else if (u < 0.78) {
      const k = (u - 0.5) / 0.28;
      r = 176 + k * 70; g = 56 + k * 92; b = 118 - k * 98;
    } else {
      const k = (u - 0.78) / 0.22;
      r = 246 + k * 9; g = 148 + k * 98; b = 20 + k * 145;
    }
    return [Math.round(r), Math.round(g), Math.round(b)];
  }

  // Marching Squares contour segments for scalar grid
  function drawIsobarContours(ctx, gridP, nx, ny, mapRect, level) {
    const dx = mapRect.w / (nx - 1);
    const dy = mapRect.h / (ny - 1);
    const segs = [];

    for (let j = 0; j < ny - 1; j++) {
      for (let i = 0; i < nx - 1; i++) {
        const v0 = gridP[j * nx + i];
        const v1 = gridP[j * nx + (i + 1)];
        const v2 = gridP[(j + 1) * nx + (i + 1)];
        const v3 = gridP[(j + 1) * nx + i];
        const b0 = v0 >= level ? 1 : 0;
        const b1 = v1 >= level ? 2 : 0;
        const b2 = v2 >= level ? 4 : 0;
        const b3 = v3 >= level ? 8 : 0;
        const idx = b0 | b1 | b2 | b3;
        if (idx === 0 || idx === 15) continue;

        const interp = (a, b) => (Math.abs(b - a) < 1e-6 ? 0.5 : (level - a) / (b - a));
        const x0 = mapRect.x + i * dx, y0 = mapRect.y + j * dy;
        const top = [x0 + interp(v0, v1) * dx, y0];
        const right = [x0 + dx, y0 + interp(v1, v2) * dy];
        const bottom = [x0 + interp(v3, v2) * dx, y0 + dy];
        const left = [x0, y0 + interp(v0, v3) * dy];

        const edges = [];
        if (idx === 1 || idx === 14) edges.push([left, top]);
        else if (idx === 2 || idx === 13) edges.push([top, right]);
        else if (idx === 3 || idx === 12) edges.push([left, right]);
        else if (idx === 4 || idx === 11) edges.push([right, bottom]);
        else if (idx === 5) { edges.push([left, top]); edges.push([right, bottom]); }
        else if (idx === 6 || idx === 9) edges.push([top, bottom]);
        else if (idx === 7 || idx === 8) edges.push([left, bottom]);
        else if (idx === 10) { edges.push([top, right]); edges.push([left, bottom]); }

        edges.forEach(([p, q]) => segs.push([p, q]));
      }
    }

    if (!segs.length) return null;
    ctx.beginPath();
    segs.forEach(([p, q]) => { ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); });
    ctx.stroke();
    return segs[Math.floor(segs.length * 0.45)][0];
  }

  function startThermoLoop(canvas) {
    loadNaturalEarth();
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;
    const mr = thermo.mapRect;

    const proj = typeof d3 !== 'undefined'
      ? d3.geoMercator().fitExtent([[mr.x + 6, mr.y + 6], [mr.x + mr.w - 6, mr.y + mr.h - 6]], {
          type: 'MultiPoint',
          coordinates: [[57, 4.5], [99, 38.5]]
        })
      : null;

    if (!thermo.particles.length) {
      thermo.particles = Array.from({ length: 165 }, () => ({
        x: mr.x + Math.random() * mr.w,
        y: mr.y + Math.random() * mr.h,
        age: Math.random() * 80
      }));
    }

    if (!thermo.listenersBound) {
      thermo.listenersBound = true;
      canvas.addEventListener('mousemove', (e) => {
        if (SIM.mode !== 'thermo' || !proj) return;
        const rect = canvas.getBoundingClientRect();
        const cx = (e.clientX - rect.left) * (W / rect.width);
        const cy = (e.clientY - rect.top) * (H / rect.height);
        if (cx >= mr.x && cx <= mr.x + mr.w && cy >= mr.y && cy <= mr.y + mr.h) {
          const [lon, lat] = proj.invert([cx, cy]);
          thermo.hoverInfo = { cx, cy, lon, lat };
        } else {
          thermo.hoverInfo = null;
        }
      });
      canvas.addEventListener('mouseleave', () => { thermo.hoverInfo = null; });
    }

    // Offscreen bilinear FLIR canvas + cached land/ocean mask
    const rasCanvas = document.createElement('canvas');
    rasCanvas.width = 210;
    rasCanvas.height = 118;
    const rasCtx = rasCanvas.getContext('2d');
    const rasImg = rasCtx.createImageData(rasCanvas.width, rasCanvas.height);

    let landMask = null;
    let maskReadyForGeo = false;

    function buildLandMask() {
      if (!SIM.landGeoJSON || !proj) return;
      const maskCanvas = document.createElement('canvas');
      maskCanvas.width = rasCanvas.width;
      maskCanvas.height = rasCanvas.height;
      const mCtx = maskCanvas.getContext('2d');
      mCtx.save();
      mCtx.scale(rasCanvas.width / mr.w, rasCanvas.height / mr.h);
      mCtx.translate(-mr.x, -mr.y);
      const pathMask = d3.geoPath(proj, mCtx);
      mCtx.beginPath();
      SIM.landGeoJSON.features.forEach(f => pathMask(f));
      mCtx.fillStyle = '#ffffff';
      mCtx.fill();
      mCtx.restore();
      const px = mCtx.getImageData(0, 0, rasCanvas.width, rasCanvas.height).data;
      landMask = new Uint8Array(rasCanvas.width * rasCanvas.height);
      for (let i = 0; i < landMask.length; i++) {
        landMask[i] = px[i * 4 + 3] > 64 ? 1 : 0;
      }
      maskReadyForGeo = true;
    }

    function drawFrame(now) {
      if (SIM.mode !== 'thermo') return;
      const pal = themePalette();
      const tPhase = now * 0.0008;

      if (SIM.landGeoJSON && !maskReadyForGeo) buildLandMask();

      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, W, H);

      ctx.save();
      ctx.beginPath();
      ctx.rect(mr.x, mr.y, mr.w, mr.h);
      ctx.clip();

      const nx = 68, ny = 38;
      const gridP = new Float32Array(nx * ny);
      if (proj) {
        for (let j = 0; j < ny; j++) {
          for (let i = 0; i < nx; i++) {
            const px = mr.x + (i / (nx - 1)) * mr.w;
            const py = mr.y + (j / (ny - 1)) * mr.h;
            const [lon, lat] = proj.invert([px, py]);
            gridP[j * nx + i] = evalSynopticField(lon, lat, thermo.scenario, tPhase, true).P;
          }
        }

        if (thermo.showFLIR) {
          const data = rasImg.data;
          const rw = rasCanvas.width, rh = rasCanvas.height;
          for (let py = 0; py < rh; py++) {
            const mapY = mr.y + (py / (rh - 1)) * mr.h;
            for (let px = 0; px < rw; px++) {
              const mapX = mr.x + (px / (rw - 1)) * mr.w;
              const [lon, lat] = proj.invert([mapX, mapY]);
              const isLand = landMask ? landMask[py * rw + px] === 1 : true;
              const { T } = evalSynopticField(lon, lat, thermo.scenario, tPhase, isLand);
              const [r, g, b] = flirColorLUT(T);
              const idx = (py * rw + px) * 4;
              data[idx] = r; data[idx + 1] = g; data[idx + 2] = b; data[idx + 3] = 228;
            }
          }
          rasCtx.putImageData(rasImg, 0, 0);
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(rasCanvas, mr.x, mr.y, mr.w, mr.h);
        } else {
          ctx.fillStyle = pal.isLight ? '#e2edf4' : '#0d1826';
          ctx.fillRect(mr.x, mr.y, mr.w, mr.h);
        }

        // Draw authentic Natural Earth coastlines & landmass border
        if (SIM.landGeoJSON) {
          const pathGen = d3.geoPath(proj, ctx);
          if (!thermo.showFLIR) {
            ctx.beginPath();
            SIM.landGeoJSON.features.forEach(f => pathGen(f));
            ctx.fillStyle = pal.isLight ? '#cbd5e1' : '#182536';
            ctx.fill();
          }
          ctx.beginPath();
          SIM.landGeoJSON.features.forEach(f => pathGen(f));
          ctx.strokeStyle = thermo.showFLIR ? 'rgba(255,255,255,0.68)' : pal.accent;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        // Draw Lat/Lon graticule
        const grat = d3.geoGraticule().step([10, 10])();
        ctx.beginPath();
        d3.geoPath(proj, ctx)(grat);
        ctx.strokeStyle = 'rgba(255,255,255,0.12)';
        ctx.lineWidth = 0.7;
        ctx.stroke();

        // Draw Marching-Squares Isobars
        if (thermo.showIsobars) {
          const levels = thermo.scenario === 'cyclone'
            ? [976, 982, 988, 994, 1000, 1004, 1008, 1012]
            : [994, 998, 1002, 1006, 1010, 1014, 1018, 1022];
          ctx.font = '700 10px "JetBrains Mono", monospace';
          levels.forEach(lv => {
            ctx.strokeStyle = lv <= 1002 ? 'rgba(251, 191, 36, 0.85)' : 'rgba(186, 230, 253, 0.75)';
            ctx.lineWidth = lv % 8 === 0 ? 1.8 : 1.05;
            const anchor = drawIsobarContours(ctx, gridP, nx, ny, mr, lv);
            if (anchor && anchor[0] > mr.x + 28 && anchor[0] < mr.x + mr.w - 48) {
              ctx.fillStyle = 'rgba(7, 11, 20, 0.75)';
              ctx.fillRect(anchor[0] - 2, anchor[1] - 9, 44, 13);
              ctx.fillStyle = lv <= 1002 ? '#fde68a' : '#e0f2fe';
              ctx.fillText(`${lv}`, anchor[0] + 2, anchor[1] + 1);
            }
          });
        }

        // Geostrophic + Surface Ekman Coriolis Wind Streamlines
        if (thermo.showWind) {
          ctx.lineWidth = 1.6;
          thermo.particles.forEach(p => {
            const [lon, lat] = proj.invert([p.x, p.y]);
            const eps = 0.35;
            const dPx = evalSynopticField(lon + eps, lat, thermo.scenario, tPhase).P - evalSynopticField(lon - eps, lat, thermo.scenario, tPhase).P;
            const dPy = evalSynopticField(lon, lat + eps, thermo.scenario, tPhase).P - evalSynopticField(lon, lat - eps, thermo.scenario, tPhase).P;
            // Northern Hemisphere Buys-Ballot geostrophic balance: u ∝ -dP/dlat, v ∝ +dP/dlon + cross-isobar inflow toward L
            const geoU = -dPy * 1.45;
            const geoV = dPx * 1.45;
            const ekmanU = -dPx * 0.42;
            const ekmanV = -dPy * 0.42;
            // screen y increases southward (+v is -lat)
            const vx = geoU + ekmanU;
            const vy = -(geoV + ekmanV);
            const spd = Math.hypot(vx, vy) || 0.001;
            const scale = Math.min(2.8, spd * 1.15);
            const nxP = p.x + (vx / spd) * scale;
            const nyP = p.y + (vy / spd) * scale;

            ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(nxP, nyP);
            ctx.stroke();

            p.x = nxP; p.y = nyP; p.age++;
            if (p.age > 75 || p.x < mr.x || p.x > mr.x + mr.w || p.y < mr.y || p.y > mr.y + mr.h) {
              p.x = mr.x + Math.random() * mr.w;
              p.y = mr.y + Math.random() * mr.h;
              p.age = 0;
            }
          });
        }

        // Key Geographic Markers (Shimla, Thar, Mumbai, Cyclone/Trough Centers)
        const markers = [
          { name: 'Shimla (31.1°N)', lon: 77.17, lat: 31.1, col: '#f0c45c' },
          { name: 'Thar Desert', lon: 71.0, lat: 27.0, col: '#fb7185' },
          { name: 'Mumbai', lon: 72.88, lat: 19.07, col: '#38bdf8' },
          { name: 'Bay of Bengal', lon: 87.5, lat: 15.8, col: '#5df0a8' }
        ];
        ctx.font = '600 10px "JetBrains Mono", monospace';
        markers.forEach(m => {
          const [mx, my] = proj([m.lon, m.lat]);
          ctx.fillStyle = m.col;
          ctx.beginPath(); ctx.arc(mx, my, 3.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(6, 10, 18, 0.72)';
          ctx.fillRect(mx + 6, my - 9, m.name.length * 6.2 + 6, 13);
          ctx.fillStyle = '#f8fafc';
          ctx.fillText(m.name, mx + 9, my + 1);
        });
      }
      ctx.restore();

      // Map frame border
      ctx.strokeStyle = pal.border;
      ctx.lineWidth = 1;
      ctx.strokeRect(mr.x, mr.y, mr.w, mr.h);

      // Right Meteorological Side Panel (Thermal Colorbar + Synoptic Diagnostics + Live Cursor Readout)
      const sx = mr.x + mr.w + 14;
      const sw = W - sx - 14;
      ctx.fillStyle = pal.panel;
      ctx.fillRect(sx, mr.y, sw, mr.h);
      ctx.strokeRect(sx, mr.y, sw, mr.h);

      ctx.font = '700 10.5px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.accent;
      ctx.fillText('SYNOPTIC READOUT', sx + 12, mr.y + 24);

      const scenLabel = thermo.scenario === 'monsoon' ? 'June SW Monsoon'
        : thermo.scenario === 'winter' ? 'Jan Western Dist.' : 'BoB Cyclone';
      ctx.font = '600 11px "Inter", sans-serif';
      ctx.fillStyle = pal.ink;
      ctx.fillText(scenLabel, sx + 12, mr.y + 44);

      // Vertical FLIR Temperature Colorbar (-14°C .. +44°C)
      const barX = sx + 14, barY = mr.y + 62, barW = 16, barH = 175;
      for (let k = 0; k < barH; k++) {
        const tempC = 44 - (k / barH) * 58;
        const [r, g, b] = flirColorLUT(tempC);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.fillRect(barX, barY + k, barW, 1);
      }
      ctx.strokeStyle = pal.border;
      ctx.strokeRect(barX, barY, barW, barH);
      ctx.font = '500 9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.muted;
      ['+44°C Thar', '+30°C Sea', '+16°C', ' 0°C Snow', '-14°C Tibet'].forEach((lbl, idx) => {
        ctx.fillText(lbl, barX + barW + 8, barY + 8 + idx * 41);
      });

      // Live Cursor Probe
      ctx.fillStyle = pal.ink;
      ctx.font = '700 10px "JetBrains Mono", monospace';
      ctx.fillText('CURSOR PROBE', sx + 12, mr.y + 272);
      if (thermo.hoverInfo) {
        const { lon, lat } = thermo.hoverInfo;
        const { P, T } = evalSynopticField(lon, lat, thermo.scenario, tPhase);
        ctx.font = '500 10.5px "JetBrains Mono", monospace';
        ctx.fillStyle = pal.accent;
        ctx.fillText(`${lat.toFixed(1)}°N, ${lon.toFixed(1)}°E`, sx + 12, mr.y + 292);
        ctx.fillStyle = pal.ink;
        ctx.fillText(`SLP : ${P.toFixed(1)} hPa`, sx + 12, mr.y + 312);
        ctx.fillText(`Temp: ${T.toFixed(1)} °C`, sx + 12, mr.y + 332);
      } else {
        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.fillStyle = pal.muted;
        ctx.fillText('Move pointer over map', sx + 12, mr.y + 292);
        ctx.fillText('to inspect P & T', sx + 12, mr.y + 308);
      }

      SIM.rafId = requestAnimationFrame(drawFrame);
    }
    SIM.rafId = requestAnimationFrame(drawFrame);
  }

  /* ==========================================================================
     3. ANTHROPOLOGY: ANATOMICAL CRANIAL & PELVIC-FEMORAL MORPHOMETRY (SVG)
     ========================================================================== */
  const homininTaxa = [
    {
      id: 'pan',
      name: 'Pan troglodytes (Baseline)',
      epoch: 'Extant Great Ape Baseline',
      cc: 390,
      facialAngle: 62,
      foramenAngle: 142,
      valgus: 1.5,
      browDepth: 15,
      vaultHeight: 62,
      progOffset: 44,
      chinOffset: -12,
      occipitalBun: 0,
      iliumHeight: 92,
      culture: 'Folivorous-Frugivorous Quadrupedal Knuckle-Walker',
      sites: 'Central / West Africa (Comparative Outgroup)'
    },
    {
      id: 'afarensis',
      name: 'Australopithecus afarensis',
      epoch: '3.9 – 2.9 Ma (Pliocene)',
      cc: 430,
      facialAngle: 70,
      foramenAngle: 112,
      valgus: 9.0,
      browDepth: 12,
      vaultHeight: 72,
      progOffset: 31,
      chinOffset: -6,
      occipitalBun: 2,
      iliumHeight: 60,
      culture: 'Obligate Habitual Biped; Minimal Bone/Flake Use',
      sites: 'Hadar (AL 288-1 "Lucy"), Laetoli Footprints (Tanzania)'
    },
    {
      id: 'habilis',
      name: 'Homo habilis',
      epoch: '2.4 – 1.65 Ma (Early Pleistocene)',
      cc: 640,
      facialAngle: 76,
      foramenAngle: 104,
      valgus: 10.0,
      browDepth: 10,
      vaultHeight: 84,
      progOffset: 22,
      chinOffset: -3,
      occipitalBun: 3,
      iliumHeight: 56,
      culture: 'Mode 1 Oldowan Pebble-Chopper Industry',
      sites: 'Olduvai Gorge (OH 7, OH 24), Koobi Fora (KNM-ER 1813)'
    },
    {
      id: 'erectus',
      name: 'Homo erectus',
      epoch: '1.9 – 0.11 Ma',
      cc: 950,
      facialAngle: 80,
      foramenAngle: 96,
      valgus: 10.8,
      browDepth: 14,
      vaultHeight: 90,
      progOffset: 16,
      chinOffset: -1,
      occipitalBun: 6,
      iliumHeight: 54,
      culture: 'Mode 2 Acheulean Bifacial Handaxe & Controlled Fire',
      sites: 'Trinil, Zhoukoudian, Hathnora Narmada Valley (India)'
    },
    {
      id: 'neanderthal',
      name: 'Homo neanderthalensis',
      epoch: '400 – 40 ka',
      cc: 1450,
      facialAngle: 84,
      foramenAngle: 92,
      valgus: 10.4,
      browDepth: 13,
      vaultHeight: 102,
      progOffset: 13,
      chinOffset: 0,
      occipitalBun: 14,
      iliumHeight: 55,
      culture: 'Mode 3 Mousterian Prepared-Core (Levallois) Flakes',
      sites: 'Feldhofer, Shanidar, La Chapelle-aux-Saints'
    },
    {
      id: 'sapiens',
      name: 'Homo sapiens',
      epoch: '300 ka – Present',
      cc: 1360,
      facialAngle: 89,
      foramenAngle: 90,
      valgus: 9.8,
      browDepth: 4,
      vaultHeight: 112,
      progOffset: 4,
      chinOffset: 8,
      occipitalBun: 0,
      iliumHeight: 54,
      culture: 'Mode 4/5 Blade & Microlithic Cultures; Symbolic Art',
      sites: 'Jebel Irhoud, Herto, Bhimbetka & Patne (India)'
    }
  ];

  let activeTaxonIdx = 2;

  function renderAnthroWorkbench() {
    const host = document.getElementById('sim-anthro-stage');
    if (!host) return;
    const tx = homininTaxa[activeTaxonIdx];

    // Lateral Skull Keypoints anchored inside viewBox (0..380 x 0..270)
    // Porion (ear canal) fixed near (158, 178); Orbit center near (232, 146) defining Frankfurt Horizontal y ≈ 156..178
    const fhY = 166;
    const bx = tx.occipitalBun;
    const vh = tx.vaultHeight;
    const brow = tx.browDepth;
    const prog = tx.progOffset;
    const chin = tx.chinOffset;
    const fmBack = 148 - Math.round((tx.foramenAngle - 90) * 0.48); // Basion x shifts posteriorly for larger angle

    const skullPath = `
      M ${fmBack} 195
      C ${fmBack - 24 - bx} 195, ${92 - bx} ${182 - vh * 0.16}, ${88 - bx * 0.65} ${156 - vh * 0.44}
      C ${86 - bx * 0.25} ${142 - vh * 0.94}, 154 ${144 - vh}, 206 ${148 - vh * 0.82}
      C 232 ${150 - vh * 0.52}, ${242 + brow * 0.28} ${138 - brow * 0.25}, ${249 + brow} 138
      C ${250 + brow * 0.7} 145, 244 148, 245 153
      C ${249 + prog * 0.25} 159, ${251 + prog * 0.45} 166, ${248 + prog * 0.68} 174
      C ${252 + prog * 0.88} 180, ${253 + prog} 186, ${250 + prog} 194
      L 206 190
      C 192 187, 178 183, 166 192
      C 162 200, 155 202, ${fmBack} 195 Z`;

    const jawPath = `
      M 167 180
      C 164 196, 168 219, 178 225
      C 198 229, 224 229, ${245 + prog * 0.84 + chin} 225
      C ${252 + prog * 0.88 + chin} 221, ${250 + prog * 0.88} 206, ${247 + prog * 0.86} 196
      L 205 193
      C 196 192, 188 186, 184 176
      C 179 183, 172 184, 167 180 Z`;

    // Pelvis + Femur + Tibia Bicondylar Valgus Diagram inside (0..280 x 0..270)
    const hipX = 112, hipY = 84;
    const femLen = 104;
    const rad = tx.valgus * (Math.PI / 180);
    // Knee converges medially toward gravity axis x = 148
    const kneeX = 148 - Math.sin(rad) * 18 + Math.sin(rad) * femLen * 0.38;
    const femTopX = kneeX - Math.sin(rad) * femLen;
    const femTopY = hipY + 8;
    const kneeY = femTopY + Math.cos(rad) * femLen;
    const iliumTop = hipY - tx.iliumHeight * 0.58;

    host.innerHTML = `
      <div class="anthro-wb">
        <div class="anthro-plates">
          <!-- LEFT: CRANIAL MORPHOLOGY -->
          <div class="anthro-plate">
            <div class="anthro-plate-head">
              <span>CRANIAL VAULT &amp; FRANKFURT PLANE</span>
              <strong>${tx.cc} cc</strong>
            </div>
            <svg viewBox="0 0 360 255" class="anthro-svg" role="img" aria-label="Lateral Cranial Morphology">
              <!-- Metric scale & grid -->
              <g stroke="currentColor" stroke-opacity="0.09" stroke-width="1">
                <line x1="20" y1="60" x2="340" y2="60"/><line x1="20" y1="110" x2="340" y2="110"/>
                <line x1="20" y1="166" x2="340" y2="166"/><line x1="20" y1="220" x2="340" y2="220"/>
              </g>
              <!-- Mandible behind Zygomatic -->
              <path d="${jawPath}" fill="var(--aa-surface-2)" stroke="var(--aa-ink)" stroke-opacity="0.72" stroke-width="1.6" stroke-linejoin="round"/>
              <!-- Cranium Vault & Upper Face -->
              <path d="${skullPath}" fill="var(--aa-accent-low)" stroke="var(--aa-accent-high)" stroke-width="2" stroke-linejoin="round"/>
              <!-- Eye Orbit & Zygomatic Process -->
              <ellipse cx="229" cy="153" rx="11.5" ry="10" fill="var(--aa-bg-sidebar)" stroke="var(--aa-ink-muted)" stroke-width="1.5"/>
              <path d="M 164 176 Q 196 181 228 168" fill="none" stroke="var(--aa-ink-muted)" stroke-width="2.2"/>
              <circle cx="161" cy="176" r="4.2" fill="none" stroke="#d97706" stroke-width="1.6"/>
              <!-- Frankfurt Horizontal Plane (Porion-Orbitale) -->
              <line x1="52" y1="${fhY}" x2="328" y2="${fhY}" stroke="#d97706" stroke-width="1.2" stroke-dasharray="5 4"/>
              <text x="54" y="${fhY - 5}" fill="#d97706" font-size="9" font-weight="600" font-family="JetBrains Mono, monospace">FRANKFURT HORIZONTAL</text>
              <!-- Facial Angle Line (Nasion -> Prosthion) -->
              <line x1="245" y1="145" x2="${252 + prog}" y2="205" stroke="#e11d48" stroke-width="1.6"/>
              <text x="${254 + prog}" y="201" fill="#e11d48" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">${tx.facialAngle}°</text>
              <!-- Foramen Magnum Vector -->
              <circle cx="${fmBack}" cy="196" r="3.5" fill="#10b981"/>
              <line x1="${fmBack}" y1="196" x2="${fmBack - Math.round((tx.foramenAngle - 90) * 0.7)}" y2="242" stroke="#10b981" stroke-width="2"/>
              <text x="20" y="242" fill="#10b981" font-size="9" font-weight="600" font-family="JetBrains Mono, monospace">FORAMEN MAGNUM AXIS: ${tx.foramenAngle}°</text>
            </svg>
          </div>

          <!-- RIGHT: PELVIC-FEMORAL BIOMECHANICS -->
          <div class="anthro-plate">
            <div class="anthro-plate-head">
              <span>PELVIC-FEMORAL VALGUS MECHANICS</span>
              <strong>${tx.valgus.toFixed(1)}° Valgus</strong>
            </div>
            <svg viewBox="0 0 290 255" class="anthro-svg" role="img" aria-label="Bicondylar Carrying Angle">
              <!-- Sacral Spine Segment -->
              <rect x="139" y="18" width="16" height="58" rx="4" fill="var(--aa-surface-2)" stroke="var(--aa-ink-muted)" stroke-width="1.4"/>
              <!-- Iliac Wing + Ischium -->
              <path d="M 139 40 C 122 ${iliumTop}, 88 ${iliumTop + 6}, 84 ${hipY - 12} C 82 ${hipY + 2}, 96 ${hipY + 28}, 122 ${hipY + 28} L 139 68 Z"
                    fill="var(--aa-accent-low)" stroke="var(--aa-accent-high)" stroke-width="1.8"/>
              <!-- Gravity Load Axis (Center of Mass -> Ankle) -->
              <line x1="147" y1="16" x2="147" y2="246" stroke="#d97706" stroke-opacity="0.7" stroke-width="1.3" stroke-dasharray="4 4"/>
              <text x="153" y="29" fill="#d97706" font-size="8.5" font-weight="600" font-family="JetBrains Mono, monospace">S2 GRAVITY AXIS</text>
              <!-- Acetabulum + Femoral Head/Neck + Angled Shaft + Condyles -->
              <circle cx="${femTopX - 10}" cy="${femTopY}" r="7.5" fill="rgba(217, 119, 6, 0.28)" stroke="#d97706" stroke-width="1.6"/>
              <line x1="${femTopX - 10}" y1="${femTopY}" x2="${femTopX}" y2="${femTopY + 5}" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
              <line x1="${femTopX}" y1="${femTopY + 5}" x2="${kneeX}" y2="${kneeY}" stroke="#d97706" stroke-width="7.5" stroke-linecap="round"/>
              <!-- Distal Condyles & Patella -->
              <rect x="${kneeX - 11}" y="${kneeY - 5}" width="22" height="10" rx="4" fill="rgba(217, 119, 6, 0.35)" stroke="#d97706" stroke-width="1.5"/>
              <!-- Vertical Anatomical Knee Reference Line -->
              <line x1="${kneeX}" y1="${kneeY - 68}" x2="${kneeX}" y2="${kneeY}" stroke="#10b981" stroke-width="1.1" stroke-dasharray="3 3"/>
              <!-- Tibia Vertical Shaft -->
              <line x1="${kneeX}" y1="${kneeY + 7}" x2="${kneeX}" y2="242" stroke="#10b981" stroke-width="6.5" stroke-linecap="round"/>
              <text x="160" y="${kneeY - 12}" fill="var(--aa-accent-high)" font-size="9.5" font-weight="700" font-family="JetBrains Mono, monospace">BICONDYLAR: ${tx.valgus.toFixed(1)}°</text>
              <text x="18" y="242" fill="var(--aa-ink-muted)" font-size="9" font-family="JetBrains Mono, monospace">ILIUM H: ${tx.iliumHeight > 70 ? 'Tall Narrow (Ape)' : 'Broad Basin (Biped)'}</text>
            </svg>
          </div>
        </div>

        <!-- DIAGNOSTIC SPECIMEN TELEMETRY FOOTER -->
        <div class="anthro-metrics-strip">
          <div><span>Specimen</span><strong>${tx.name}</strong></div>
          <div><span>Stratigraphic Horizon</span><strong>${tx.epoch}</strong></div>
          <div><span>Lithic Tradition</span><strong>${tx.culture}</strong></div>
          <div><span>Key Fossil Sites</span><strong>${tx.sites}</strong></div>
        </div>
      </div>`;
  }

  function setupAnthroControls(wrap) {
    wrap.innerHTML = homininTaxa.map((t, idx) => `
      <button type="button" class="lab-btn-small ${idx === activeTaxonIdx ? 'active' : ''}" onclick="setAnthroTaxon(${idx})">
        ${t.name.split(' ')[0].charAt(0)}. ${t.name.split(' ')[1] || t.name}
      </button>`).join('');
    renderAnthroWorkbench();
  }

  window.setAnthroTaxon = (idx) => {
    activeTaxonIdx = Math.max(0, Math.min(homininTaxa.length - 1, idx));
    const dyn = document.getElementById('lab-controls-dynamic');
    if (dyn) setupAnthroControls(dyn);
  };

  /* ==========================================================================
     4. DEMOGRAPHIC TRANSITION & DIVIDEND PYRAMID
     ========================================================================== */
  const demoState = { tfr: 2.0, life: 71 };

  function setupDataControls(wrap) {
    wrap.innerHTML = `
      <div class="lab-param-slider">
        <span>Total Fertility Rate (TFR):</span>
        <input type="range" id="tfr-slider" min="1.2" max="5.2" step="0.1" value="${demoState.tfr}" style="width:92px;">
        <span id="tfr-val" style="color:var(--aa-accent-high);min-width:34px;">${demoState.tfr.toFixed(1)}</span>
      </div>
      <div class="lab-param-slider">
        <span>Life Expectancy:</span>
        <input type="range" id="life-slider" min="50" max="86" step="1" value="${demoState.life}" style="width:82px;">
        <span id="life-val" style="color:var(--aa-accent-high);min-width:36px;">${demoState.life}y</span>
      </div>
      <button type="button" class="lab-btn-small" onclick="applyDemoPreset(5.2, 52)">India 1971</button>
      <button type="button" class="lab-btn-small" onclick="applyDemoPreset(2.0, 71)">India 2026 Peak</button>
      <button type="button" class="lab-btn-small" onclick="applyDemoPreset(1.4, 83)">Aging Cohort</button>
      <span id="data-metrics" style="font-family:var(--aa-font-mono);font-size:0.74rem;font-weight:700;"></span>`;

    document.getElementById('tfr-slider').oninput = (e) => {
      demoState.tfr = parseFloat(e.target.value);
      document.getElementById('tfr-val').textContent = demoState.tfr.toFixed(1);
    };
    document.getElementById('life-slider').oninput = (e) => {
      demoState.life = parseInt(e.target.value, 10);
      document.getElementById('life-val').textContent = `${demoState.life}y`;
    };
  }

  window.applyDemoPreset = (tfr, life) => {
    demoState.tfr = tfr;
    demoState.life = life;
    const dyn = document.getElementById('lab-controls-dynamic');
    if (dyn) setupDataControls(dyn);
  };

  function startDataLoop(canvas) {
    const ctx = canvas.getContext('2d');
    const W = canvas.width, H = canvas.height;

    function drawFrame() {
      if (SIM.mode !== 'data') return;
      const pal = themePalette();
      ctx.fillStyle = pal.bg;
      ctx.fillRect(0, 0, W, H);

      const cx = W * 0.5;
      const centerGap = 30;
      const maxBarW = W * 0.36;
      const barH = 17;
      const rowGap = 4;
      const bottomY = H - 46;

      // Highlight Working-Age Dividend Zone (Ages 15–64: bands b=3..12)
      const bandTop = bottomY - 12 * (barH + rowGap) - 2;
      const bandBottom = bottomY - 3 * (barH + rowGap) + barH + 2;
      ctx.fillStyle = pal.isLight ? 'rgba(13, 148, 136, 0.06)' : 'rgba(93, 240, 168, 0.05)';
      ctx.fillRect(60, bandTop, W - 120, bandBottom - bandTop);

      // Compute normalized shares across 16 five-year cohorts
      const raw = [];
      let sum = 0;
      for (let b = 0; b < 16; b++) {
        const ageMid = b * 5 + 2.5;
        let pop;
        if (b < 3) {
          pop = Math.pow(demoState.tfr / 2.1, 0.92) * (1 - b * 0.04) * 7.2;
        } else {
          const cohortBase = 7.4 * Math.exp(-Math.pow((ageMid - 28) / 36, 2) * (demoState.tfr < 2.2 ? 0.55 : 1.3));
          const surv = 1 / (1 + Math.exp((ageMid - demoState.life) / 7.5));
          pop = cohortBase * surv * (demoState.tfr > 3.2 ? Math.pow(0.88, b - 2) : 1.0);
        }
        raw.push(pop);
        sum += pop;
      }

      let youthPct = 0, workPct = 0, oldPct = 0;
      const pcts = raw.map((v, b) => {
        const pct = (v / sum) * 100;
        if (b < 3) youthPct += pct;
        else if (b < 13) workPct += pct;
        else oldPct += pct;
        return pct;
      });

      // Vertical % percentage guidelines (5% & 10% scale)
      ctx.strokeStyle = pal.grid;
      ctx.lineWidth = 1;
      [4, 8, 12].forEach(tickPct => {
        const off = (tickPct / 14) * maxBarW;
        [cx - centerGap - off, cx + centerGap + off].forEach(gx => {
          ctx.beginPath(); ctx.moveTo(gx, 26); ctx.lineTo(gx, bottomY + 18); ctx.stroke();
        });
        ctx.font = '500 9.5px "JetBrains Mono", monospace';
        ctx.fillStyle = pal.muted;
        ctx.textAlign = 'center';
        ctx.fillText(`${tickPct}%`, cx - centerGap - off, bottomY + 32);
        ctx.fillText(`${tickPct}%`, cx + centerGap + off, bottomY + 32);
      });

      for (let b = 0; b < 16; b++) {
        const y = bottomY - b * (barH + rowGap);
        const halfPct = pcts[b] * 0.5;
        const bw = Math.min(maxBarW, (pcts[b] / 14) * maxBarW);
        const isWork = b >= 3 && b < 13;

        // Male cohort bar (Left) & Female cohort bar (Right)
        ctx.fillStyle = isWork ? '#38bdf8' : 'rgba(148, 163, 184, 0.55)';
        ctx.fillRect(cx - centerGap - bw, y, bw, barH);
        ctx.fillStyle = isWork ? '#fb7185' : 'rgba(240, 196, 92, 0.55)';
        ctx.fillRect(cx + centerGap, y, bw, barH);

        ctx.fillStyle = pal.muted;
        ctx.font = '600 9.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${b * 5}-${b * 5 + 4}`, cx, y + 12);
      }

      // Header labels & Stage Readout
      const depRatio = ((youthPct + oldPct) / workPct) * 100;
      const stage = demoState.tfr > 4.0 ? 'Stage 2: Early Expanding'
        : demoState.tfr > 2.4 ? 'Stage 3: Late Expanding'
        : demoState.tfr >= 1.7 ? 'Stage 3/4: Dividend Window'
        : 'Stage 4/5: Stationary / Aging';

      ctx.textAlign = 'left';
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('◀ MALE COHORT (%)', 24, 24);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#fb7185';
      ctx.fillText('FEMALE COHORT (%) ▶', W - 24, 24);

      ctx.textAlign = 'left';
      ctx.fillStyle = pal.panel;
      ctx.strokeStyle = pal.border;
      ctx.fillRect(22, 42, 232, 84);
      ctx.strokeRect(22, 42, 232, 84);
      ctx.fillStyle = pal.accent;
      ctx.fillText(stage.toUpperCase(), 32, 62);
      ctx.font = '500 10.5px "JetBrains Mono", monospace';
      ctx.fillStyle = pal.ink;
      ctx.fillText(`Youth (0-14):  ${youthPct.toFixed(1)}%`, 32, 82);
      ctx.fillText(`Work (15-64):  ${workPct.toFixed(1)}%`, 32, 98);
      ctx.fillText(`Elderly (65+): ${oldPct.toFixed(1)}%`, 32, 114);

      const mEl = document.getElementById('data-metrics');
      if (mEl) {
        mEl.textContent = `Dependency Ratio: ${depRatio.toFixed(1)}% (${depRatio < 52 ? 'Dividend Active' : 'High Dependency'})`;
        mEl.style.color = depRatio < 52 ? '#5df0a8' : '#fb7185';
      }

      SIM.rafId = requestAnimationFrame(drawFrame);
    }
    drawFrame();
  }

  /* ==========================================================================
     5. CONVERGENCE MODE SWITCHER
     ========================================================================== */
  window.switchLabMode = function (mode) {
    SIM.mode = mode;
    document.querySelectorAll('.lab-mode-tab').forEach(t => t.classList.remove('active'));
    document.getElementById(`tab-${mode}`)?.classList.add('active');

    const globeWrap = document.getElementById('lab-globe-container');
    const canvas = document.getElementById('sim-stage-canvas');
    const anthroStage = document.getElementById('sim-anthro-stage');
    const title = document.getElementById('lab-active-title');
    const synergy = document.getElementById('lab-synergy-text');
    const controls = document.getElementById('lab-controls-dynamic');

    if (SIM.rafId) {
      cancelAnimationFrame(SIM.rafId);
      SIM.rafId = null;
    }

    if (globeWrap) globeWrap.style.display = mode === 'globe' ? 'block' : 'none';
    if (canvas) canvas.style.display = (mode === 'thermo' || mode === 'river' || mode === 'data') ? 'block' : 'none';
    if (anthroStage) anthroStage.style.display = mode === 'anthro' ? 'block' : 'none';

    if (mode === 'globe') {
      if (title) title.textContent = 'SIMULATION: NATURAL EARTH ORTHOGRAPHIC ATLAS';
      if (synergy) synergy.innerHTML = `<span style="color:#5df0a8;font-weight:700;">GEOGRAPHY SYNERGY:</span> Drag globe to inspect Himalayan collision coordinates and oceanic corridors.`;
      if (globeWrap && globeWrap.__aa_dotted_globe_instance) {
        SIM.globe = globeWrap.__aa_dotted_globe_instance;
        window.__aa_globe_inst = SIM.globe;
      } else if (!SIM.globe && typeof DottedGlobe !== 'undefined' && globeWrap) {
        SIM.globe = new DottedGlobe(globeWrap, {
          width: globeWrap.clientWidth || 960,
          height: 440,
          initialRotation: [-78, -22],
          dotColor: '#9ca3af',
          rotationSpeed: 0.45
        });
        window.__aa_globe_inst = SIM.globe;
      }
      if (controls) {
        controls.innerHTML = `
          <div class="lab-param-slider"><span>Rotation:</span><input type="range" id="g-speed" min="0" max="2" step="0.1" value="0.45" style="width:90px;"></div>
          <button type="button" class="lab-btn-small" onclick="if(window.__aa_globe_inst){ window.__aa_globe_inst.rotation = [-78, -22]; }">🇮🇳 India Center</button>
          <button type="button" class="lab-btn-small" onclick="if(window.__aa_globe_inst){ window.__aa_globe_inst.rotation = [-77.1, -31.1]; }">📍 Himachal Suture</button>`;
        document.getElementById('g-speed')?.addEventListener('input', (e) => {
          if (window.__aa_globe_inst) window.__aa_globe_inst.options.rotationSpeed = parseFloat(e.target.value);
        });
      }
    } else if (mode === 'thermo') {
      if (canvas) { canvas.width = 960; canvas.height = 440; }
      if (title) title.textContent = 'SIMULATION: SOUTH ASIA MONSOON ISOBARS & SMOOTH THERMAL FLIR';
      if (synergy) synergy.innerHTML = `<span style="color:#5df0a8;font-weight:700;">CLIMATOLOGY:</span> Lapse-corrected Tibetan/Thar thermal gradient, Marching-Squares hPa contours &amp; Coriolis flow.`;
      if (controls) setupThermoControls(controls);
      if (canvas) startThermoLoop(canvas);
    } else if (mode === 'river') {
      if (canvas) { canvas.width = 960; canvas.height = 440; }
      if (title) title.textContent = 'SIMULATION: IKEDA–PARKER–SAWAI CURVILINEAR MEANDER ODE';
      if (synergy) synergy.innerHTML = `<span style="color:#5df0a8;font-weight:700;">FLUVIAL GEOMORPHOLOGY:</span> Howard–Knutson upstream lag, Manning open-channel shear &amp; oxbow neck excision.`;
      if (!river.nodes.length) seedRiver();
      if (controls) setupRiverControls(controls);
      if (canvas) startRiverLoop(canvas);
    } else if (mode === 'anthro') {
      if (title) title.textContent = 'SIMULATION: HOMININ CRANIOMETRY & PELVIC-FEMORAL VALGUS';
      if (synergy) synergy.innerHTML = `<span style="color:#5df0a8;font-weight:700;">ANTHROPOLOGY OPTIONAL:</span> Frankfurt Horizontal facial angles, foramen magnum shift &amp; carrying valgus mechanics.`;
      if (controls) setupAnthroControls(controls);
      renderAnthroWorkbench();
    } else if (mode === 'data') {
      if (canvas) { canvas.width = 960; canvas.height = 440; }
      if (title) title.textContent = 'SIMULATION: DEMOGRAPHIC TRANSITION & DIVIDEND PYRAMID';
      if (synergy) synergy.innerHTML = `<span style="color:#5df0a8;font-weight:700;">DEMOGRAPHICS &amp; ECONOMY:</span> Age-cohort dependency ratio &amp; NFHS/Census transition modeling.`;
      if (controls) setupDataControls(controls);
      if (canvas) startDataLoop(canvas);
    }
  };

  window.selectConvergence = function (key) {
    document.querySelectorAll('.c-node').forEach(el => el.classList.remove('active'));
    document.getElementById(`node-${key}`)?.classList.add('active');
    if (key === 'anthro') window.switchLabMode('anthro');
    else if (key === 'geog') window.switchLabMode('thermo');
    else if (key === 'zoo') window.switchLabMode('river');
    else if (key === 'data') window.switchLabMode('data');
  };
})();
