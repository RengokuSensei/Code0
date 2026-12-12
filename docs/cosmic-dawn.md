---
title: "The Cosmic Dawn: Origins to Our Solar System — Architects of the Cosmos (Episode 01)"
description: "Complete 8-Act interactive visual codex for Episode 01: from Looking Back in Time, Singularity & Inflation, Saha Recombination, and Cosmic Dark Ages to Early Galaxies, Dark Energy, Birth of Our Solar System (4.6 BYA), and 21 Verified UPSC PYQs."
---

<!-- ==========================================================================
     HERO HEADER & EPISODE TELEMETRY
     ========================================================================== -->
<div class="cosmic-hero">
  <div class="cosmic-hero-badge">
    <span>&#10022; ARCHITECTS OF THE COSMOS &bull; EPISODE 01 &bull; 8-ACT EDITION</span>
  </div>
  <h1 class="cosmic-headline">The Cosmic Dawn: Origins to Our Solar System</h1>
  <p class="cosmic-subline">
    When you look into the night sky, you are looking backward in time. Journey across 8 acts&mdash;from the Point of Singularity, Cosmic Inflation, Quark-Gluon Plasma, and First Light (CMBR) to the first stars, Dark Energy acceleration, the birth of our Solar System 4.6 billion years ago, and 21 verified UPSC PYQs.
  </p>
  <div class="cosmic-telemetry-row">
    <span class="ohg-pill">T = 0 &rarr; 9.2 Byr &bull; 13.8B &rarr; 4.6B Yrs Ago</span>
    <span class="ohg-pill">z = 14.44 &bull; JWST MoM-z14 (280 Myr)</span>
    <span class="ohg-pill">10&#8315;&sup1;&sup2;s &bull; Higgs Field ("God Particle")</span>
    <span class="ohg-pill">z &approx; 1100 &bull; Saha Recombination (380k yr)</span>
    <span class="ohg-pill">68% DE &bull; 27% DM &bull; 5% Normal Matter</span>
    <span class="ohg-pill">21 PYQs &bull; 19 Prelims + 2 Mains</span>
  </div>
</div>

<!-- YOUTUBE FULL DOCUMENTARY LINK (Zero MP4 stored in GitHub repository) -->
<div class="ep01-yt-banner">
  <a href="https://youtu.be/cO_qEoxTnEs" target="_blank" rel="noopener noreferrer" class="ep01-yt-thumb" title="Watch Episode 01 on YouTube (@ADVANCED_ANALYSIS)">
    <img src="../assets/ep01/ep01_video_banner.jpg" alt="Episode 01: The Cosmic Dawn — Origins to Our Solar System Video Banner" loading="lazy" />
    <span class="ep01-yt-play-badge">&#9654; 21:47</span>
  </a>
  <div class="ep01-yt-info">
    <h4>&#127909; Watch Episode 01 Full Documentary (21m 47s &bull; 1080p)</h4>
    <p>Stream the full Episode 01 video directly on YouTube (<code>@ADVANCED_ANALYSIS</code> &bull; live today 6:00 PM IST) without storing large MP4 video files on GitHub, or scrub the live interactive 8-Act simulation below.</p>
  </div>
  <a href="https://youtu.be/cO_qEoxTnEs" target="_blank" rel="noopener noreferrer" class="ep01-yt-btn">&#9654; Watch Episode 01 on YouTube</a>
</div>

<!-- ==========================================================================
     FRAMEFORGE CINEMA: 8-ACT SYNCHRONIZED BROADCAST STUDIO
     ========================================================================== -->
<div class="cosmic-theater-wrapper" id="cosmic-theater-wrapper">
<div class="cosmic-theater-container" id="cosmic-theater">
  <div class="theater-header-bar">
    <div class="theater-brand">
      <div class="recording-indicator"></div>
      <span class="theater-brand-text">FrameForge Cinema &bull; 8-Act Cosmic Timeline</span>
      <span class="badge-tag">EP01 &bull; 1080P REBUILD</span>
      <span class="badge-tag live-badge">BILINGUAL SCRIPT + AUDIO</span>
    </div>

    <div class="theater-actions">
      <button type="button" class="theater-action-btn active" id="theater-btn-audio" title="Toggle Streamed Hindi Documentary Narration">&#128266; Voiceover ON</button>
      <button type="button" class="theater-action-btn" id="theater-btn-lang" title="Switch Subtitle Language">&#127470;&#127475; Script (Hinglish)</button>
      <button type="button" class="theater-action-btn" id="theater-btn-pip" title="Float player in corner while reading notes">&#128204; Dock PiP</button>
      <button type="button" class="theater-action-btn" id="theater-btn-fs" title="Toggle Fullscreen Cinema Mode">&#x26F6; Fullscreen</button>
    </div>

    <div class="telemetry-cockpit">
      <div class="telemetry-item">
        <span class="telemetry-label">Cosmic Epoch</span>
        <span class="telemetry-val" id="tel-epoch">Sun Delay &amp; Cosmic Lookback</span>
      </div>
      <div class="telemetry-item">
        <span class="telemetry-label">Temperature (T)</span>
        <span class="telemetry-val gold" id="tel-temp">2.725 K &ndash; 3,000 K</span>
      </div>
      <div class="telemetry-item">
        <span class="telemetry-label">Redshift / Budget</span>
        <span class="telemetry-val crimson" id="tel-z">z = 0 &rarr; 14.44</span>
      </div>
      <div class="telemetry-item">
        <span class="telemetry-label">Key Observatory</span>
        <span class="telemetry-val" id="tel-a">NASA SDO &bull; Hubble &bull; JWST</span>
      </div>
    </div>
  </div>

  <!-- 1080p Procedural Cinema Canvas Viewport -->
  <div class="theater-viewport">
    <canvas id="broadcast-canvas" class="theater-canvas"></canvas>
    <div class="metric-grid-overlay"></div>
    <div class="cinematic-vignette"></div>

    <!-- Floating Live KaTeX Formula Card Overlay -->
    <div class="formula-card-container">
      <div class="formula-card hidden" id="formula-card">
        <div class="formula-header">
          <span class="formula-title" id="formula-title">Physical Relation</span>
          <span class="badge-tag" style="font-size: 0.6rem; padding: 2px 6px;">SYNTHESIS</span>
        </div>
        <div class="formula-katex-slot" id="formula-katex"></div>
        <p class="formula-desc" id="formula-desc"></p>
      </div>
    </div>

    <!-- Real-Time Synchronized Narration Subtitles HUD -->
    <div class="narration-subtitle-container">
      <div class="subtitle-act-badge" id="subtitle-act-badge">ACT I &bull; LOOKING BACK IN TIME</div>
      <div class="subtitle-text" id="subtitle-text">
        रात को टिमटिमाते तारे देखने में कितने खूबसूरत लगते हैं... पर जब हम उन्हें देखते हैं, तो असल में हम <span class="hl-cyan">समय में पीछे</span> देख रहे होते हैं।
      </div>
    </div>
  </div>

  <!-- Master Transport & 8-Act Navigation Dock -->
  <div class="theater-control-dock">
    <div class="act-pill-bar">
      <button type="button" class="act-pill active" data-act="1"><span>01</span> Look-Back &amp; Telescopes</button>
      <button type="button" class="act-pill" data-act="2"><span>02</span> Singularity &amp; Inflation</button>
      <button type="button" class="act-pill" data-act="3"><span>03</span> Forces, QGP &amp; BBN</button>
      <button type="button" class="act-pill" data-act="4"><span>04</span> First Light &amp; CMBR</button>
      <button type="button" class="act-pill" data-act="5"><span>05</span> Dark Ages &amp; Web</button>
      <button type="button" class="act-pill" data-act="6"><span>06</span> First Stars &amp; Galaxies</button>
      <button type="button" class="act-pill" data-act="7"><span>07</span> Dark Energy &amp; Solar Birth</button>
      <button type="button" class="act-pill" data-act="8"><span>08</span> 4 Pillars (Epilogue)</button>
    </div>

    <div class="master-dock">
      <div class="dock-left-controls">
        <button type="button" class="play-pause-btn" id="btn-play-pause" title="Play / Pause (Spacebar)">&#9654;</button>
        <div class="speed-selector-group">
          <button type="button" class="speed-btn" data-speed="0.5">0.5x</button>
          <button type="button" class="speed-btn active" data-speed="1">1.0x</button>
          <button type="button" class="speed-btn" data-speed="2">2.0x</button>
        </div>
        <div class="timeline-scrubber-wrapper">
          <div class="time-readout-row">
            <span class="act-title-live" id="live-act-title">Act I: Looking Back in Time</span>
            <span id="time-current">00:00.0 / 19:12.4</span>
          </div>
          <input type="range" class="timeline-slider" id="timeline-slider" min="0" max="1152.42" step="0.1" value="0">
        </div>
      </div>
    </div>
  </div>
</div>
</div>

---

<!-- ==========================================================================
     ACT I: LOOKING BACK IN TIME & OUR TELESCOPE SNAPSHOTS
     ========================================================================== -->
## Act I: Looking Back in Time &amp; Our Telescope Snapshots (`00:00 – 02:33`)

<div class="ohg-step" markdown="1">
  When we admire twinkling stars at night, finite light speed ($c \approx 3 \times 10^8\text{ m/s}$) guarantees we always see the Universe in the past. Sunlight traveling $1\text{ AU}$ takes roughly **8 minutes 20 seconds** to reach Earth—so **NASA's SDO** shows the Sun as it existed $8\text{m } 20\text{s}$ ago, never in the present instant.

  From deep cosmic history, a photon does not travel through a rigid, static void: **spacetime itself expands beneath it**. As cosmic space stretches over billions of years, light waves stretch too—wavelength $\lambda$ lengthens, frequency $f$ drops, and photon energy $E = h f$ falls. Astronomers call this **Cosmological Redshift**.

<details class="ohg-details" markdown="1">
<summary>Physics Equations: Light Delay, Planck Energy &amp; Cosmological Redshift</summary>

$$
t = \frac{d_{\odot}}{c} \approx 8\text{m } 20\text{s}, \qquad c = \lambda \cdot f, \qquad E = h \cdot f = \frac{hc}{\lambda}, \qquad z = \frac{\lambda_{\text{obs}} - \lambda_{\text{emit}}}{\lambda_{\text{emit}}} = \frac{a_0}{a(t)} - 1
$$

</details>

<div class="ohg-callout ohg-callout--info" markdown="1">
  <div class="ohg-callout-title">The 380,000-Year Opaque Plasma Wall &amp; Gravitational Waves <span class="ohg-pill ohg-pill--info">EM Horizon</span></div>
  No electromagnetic telescope (optical, infrared, or radio) can directly image earlier than <strong>T + 380,000 years</strong>, when the newborn universe was locked inside a glowing opaque plasma fog that trapped every photon. Only <strong>Gravitational Waves</strong> can travel straight through this fog unhindered toward <strong>T = 0</strong>.
</div>
</div>

<div class="ep01-gallery-grid">
  <div class="ep01-plate-card">
    <img src="../assets/ep01/nasa_sdo_sun.jpg" alt="NASA SDO Sun">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[REAL OBSERVATION] NASA SDO</span><br>Our Sun observed 8m 20s in the past (AIA 171&Aring; EUV corona).<br><a class="ep01-plate-link" href="https://sdo.gsfc.nasa.gov/" target="_blank" rel="noopener noreferrer">Official NASA SDO &rarr;</a></div>
  </div>
  <div class="ep01-plate-card">
    <img src="../assets/ep01/hubble_orbit.jpg" alt="Hubble Space Telescope">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[REAL OBSERVATORY] HUBBLE</span><br>Low-Earth Orbit optical/UV telescope capturing GN-z11.<br><a class="ep01-plate-link" href="https://science.nasa.gov/mission/hubble/" target="_blank" rel="noopener noreferrer">Official NASA Hubble &rarr;</a></div>
  </div>
  <div class="ep01-plate-card">
    <img src="../assets/ep01/jwst_gn_z11.jpg" alt="GN-z11">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[REAL OBSERVATION] GN-z11</span><br>T + 40 Crore Yrs (400 Myr after Big Bang, z &approx; 10.6).<br><a class="ep01-plate-link" href="https://science.nasa.gov/mission/webb/" target="_blank" rel="noopener noreferrer">NASA JWST Archive &rarr;</a></div>
  </div>
  <div class="ep01-plate-card">
    <img src="../assets/ep01/jwst_jades_z14.jpg" alt="JADES-GS-z14-0">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[REAL OBSERVATION] JADES-GS-z14-0</span><br>ESA/Webb NIRCam record at T + 29 Crore Yrs (290 Myr).<br><a class="ep01-plate-link" href="https://esawebb.org/news/weic2415/" target="_blank" rel="noopener noreferrer">ESA/Webb weic2415 &rarr;</a></div>
  </div>
  <div class="ep01-plate-card">
    <img src="../assets/ep01/jwst_mom_z14.jpg" alt="MoM-z14">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[REAL OBSERVATION] MoM-z14</span><br>Webb early-galaxy frontier at T + 28 Crore Yrs (280 Myr).<br><a class="ep01-plate-link" href="https://science.nasa.gov/mission/webb/" target="_blank" rel="noopener noreferrer">NASA/ESA Webb &rarr;</a></div>
  </div>
</div>

<!-- SIMULATION 1: COSMOLOGICAL REDSHIFT WAVE ENGINE -->
<div class="interactive-lab-container" id="sim-redshift">
  <div class="sim-hud-header">
    <div class="sim-hud-title">
      <span class="pulse-dot"></span>
      <span>SIMULATION LAB 01 &bull; COSMOLOGICAL REDSHIFT &amp; LOOK-BACK TIME</span>
    </div>
    <div class="sim-hud-status">
      <span>&bull; WAVE MECHANICS ENGINE ACTIVE</span>
    </div>
  </div>

  <div class="sim-canvas-viewport" style="height: 360px;">
    <canvas id="redshift-canvas"></canvas>
  </div>

  <div class="sim-controls-dock">
    <div class="sim-slider-group">
      <label class="sim-slider-label">
        <span>Spacetime Expansion Redshift Factor (z)</span>
        <span id="z-val-readout" style="color: #02d2e3; font-weight: 700;">1100.0</span>
      </label>
      <input type="range" class="sim-slider" id="redshift-slider" min="0" max="1100" step="0.1" value="1100">
    </div>

    <div class="sim-button-group">
      <button type="button" class="sim-btn" onclick="setRedshiftPreset(0)">Earth Present (z=0)</button>
      <button type="button" class="sim-btn" onclick="setRedshiftPreset(10.6)">GN-z11 (z=10.6)</button>
      <button type="button" class="sim-btn" onclick="setRedshiftPreset(14.32)">JADES-GS-z14-0 (14.32)</button>
      <button type="button" class="sim-btn" onclick="setRedshiftPreset(14.44)">MoM-z14 (14.44)</button>
      <button type="button" class="sim-btn active" onclick="setRedshiftPreset(1100)">CMBR Wall (z=1100)</button>
    </div>

    <div class="sim-telemetry-grid">
      <div class="sim-tel-box">
        <div class="sim-tel-label">Scale Factor a(t)</div>
        <div class="sim-tel-val" id="a-scale-readout">0.00091</div>
      </div>
      <div class="sim-tel-box">
        <div class="sim-tel-label">Cosmic Temp T(z)</div>
        <div class="sim-tel-val" id="temp-kelvin-readout" style="color: #ffb84d;">3,000 K</div>
      </div>
      <div class="sim-tel-box">
        <div class="sim-tel-label">Observed Wavelength</div>
        <div class="sim-tel-val" id="lambda-readout" style="color: #ff6b8b;">0.55 mm</div>
      </div>
      <div class="sim-tel-box">
        <div class="sim-tel-label">Photon Energy E</div>
        <div class="sim-tel-val" id="energy-readout" style="color: #06d6a0;">2.25 meV</div>
      </div>
      <div class="sim-tel-box" style="grid-column: span 2;">
        <div class="sim-tel-label">Astrophysical Horizon</div>
        <div class="sim-tel-val" id="epoch-readout">Cosmic Microwave Background (380k yr)</div>
      </div>
    </div>
  </div>
</div>

---

<!-- ==========================================================================
     ACT II: POINT OF SINGULARITY, BIG BANG & COSMIC INFLATION
     ========================================================================== -->
## Act II: Point of Singularity, Big Bang &amp; Inflation (`02:33 – 05:58`)

<div class="ohg-step" markdown="1">
  Remarkably, theory predicted expansion before deep-space telescopes verified it:
  1. **1927 — Georges Lema&icirc;tre:** Proposed the *Primeval Atom* / expanding cosmos. Albert Einstein initially resisted, until **1929 — Edwin Hubble** proved distant galaxies recede proportionally with distance (convincing Einstein by **1933**).
  2. **1949 — Fred Hoyle:** Mockingly coined *"Big Bang"* on a BBC broadcast—and the name entered history. **NASA WMAP (2003)** measured cosmic age at **13.77 billion years**, refined by **ESA Planck** to **~13.8 billion years**.
  3. **Point of Singularity ($T = 0$):** Not an explosion *into* empty space—prior space and time did not exist. Even the tiny dot above a lowercase **&ldquo;i&rdquo;** holds roughly $10^{21}$ protons; our entire observable universe began compacted far smaller than a single proton.
  4. **Alan Guth&rsquo;s Cosmic Inflation (1979):** Between $10^{-36}$ and $10^{-32}\text{ seconds}$, space underwent exponential expansion, stretching microscopic **quantum fluctuations** into density perturbations that seeded future galaxies, followed by **$E = mc^2$ Reheating** into hot matter/radiation.

<div class="ep01-gallery-grid">
  <div class="ep01-plate-card">
    <img src="../assets/ep01/lemaitre_1927.jpg" alt="Georges Lemaitre">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[HISTORICAL] 1927</span><br>Georges Lema&icirc;tre — Primeval Atom pioneer.</div>
  </div>
  <div class="ep01-plate-card">
    <img src="../assets/ep01/hubble_1929.jpg" alt="Edwin Hubble">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[HISTORICAL] 1929</span><br>Edwin Hubble — Galaxy redshift expansion proof.</div>
  </div>
  <div class="ep01-plate-card">
    <img src="../assets/ep01/wmap_timeline.jpg" alt="WMAP Cosmic Timeline">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[NASA WMAP] 13.77 &rarr; 13.8 BYR</span><br>Full cosmic evolution from Inflation to Dark Energy.<br><a class="ep01-plate-link" href="https://science.nasa.gov/mission/wmap/wmap-overview/" target="_blank" rel="noopener noreferrer">Official NASA WMAP &rarr;</a></div>
  </div>
</div>
</div>

---

<!-- ==========================================================================
     ACT III: FORCES, QUARK-GLUON PLASMA & FIRST NUCLEI
     ========================================================================== -->
## Act III: Forces, Higgs Field ("God Particle"), QGP &amp; First Nuclei (`05:58 – 08:21`)

<div class="ohg-step" markdown="1">
  - **Four Fundamental Forces Separate:** Gravity decouples at the Planck threshold ($10^{-43}\text{ s}$), the Strong Nuclear Force splits at $10^{-36}\text{ s}$, and the Electromagnetic and Weak forces separate at $10^{-12}\text{ s}$.
  - **The Higgs Field &amp; &ldquo;God Particle&rdquo; (`T + 10⁻¹² s`, Electroweak Transition):** When cosmic temperature dropped below $\sim 10^{15}\text{ K}$ and the Electroweak force split, an invisible cosmic energy field—the **Higgs Field**—froze into a nonzero vacuum value ($\langle\phi\rangle \approx 246\text{ GeV}$) everywhere in space. Elementary matter particles (quarks, electrons) and weak $W^\pm / Z^0$ bosons originally moved masslessly at $c$; **interacting with this Higgs Field created quantum drag/coupling that gave elementary particles their rest mass**, whereas non-coupling **photons ($\gamma$)** and **gluons** remained completely massless! The **Higgs Boson** ($m_H \approx 125.1\text{ GeV}/c^2$, popularly nicknamed the *"God Particle"*) is the physical quantum ripple of this field, confirmed on **4 July 2012** by CERN&rsquo;s **ATLAS &amp; CMS** collaborations (*tested in UPSC Prelims 2013 &middot; Q96*).
  - **Quark-Gluon Plasma (`T + 10⁻⁶ s`):** Recreated experimentally inside heavy-ion collisions at **CERN&rsquo;s ALICE detector**, when cosmic temperature cooled below $10^{12}\text{ K}$, gluons bound free quarks into stable hadrons: **Protons ($uud$)** and **Neutrons ($ddu$)**. While the Higgs Field provides the intrinsic rest mass of elementary quarks ($\sim 1\%$), roughly **$\sim 99\%$ of proton/neutron mass** comes from strong-force **gluon binding energy** ($m = E/c^2$).
  - **Matter vs. Antimatter Asymmetry:** Quarks/electrons annihilated with antiquarks/positrons into photons—yet **1 extra matter particle** survived for every billion annihilating pairs, forming every atom alive today.
  - **Big Bang Nucleosynthesis (`T + 3 to 20 min`):** Protons and neutrons fused into the first light nuclei: **~75% Hydrogen ($^1\text{H}$)** and **~25% Helium ($^4\text{He}$)** by mass, with trace **Deuterium ($^2\text{H}$)** and **Lithium-7 ($^7\text{Li}$)**—still trapped inside glowing opaque **Thomson Scattering** electron fog.

<div class="ohg-callout ohg-callout--info" markdown="1">
  <div class="ohg-callout-title">Higgs Mechanism Takeaway for UPSC Prelims <span class="ohg-pill ohg-pill--info">PYQ #4 • 2013 Q96</span></div>
  Elementary particles gain their fundamental rest mass by interacting with the <strong>Higgs Field</strong> ($t \sim 10^{-12}\text{ s}$)—discovering the <strong>Higgs Boson</strong> at CERN (<a href="https://home.cern/science/physics/higgs-boson" target="_blank" rel="noopener noreferrer">home.cern</a>) answered <em>why fundamental particles possess mass</em> at all.
</div>

<div class="ep01-gallery-grid">
  <div class="ep01-plate-card">
    <img src="../assets/ep01/cern_alice_qgp.jpg" alt="CERN ALICE Detector">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[REAL EXPERIMENT] CERN ALICE</span><br>Recreating primordial Quark-Gluon Plasma (&gt; 10&sup1;&sup2; K scale).<br><a class="ep01-plate-link" href="https://home.cern/science/experiments/alice" target="_blank" rel="noopener noreferrer">Official CERN ALICE &rarr;</a> &bull; <a class="ep01-plate-link" href="https://home.cern/science/physics/higgs-boson" target="_blank" rel="noopener noreferrer">CERN Higgs Portal &rarr;</a></div>
  </div>
</div>
</div>

---

<!-- ==========================================================================
     ACT IV: FIRST LIGHT — RECOMBINATION & THE CMBR
     ========================================================================== -->
## Act IV: First Light: Recombination &amp; The CMBR (`08:21 – 10:38`)

<div class="ohg-step" markdown="1">
  At **T + 380,000 years**, the expanding universe cooled to roughly **3,000 K** ($\approx 2,730^\circ\text{C}$). **Meghnad Saha&rsquo;s Thermal Ionization Equation (1920)**—coupled with billions of photons per baryon—predicts the exact equilibrium where atomic nuclei captured free electrons (**Recombination**), forming neutral atoms for the first time.

  Free from Thomson-scattering electrons, light broke out (**Photon Decoupling**). Over the next 13.8 billion years, cosmic expansion stretched that warm 3,000 K glow by **$1,100\times$** down to **2.725 K microwaves**. Predicted by **Gamow, Alpher &amp; Herman (1948)** and discovered accidentally at the **Holmdel Horn Antenna (1964&ndash;65)** by **Arno Penzias &amp; Robert Wilson**, the CMBR was successively sharper-mapped by **COBE, WMAP, and Planck**. Roughly **1% of classic analog TV static snow** comes directly from this Big Bang echo!

<div class="ep01-gallery-grid">
  <div class="ep01-plate-card">
    <img src="../assets/ep01/meghnad_saha.jpg" alt="Meghnad Saha">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[HISTORICAL 1920/34] MEGHNAD SAHA</span><br>Saha Ionization Equation governs T = 3,000 K Recombination.</div>
  </div>
  <div class="ep01-plate-card">
    <img src="../assets/ep01/holmdel_horn.jpg" alt="Holmdel Horn Antenna">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[HISTORICAL 1964&ndash;65] BELL LABS</span><br>Penzias &amp; Wilson Holmdel Horn Antenna detecting 2.725 K hiss.</div>
  </div>
  <div class="ep01-plate-card">
    <img src="../assets/ep01/cobe_wmap_planck.jpg" alt="COBE WMAP Planck">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[REAL OBSERVATION] COBE &rarr; WMAP &rarr; PLANCK</span><br>Progressive angular sharpening of the Cosmic Microwave Background.<br><a class="ep01-plate-link" href="https://science.nasa.gov/mission/wmap/wmap-overview/" target="_blank" rel="noopener noreferrer">NASA WMAP &rarr;</a></div>
  </div>
  <div class="ep01-plate-card">
    <img src="../assets/ep01/planck_cmbr.jpg" alt="Planck CMBR All-Sky">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[REAL OBSERVATION] ESA PLANCK</span><br>All-sky 2.725 K map capturing inflationary density seeds.<br><a class="ep01-plate-link" href="https://www.cosmos.esa.int/web/planck" target="_blank" rel="noopener noreferrer">Official ESA Planck &rarr;</a></div>
  </div>
</div>
</div>

<!-- SIMULATION 2: INFLATION -> QGP -> BBN -> SAHA RECOMBINATION LAB -->
<div class="interactive-lab-container" id="sim-recombination">
  <div class="sim-hud-header">
    <div class="sim-hud-title">
      <span class="pulse-dot"></span>
      <span>SIMULATION LAB 02 &bull; EARLY COSMOS CHRONOMETER (INFLATION &rarr; RECOMBINATION)</span>
    </div>
    <div class="sim-hud-status">
      <span>&bull; THERMAL COOLING ENGINE</span>
    </div>
  </div>

  <div class="sim-canvas-viewport" style="height: 360px;">
    <canvas id="recombination-canvas"></canvas>
  </div>

  <div class="sim-controls-dock">
    <div class="sim-button-group">
      <button type="button" class="sim-btn recomb-phase-btn" data-phase="0">01 &bull; Inflation (10&#8315;&sup3;&#8310;&rarr;10&#8315;&sup3;&sup2;s)</button>
      <button type="button" class="sim-btn recomb-phase-btn" data-phase="1">02 &bull; Higgs Field (10&#8315;&sup1;&sup2;s)</button>
      <button type="button" class="sim-btn recomb-phase-btn" data-phase="2">03 &bull; QGP Hadrons (10&#8315;&#8310;s)</button>
      <button type="button" class="sim-btn recomb-phase-btn" data-phase="3">04 &bull; BBN Nuclei (3&ndash;20m)</button>
      <button type="button" class="sim-btn recomb-phase-btn active" data-phase="4">05 &bull; Saha Recombination (380k yr)</button>
    </div>

    <div class="sim-telemetry-grid">
      <div class="sim-tel-box">
        <div class="sim-tel-label">Cosmic Clock</div>
        <div class="sim-tel-val" id="rec-time">T + 380,000 yr</div>
      </div>
      <div class="sim-tel-box">
        <div class="sim-tel-label">Temperature</div>
        <div class="sim-tel-val" id="rec-temp" style="color: #ffd166;">3,000 K &rarr; 2.725 K</div>
      </div>
      <div class="sim-tel-box">
        <div class="sim-tel-label">Dominant State</div>
        <div class="sim-tel-val" id="rec-state" style="color: #5ce1a6;">Free &gamma; (CMBR)</div>
      </div>
      <div class="sim-tel-box" style="grid-column: span 3;">
        <div class="sim-tel-label">Mechanism</div>
        <div class="sim-tel-val" id="rec-desc" style="white-space: normal; font-size: 0.72rem; color: #cbd5e1;">Saha Ionization balance captures free electrons into neutral atoms; first light travels cleanly across 1,100&times; redshift.</div>
      </div>
    </div>
  </div>
</div>

---

<!-- ==========================================================================
     ACT V: THE COSMIC DARK AGES
     ========================================================================== -->
## Act V: The Cosmic Dark Ages &amp; Dark Matter Web (`10:38 – 11:35`)

<div class="ohg-step" markdown="1">
  After $T + 380,000\text{ years}$ a remarkable paradox unfolded: space was now completely **transparent** to light, yet pitched into **total darkness**—because not a single star had ignited (**The Cosmic Dark Ages**).

  Hidden inside this darkness, **Dark Matter** silently shaped reality. Neither emitting nor scattering photons, its immense gravity magnified Inflation&rsquo;s primordial density ripples into a colossal **Cosmic Web** of filaments—accelerating ordinary Hydrogen and Helium collapse quickly enough for stars to form within cosmic lifetimes.
</div>

---

<!-- ==========================================================================
     ACT VI: FIRST STARS, HEAVY ELEMENTS & REAL EARLY GALAXIES
     ========================================================================== -->
## Act VI: First Stars, Heavy Elements &amp; Early Galaxies (`11:35 – 14:01`)

<div class="ohg-step" markdown="1">
  - **Sequence Matters (`T + 100–200 Myr`):** Fusion does not build stars—first **self-gravity collapses** Hydrogen and Helium clouds inside Dark Matter wells to heat a **Protostar** core; only at extreme temperatures and pressures does nuclear fusion ignite (**Population III Stars**), launching **Cosmic Reionization**.
  - **B&sup2;FH (1957) &amp; Heavy-Element Alchemy:** Carbon, Oxygen, Silicon, and Iron forged inside massive stellar interiors, while elements heavier than Iron (Gold, Platinum, Uranium) forged inside **Cassiopeia A / Crab Nebula** supernovae and neutron-star mergers—codified by **Margaret Burbidge, Geoffrey Burbidge, William Fowler &amp; Fred Hoyle**. *(How stars burn inside, evolve, and shield planets follows in **Episode 2: Our Living Sun**.)*
  - **Early Galaxies Verified:** JWST&rsquo;s **MoM-z14 (`T+28 Cr`)** &amp; **JADES-GS-z14-0 (`T+29 Cr`)**, Hubble/Webb&rsquo;s **GN-z11 (`T+40 Cr`)**, and the **Hubble Ultra Deep Field (`~10,000 galaxies`)** showcase galaxy assembly in real cosmic snapshots.

<div class="ep01-gallery-grid">
  <div class="ep01-plate-card">
    <img src="../assets/ep01/fred_hoyle_b2fh.jpg" alt="Fred Hoyle B2FH">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[HISTORICAL] 1957 B&sup2;FH</span><br>Fred Hoyle &amp; stellar nucleosynthesis pioneers.</div>
  </div>
  <div class="ep01-plate-card">
    <img src="../assets/ep01/cas_a.jpg" alt="Cassiopeia A">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[REAL OBSERVATION] CASSIOPEIA A</span><br>Supernova remnant dispersing heavy-element stardust.</div>
  </div>
  <div class="ep01-plate-card">
    <img src="../assets/ep01/crab_nebula.jpg" alt="Crab Nebula M1">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[REAL OBSERVATION] HUBBLE M1</span><br>Authentic Crab Nebula pulsar wind &amp; ejecta filament shell.<br><a class="ep01-plate-link" href="https://esahubble.org/images/heic0515a/" target="_blank" rel="noopener noreferrer">ESA/Hubble heic0515a &rarr;</a></div>
  </div>
  <div class="ep01-plate-card">
    <img src="../assets/ep01/hudf_10k.jpg" alt="Hubble Ultra Deep Field">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[REAL OBSERVATION] HUDF</span><br>~10,000 galaxies glowing across one tiny patch of sky.<br><a class="ep01-plate-link" href="https://esahubble.org/images/heic0611b/" target="_blank" rel="noopener noreferrer">ESA/Hubble heic0611b &rarr;</a></div>
  </div>
</div>
</div>

---

<!-- ==========================================================================
     ACT VII: DARK ENERGY & THE BIRTH OF OUR SOLAR SYSTEM
     ========================================================================== -->
## Act VII: Dark Energy &amp; The Birth of Our Solar System (`14:01 – 17:07`)

<div class="ohg-step" markdown="1">
  - **The 1998 Dark Energy Twist (`T + 8–9 Byr` / `5–6 BYA`):** Measuring Type Ia supernovae like **SN 1994D**, astronomers discovered cosmic expansion is **accelerating**, not slowing. Planck pegs the cosmic budget at **68% Dark Energy**, **27% Dark Matter**, and just **5% Normal Matter**.
  - **Solar System Birth (`T + 9.2 Byr` / `4.6 BYA`):** When our Solar System began forming, the Universe had already lived **two-thirds of its total history**. Inside an **Orion Nebula / Pillars of Creation**-like stellar nursery, a passing supernova shockwave triggered cloud collapse into a flat spinning **Solar Nebula**—mirrored today by **ALMA&rsquo;s direct image of young star HL Tau**.
  - **99.8% Sun vs. Planetary Sorting:** Over $99.8\%$ of nebular mass ignited our **Protosun**; fierce early solar winds pushed light H &amp; He outward to build **Gas Giants (Jupiter, Saturn)** while heavier rocky silicates condensed near the Sun to form **Earth**—and our blood&rsquo;s Iron, bone Calcium, and breathable Oxygen were forged in ancient stars.

<div class="ep01-gallery-grid">
  <div class="ep01-plate-card">
    <img src="../assets/ep01/sn1994d.jpg" alt="SN 1994D">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[REAL OBSERVATION] SN 1994D</span><br>Type Ia standard candle revealing Dark Energy acceleration.<br><a class="ep01-plate-link" href="https://esahubble.org/images/opo9919i/" target="_blank" rel="noopener noreferrer">ESA/Hubble opo9919i &rarr;</a></div>
  </div>
  <div class="ep01-plate-card">
    <img src="../assets/ep01/orion_nebula.jpg" alt="Orion Nebula">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[REAL OBSERVATION] ORION M42</span><br>Stellar nursery rich with supernova heavy elements.<br><a class="ep01-plate-link" href="https://science.nasa.gov/mission/hubble/" target="_blank" rel="noopener noreferrer">NASA Hubble Archive &rarr;</a></div>
  </div>
  <div class="ep01-plate-card">
    <img src="../assets/ep01/pillars_creation.jpg" alt="Pillars of Creation">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[REAL OBSERVATION] EAGLE NEBULA</span><br>Dense molecular pillars collapsing into protostars.<br><a class="ep01-plate-link" href="https://esahubble.org/images/heic1501a/" target="_blank" rel="noopener noreferrer">ESA/Hubble heic1501a &rarr;</a></div>
  </div>
  <div class="ep01-plate-card">
    <img src="../assets/ep01/alma_hl_tau.jpg" alt="ALMA HL Tau">
    <div class="ep01-plate-meta"><span class="ep01-plate-badge">[REAL OBSERVATION] ALMA HL TAU</span><br>Young star&rsquo;s spinning protoplanetary disk carving planet gaps.<br><a class="ep01-plate-link" href="https://www.eso.org/public/news/eso1436/" target="_blank" rel="noopener noreferrer">Official ESO ALMA eso1436 &rarr;</a></div>
  </div>
</div>
</div>

<!-- SIMULATION 3: 3D SOLAR NEBULA & PROTOPLANETARY SORTING STAGE -->
<div class="stellar-genesis-stage" id="stellar-genesis-stage" data-phase="3">
  <div class="stellar-stage-top">
    <div class="stellar-stage-badge">
      <span class="pulse-dot"></span>
      <span>SIMULATION LAB 03 &bull; 3D SOLAR NEBULA &amp; PLANETARY SORTING (T + 9.2 BYR)</span>
    </div>
    <div class="stellar-stage-controls">
      <button type="button" class="stellar-phase-btn" data-phase="0">01 &bull; Molecular Cloud</button>
      <button type="button" class="stellar-phase-btn" data-phase="1">02 &bull; HL Tau Disk</button>
      <button type="button" class="stellar-phase-btn" data-phase="2">03 &bull; 99.8% Protosun</button>
      <button type="button" class="stellar-phase-btn active" data-phase="3">04 &bull; Planetary Sorting</button>
    </div>
  </div>

  <div class="stellar-viewport-wrap" style="height: 460px;">
    <canvas id="stellar-stage-canvas"></canvas>

    <div class="stellar-hud-overlay">
      <div class="stellar-hud-card" id="stellar-hud-card">
        <div class="stellar-hud-header" id="stellar-phase-title">PLANETARY SORTING (ROCKY VS GAS)</div>
        <div class="stellar-tel-row"><span class="tel-k">Epoch:</span><span class="tel-v" id="tel-era">4.50 Billion Years Ago</span></div>
        <div class="stellar-tel-row"><span class="tel-k">Thermal State:</span><span class="tel-v" id="tel-core-temp">Frost Line ~ 170 K</span></div>
        <div class="stellar-tel-row"><span class="tel-k">Mass Budget:</span><span class="tel-v" id="tel-core-density">0.2% Remnant Debris</span></div>
        <div class="stellar-tel-row"><span class="tel-k">Physics:</span><span class="tel-v" id="tel-phys-state">Rocky Inner &middot; Gas Giants Outer</span></div>
        <div class="stellar-tel-row"><span class="tel-k">Mission Ref:</span><span class="tel-v" id="tel-astro">Goldilocks &amp; Jupiter Fossil</span></div>
      </div>
    </div>

    <div class="stellar-drag-hint">
      <span>&#10022; DRAG TO ORBIT 3D SOLAR NEBULA</span>
    </div>
  </div>

  <div class="stellar-stage-footer">
    <div class="stellar-phase-narrative" id="stellar-phase-narrative">
      Solar winds push H/He gas outward (Jupiter &amp; Saturn), leaving heavy silicates near the Sun to build Earth.
    </div>
  </div>
</div>

---

<!-- ==========================================================================
     ACT VIII: EPILOGUE — HOW DO WE KNOW? & BRIDGE TO EPISODE 2
     ========================================================================== -->
## Act VIII (Epilogue): How Do We Know? (`17:07 – 19:12`)

<div class="ohg-step" markdown="1">
  Modern cosmology stands on **three observational pillars** plus an **emerging fourth witness**:
  1. **Expanding Universe (Hubble&ndash;Lema&icirc;tre Law):** Galaxy redshift scales linearly with distance ($v = H_0 d$).
  2. **Cosmic Microwave Background (`2.725 K` CMBR):** Discovered by Penzias &amp; Wilson (1964&ndash;65) and mapped across the sky by COBE, WMAP, and Planck.
  3. **Primordial Element Abundances (BBN Match):** Measured cosmic Hydrogen (~75%), Helium-4 (~25%), Deuterium, and Lithium-7 precisely match Big Bang Nucleosynthesis calculations.
  4. **Cosmic Evolution &amp; Gravitational Waves:** Ancient quasars/galaxies differ starkly from nearby galaxies, while LIGO / future **eLISA** Gravitational Waves add a fresh standard-siren ruler of expansion.

<div class="ohg-callout ohg-callout--warn" markdown="1">
  <div class="ohg-callout-title">Next Chapter Bridge &rarr; Episode 02: Our Living Sun <span class="ohg-pill ohg-pill--warn">Coming Next</span></div>
  Having traced 13.8 billion years from Singularity to the 4.6 BYA birth of our Solar System, <strong>Episode 02</strong> steps inside <strong>Our Living Sun</strong>—exploring pp-chain fusion, helioseismology, the Tachocline dynamo, Carrington-class flares, Aditya-L1, and Earth&rsquo;s protective Geodynamo!
</div>
</div>

---

## Official NASA, ESA, Webb, CERN, ALMA &amp; LIGO Archives

Explore the primary observatory portals and particle physics datasets backing Episode 01:

<div class="ep01-archives-grid">
  <a class="ep01-archive-card" href="https://science.nasa.gov/mission/webb/" target="_blank" rel="noopener noreferrer">
    <span class="ep01-archive-org">NASA / ESA / CSA</span>
    <span class="ep01-archive-name">James Webb Space Telescope (JWST)</span>
    <span class="ep01-archive-desc">Infrared deep-field portal featuring JADES-GS-z14-0 (weic2415) &amp; Cosmic Dawn galaxies.</span>
  </a>
  <a class="ep01-archive-card" href="https://esawebb.org/news/weic2415/" target="_blank" rel="noopener noreferrer">
    <span class="ep01-archive-org">ESA / WEBB RELEASE</span>
    <span class="ep01-archive-name">JADES-GS-z14-0 Discovery (290 Myr)</span>
    <span class="ep01-archive-desc">Official ESA/Webb NIRCam + NIRSpec spectroscopic confirmation release.</span>
  </a>
  <a class="ep01-archive-card" href="https://science.nasa.gov/mission/hubble/" target="_blank" rel="noopener noreferrer">
    <span class="ep01-archive-org">NASA / ESA HUBBLE</span>
    <span class="ep01-archive-name">Hubble Space Telescope Archive</span>
    <span class="ep01-archive-desc">Hubble Ultra Deep Field (heic0611b), Crab Nebula M1 (heic0515a) &amp; SN 1994D.</span>
  </a>
  <a class="ep01-archive-card" href="https://sdo.gsfc.nasa.gov/" target="_blank" rel="noopener noreferrer">
    <span class="ep01-archive-org">NASA GODDARD</span>
    <span class="ep01-archive-name">Solar Dynamics Observatory (SDO)</span>
    <span class="ep01-archive-desc">Real-time EUV AIA 171&Aring; imagery of our Sun (8m 20s light-travel bridge to Episode 2).</span>
  </a>
  <a class="ep01-archive-card" href="https://home.cern/science/physics/higgs-boson" target="_blank" rel="noopener noreferrer">
    <span class="ep01-archive-org">CERN &bull; ATLAS &amp; CMS</span>
    <span class="ep01-archive-name">The Higgs Boson (&ldquo;God Particle&rdquo;)</span>
    <span class="ep01-archive-desc">Official CERN breakdown of the Higgs Field, symmetry breaking &amp; particle mass.</span>
  </a>
  <a class="ep01-archive-card" href="https://home.cern/science/experiments/alice" target="_blank" rel="noopener noreferrer">
    <span class="ep01-archive-org">CERN LHC EXPERIMENT</span>
    <span class="ep01-archive-name">ALICE Quark-Gluon Plasma Collider</span>
    <span class="ep01-archive-desc">Heavy-ion collision physics recreating primordial matter (&lt; 10&sup1;&sup2; K transition).</span>
  </a>
  <a class="ep01-archive-card" href="https://www.cosmos.esa.int/web/planck" target="_blank" rel="noopener noreferrer">
    <span class="ep01-archive-org">ESA COSMIC VISION</span>
    <span class="ep01-archive-name">Planck CMBR &amp; WMAP Mission Heritage</span>
    <span class="ep01-archive-desc">Precision 2.725 K Cosmic Microwave Background sky maps &amp; 68/27/5 energy budget.</span>
  </a>
  <a class="ep01-archive-card" href="https://www.eso.org/public/news/eso1436/" target="_blank" rel="noopener noreferrer">
    <span class="ep01-archive-org">ESO / ALMA ARRAY</span>
    <span class="ep01-archive-name">HL Tau Protoplanetary Disk (eso1436)</span>
    <span class="ep01-archive-desc">Direct millimeter observation of concentric dust rings sculpting nascent planets.</span>
  </a>
  <a class="ep01-archive-card" href="https://www.ligo.caltech.edu/" target="_blank" rel="noopener noreferrer">
    <span class="ep01-archive-org">CALTECH / MIT</span>
    <span class="ep01-archive-name">LIGO Gravitational-Wave Observatory</span>
    <span class="ep01-archive-desc">Direct spacetime-ripple astronomy bypassing the opaque 380,000-year plasma fog wall.</span>
  </a>
  <a class="ep01-archive-card" href="https://www.cosmos.esa.int/web/lisa" target="_blank" rel="noopener noreferrer">
    <span class="ep01-archive-org">ESA SPACE MISSION</span>
    <span class="ep01-archive-name">LISA &amp; eLISA Triangular Array</span>
    <span class="ep01-archive-desc">1M-km space laser interferometer for low-frequency cosmic gravitational waves.</span>
  </a>
  <a class="ep01-archive-card" href="https://icecube.wisc.edu/" target="_blank" rel="noopener noreferrer">
    <span class="ep01-archive-org">ANTARCTICA &bull; NSF</span>
    <span class="ep01-archive-name">IceCube South Pole Observatory</span>
    <span class="ep01-archive-desc">Cubic-kilometer neutrino &amp; dark-matter ice detector (UPSC Prelims 2015 Q30).</span>
  </a>
  <a class="ep01-archive-card" href="https://www.isro.gov.in/AstroSat.html" target="_blank" rel="noopener noreferrer">
    <span class="ep01-archive-org">ISRO INDIA</span>
    <span class="ep01-archive-name">AstroSat Multi-Wavelength Observatory</span>
    <span class="ep01-archive-desc">India&rsquo;s 650 km space observatory imaging high-energy cosmic phenomena.</span>
  </a>
  <a class="ep01-archive-card" href="https://science.nasa.gov/mission/juno/" target="_blank" rel="noopener noreferrer">
    <span class="ep01-archive-org">NASA JPL</span>
    <span class="ep01-archive-name">NASA Juno Jupiter Mission</span>
    <span class="ep01-archive-desc">Unlocking our 4.6 BYA Solar Nebula composition (UPSC Mains GS-1 2017 Q18).</span>
  </a>
  <a class="ep01-archive-card" href="https://images.nasa.gov/" target="_blank" rel="noopener noreferrer">
    <span class="ep01-archive-org">NASA PUBLIC DOMAIN</span>
    <span class="ep01-archive-name">NASA Image &amp; Video Library</span>
    <span class="ep01-archive-desc">Complete searchable archive of raw mission photography and telemetry.</span>
  </a>
</div>

---

## Verified UPSC CSE PYQ Archive (21 Cards &bull; Prelims &amp; Mains)

<div class="ep01-pyq-filters">
  <button type="button" class="pyq-filter-btn active" data-filter="all">All Cards (21)</button>
  <button type="button" class="pyq-filter-btn" data-filter="prelims">Prelims Only (19)</button>
  <button type="button" class="pyq-filter-btn" data-filter="mains">Mains Answers (2)</button>
  <button type="button" class="pyq-filter-btn" data-filter="ca">[CA] Current Affairs Triggers</button>
  <button type="button" class="pyq-filter-btn" data-filter="static">[STATIC] Core Concepts</button>
</div>

<div class="ep01-pyq-grid" id="ep01-pyq-grid"></div>

<!-- ==========================================================================
     CLIENT-SIDE MODULE CONTROLLER
     ========================================================================== -->
<script type="module">
import {
  initCosmicCinemaStudio,
  initRedshiftSimulator,
  initEp01RecombinationLab,
  initEp01SolarNebulaStage,
  initEp01PyqExplorer,
} from '../javascripts/cosmic-sims.js';

function runCosmicEngines() {
  initCosmicCinemaStudio();
  initRedshiftSimulator();
  initEp01RecombinationLab();
  initEp01SolarNebulaStage();
  initEp01PyqExplorer();
  if (typeof window.renderMathEverywhere === 'function') {
    window.renderMathEverywhere();
  }
}

runCosmicEngines();
window.initCosmicSims = runCosmicEngines;

const doc$ = (typeof document$ !== 'undefined') ? document$ : (typeof window.document$ !== 'undefined' ? window.document$ : null);
if (doc$) {
  doc$.subscribe(runCosmicEngines);
}
</script>
