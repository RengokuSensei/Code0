/**
 * ADVANCED ANALYSIS — Episode 01: The Cosmic Dawn (v2 Master Broadcast Engine)
 * Syncs the 8-Act documentary (19:12.42) with StageCore, CartoonRig, Three.js starfields,
 * verified NASA/ESA/JWST imagery, live KaTeX formula HUD, bilingual Hinglish/English subtitles,
 * streamable voiceover audio (acts 1..8), and interactive Simulation Labs + 21 UPSC PYQs.
 */
import * as THREE from 'three';
import { StageCore as SC } from './stage_core_es.js';
import { CartoonRig as CR } from './cartoon_rig_es.js';

const W = 1920;
const H = 1080;

const PAL = {
  bg: '#050814',
  gold: '#FFD166',
  cyan: '#5AD2FF',
  cream: '#F5EFE4',
  muted: '#9FB0CC',
  mint: '#5CE1A6',
  violet: '#A87BFF',
  rose: '#FF6B8B',
  amber: '#FF9F43',
};

const assetUrl = (rel) => new URL(`../assets/ep01/${rel}`, import.meta.url).href;

const PLATE_NAMES = [
  'nasa_sdo_sun.jpg', 'hubble_orbit.jpg', 'jwst_gn_z11.jpg', 'jwst_jades_z14.jpg',
  'jwst_mom_z14.jpg', 'lemaitre_1927.jpg', 'hubble_1929.jpg', 'wmap_timeline.jpg',
  'cern_alice_qgp.jpg', 'meghnad_saha.jpg', 'planck_cmbr.jpg', 'cobe_wmap_planck.jpg',
  'holmdel_horn.jpg', 'crab_nebula.jpg', 'cas_a.jpg', 'fred_hoyle_b2fh.jpg',
  'hudf_10k.jpg', 'sn1994d.jpg', 'orion_nebula.jpg', 'pillars_creation.jpg', 'alma_hl_tau.jpg',
];

function createImageCache() {
  const cache = {};
  PLATE_NAMES.forEach((name) => {
    const key = name.replace('.jpg', '');
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = assetUrl(name);
    cache[key] = img;
  });
  return cache;
}

export const ACT_DEFINITIONS_EP01 = [
  { id: 1, title: 'Act I: Looking Back in Time', subtitle: 'Light Travel, Redshift & Hubble/Webb Snapshots', start: 0.00, end: 153.38, duration: 153.38, color: '#5AD2FF', audio: 'audio/act01.mp3', obs: 'NASA SDO • Hubble • JWST' },
  { id: 2, title: 'Act II: Singularity, Big Bang & Inflation', subtitle: 'Lemaître, Hubble, Hoyle, Alan Guth (10⁻³⁶ → 10⁻³² s)', start: 153.38, end: 358.56, duration: 205.18, color: '#A87BFF', audio: 'audio/act02.mp3', obs: 'WMAP • Planck • Guth Model' },
  { id: 3, title: 'Act III: Forces, QGP & First Nuclei', subtitle: 'Four Forces, CERN ALICE QGP, BBN (75% H / 25% He)', start: 358.56, end: 501.19, duration: 142.63, color: '#FF9F43', audio: 'audio/act03.mp3', obs: 'CERN ALICE • BBN Window' },
  { id: 4, title: 'Act IV: First Light & The CMBR', subtitle: 'Saha Recombination (3,000 K), Holmdel Horn & Planck', start: 501.19, end: 638.90, duration: 137.71, color: '#FFD166', audio: 'audio/act04.mp3', obs: 'Holmdel • COBE • Planck' },
  { id: 5, title: 'Act V: The Cosmic Dark Ages', subtitle: '380k-Yr Transparent Void & Dark Matter Cosmic Web', start: 638.90, end: 695.56, duration: 56.66, color: '#7B9ACC', audio: 'audio/act05.mp3', obs: 'IceCube • Lensing Web' },
  { id: 6, title: 'Act VI: First Stars & Early Galaxies', subtitle: 'Pop III Ignition, B²FH Supernovae & HUDF (10k Galaxies)', start: 695.56, end: 841.50, duration: 145.94, color: '#FF6B8B', audio: 'audio/act06.mp3', obs: 'Cas A • Crab Nebula • HUDF' },
  { id: 7, title: 'Act VII: Dark Energy & Solar System Birth', subtitle: 'SN 1994D, 68/27/5 Budget, Orion & ALMA HL Tau Disk', start: 841.50, end: 1027.60, duration: 186.10, color: '#5CE1A6', audio: 'audio/act07.mp3', obs: 'SN 1994D • ALMA HL Tau' },
  { id: 8, title: 'Act VIII: How Do We Know? (Epilogue)', subtitle: '4 Cosmological Pillars & Bridge to Episode 2 (Our Sun)', start: 1027.60, end: 1152.42, duration: 124.82, color: '#FFD166', audio: 'audio/act08.mp3', obs: 'Hubble • Planck • LIGO • SDO' },
];

export const FORMULA_CUES_EP01 = [
  { time: 13.0, endTime: 46.0, title: 'Look-Back Light Delay (Sun → Earth)', katex: 't = \\frac{d_{\\odot}}{c} \\approx 8\\text{ min } 20\\text{ sec}', desc: 'Sunlight crossing 1 AU reaches Earth ~8m 20s later—telescope vision always peers into the past.' },
  { time: 47.2, endTime: 79.0, title: 'Cosmological Redshift Stretching', katex: 'z = \\frac{\\lambda_{\\text{obs}} - \\lambda_{\\text{emit}}}{\\lambda_{\\text{emit}}}, \\quad E = \\frac{h c}{\\lambda}', desc: 'Expanding spacetime stretches photon wavelengths; frequency and energy decrease continuously.' },
  { time: 227.0, endTime: 286.0, title: 'Einstein Field Equations & Singularity Limit', katex: 'G_{\\mu\\nu} = \\frac{8\\pi G}{c^4} T_{\\mu\\nu}, \\quad V \\to 0 \\Rightarrow \\rho \\to \\infty', desc: 'At T = 0, known general relativity predicts infinite density before space and time expand.' },
  { time: 286.5, endTime: 358.5, title: 'Inflation & Pair-Production Reheating', katex: 'a(t) \\propto e^{H t} \\;(10^{-36}\\text{–}10^{-32}\\text{ s}), \\quad E = mc^2', desc: 'Exponential inflation stretches quantum fluctuations into cosmic galaxy seeds and reheats the universe.' },
  { time: 360.0, endTime: 414.0, title: 'Electroweak Symmetry & Higgs Field Mass', katex: 'v \\approx 246\\text{ GeV} \\implies m_f = \\frac{y_f\\, v}{\\sqrt{2}} \\;(t \\sim 10^{-12}\\text{ s})', desc: 'Quarks, electrons & W/Z bosons interact with the nonzero Higgs Field to gain rest mass; photons remain massless.' },
  { time: 414.5, endTime: 495.0, title: 'Baryon Asymmetry & Big Bang Nucleosynthesis', katex: '\\eta = \\frac{n_B - n_{\\bar{B}}}{n_\\gamma} \\approx 6\\times 10^{-10}, \\quad 75\\%\\;{}^1\\text{H} + 25\\%\\;{}^4\\text{He}', desc: 'Higgs + gluon binding forge protons/neutrons; 1 extra matter particle per billion pairs survives into BBN.' },
  { time: 515.0, endTime: 591.0, title: 'Saha Thermal Ionization & CMBR Stretch', katex: 'T(z) = T_0(1+z) \\implies 3,000\\text{ K} \\xrightarrow{1,100\\times} 2.725\\text{ K}', desc: 'Meghnad Saha (1920) predicts neutral atom lock-in at 3,000 K (T + 380,000 yr), freeing first light.' },
  { time: 738.0, endTime: 783.0, title: 'B²FH Heavy-Element Synthesis', katex: '\\text{p-p / Triple-}\\alpha \\;({}^{12}\\text{C} \\to {}^{56}\\text{Fe}) \\;+\\; r\\text{-Process (Au, U)}', desc: 'Elements up to iron form inside stars; gold, platinum & uranium form in supernovae & NS mergers.' },
  { time: 882.0, endTime: 960.0, title: 'Cosmic Energy Budget (Planck)', katex: '\\Omega_{\\Lambda}=68\\%\\text{ DE},\\; \\Omega_{\\text{DM}}=27\\%,\\; \\Omega_{b}=5\\%\\text{ Matter}', desc: 'SN 1994D (1998) proved dark energy accelerates expansion while local gravity collapses solar clouds.' },
  { time: 1046.5, endTime: 1122.0, title: 'Hubble–Lemaître Expansion Law', katex: 'v = H_0\\, d \\quad\\&\\quad \\text{Standard Sirens (GW)}', desc: 'Linear redshift-distance relation confirmed independently alongside CMBR, BBN & LIGO/eLISA.' },
];

export const NARRATION_CUES_EP01 = [
  { act: 1, start: 0.00, end: 13.59, badge: 'ACT I • LOOKING BACK IN TIME',
    hi: 'रात को टिमटिमाते तारे देखने में कितने खूबसूरत लगते हैं... पर जब हम उन्हें देखते हैं, तो असल में हम <span class="hl-cyan">समय में पीछे</span> देख रहे होते हैं।',
    en: 'Twinkling stars look enchanting at night—yet whenever we gaze up, we are actually looking <span class="hl-cyan">backward in time</span>.' },
  { act: 1, start: 13.59, end: 28.69, badge: 'ACT I • SUN LIGHT DELAY (8m 20s)',
    hi: 'सूरज से धरती तक रोशनी को पहुँचने में लगभग <span class="hl-gold">8 मिनट 20 सेकंड</span> लगते हैं—हम 8m 20s पहले का सूरज देखते हैं!',
    en: 'Sunlight takes <span class="hl-gold">8 minutes 20 seconds</span> to reach Earth—we never see the Sun in the present instant!' },
  { act: 1, start: 28.69, end: 47.25, badge: 'ACT I • COSMIC JOURNEY QUESTION',
    hi: 'रोशनी के सहारे हम समय में कितनी दूर तक झाँक सकते हैं? आज हम चलेंगे <span class="hl-cyan">Big Bang से सौरमंडल के जन्म</span> तक!',
    en: 'How far back can starlight carry us? Today we journey from the <span class="hl-cyan">Big Bang to our Solar System’s birth</span>.' },
  { act: 1, start: 47.25, end: 79.03, badge: 'ACT I • COSMOLOGICAL REDSHIFT',
    hi: 'प्रकाश के नीचे खुद space stretch होता है—wavelength लंबी, frequency कम, ऊर्जा कम। इसे <span class="hl-rose">Cosmological Redshift</span> कहते हैं।',
    en: 'Space stretches beneath traveling photons—lengthening wavelength, dropping frequency & energy: <span class="hl-rose">Cosmological Redshift</span>.' },
  { act: 1, start: 79.03, end: 115.15, badge: 'ACT I • HUBBLE & JWST SNAPSHOTS',
    hi: 'Hubble ने <span class="hl-cyan">GN-z11 (T+40 Cr)</span> और James Webb ने <span class="hl-gold">JADES-GS-z14-0 (T+29 Cr)</span> व <span class="hl-rose">MoM-z14 (T+28 Cr)</span> कैद कीं!',
    en: 'Hubble imaged <span class="hl-cyan">GN-z11 (T+400 Myr)</span> while JWST broke deeper records: <span class="hl-gold">JADES-GS-z14-0 (290 Myr)</span> & <span class="hl-rose">MoM-z14 (280 Myr)</span>.' },
  { act: 1, start: 115.15, end: 153.38, badge: 'ACT I • OPAQUE PLASMA WALL (3.8L YR)',
    hi: 'कोई EM दूरबीन <span class="hl-gold">T+3.8 लाख साल</span> से पहले नहीं देख सकती—घना प्लाज़्मा कोहरा! सिर्फ़ <span class="hl-emerald">Gravitational Waves</span> पार जा सकती हैं।',
    en: 'No optical, IR, or radio telescope sees past the <span class="hl-gold">380,000-yr Plasma Wall</span>—only <span class="hl-emerald">Gravitational Waves</span> pass through!' },

  { act: 2, start: 153.38, end: 227.18, badge: 'ACT II • LEMAÎTRE, HUBBLE & HOYLE',
    hi: '1927 <span class="hl-gold">Georges Lemaître</span> ("primeval atom"), 1929 <span class="hl-cyan">Edwin Hubble</span>, 1949 Fred Hoyle का "Big Bang" और <span class="hl-emerald">WMAP/Planck: 13.8 अरब साल</span>!',
    en: '1927 <span class="hl-gold">Lemaître’s primeval atom</span>, 1929 <span class="hl-cyan">Hubble’s expansion</span>, Hoyle’s 1949 nickname & <span class="hl-emerald">Planck’s 13.8 BYR age</span>.' },
  { act: 2, start: 227.18, end: 286.68, badge: 'ACT II • POINT OF SINGULARITY (T = 0)',
    hi: 'अक्षर <i>i</i> के बिंदु में 10²¹ protons समा सकते हैं—पर पूरा observable universe एक proton से भी सूक्ष्म <span class="hl-violet">Point of Singularity</span> पर था!',
    en: 'The dot above "i" fits 10²¹ protons—yet the whole observable cosmos began smaller than a proton at the <span class="hl-violet">Singularity</span>.' },
  { act: 2, start: 286.68, end: 358.56, badge: 'ACT II • COSMIC INFLATION & REHEATING',
    hi: '<span class="hl-cyan">10⁻³⁶ से 10⁻³² सेकंड</span> में Alan Guth की Cosmic Inflation! Quantum fluctuations पूरे ब्रह्मांड में फैलीं व <span class="hl-gold">E = mc² Reheating</span> से कण बने।',
    en: 'Between <span class="hl-cyan">10⁻³⁶ & 10⁻³² s</span>, Alan Guth’s Inflation stretched quantum fluctuations into galaxy seeds & <span class="hl-gold">E = mc² Reheating</span> particles.' },

  { act: 3, start: 358.56, end: 414.56, badge: 'ACT III • FOUR FORCES, HIGGS FIELD & CERN QGP',
    hi: '10⁻¹²s पर <span class="hl-gold">Higgs Field ("God Particle")</span> से कणों को mass मिला! फिर CERN ALICE जैसा <span class="hl-cyan">QGP</span> ठंडा होकर <span class="hl-gold">uud Proton व ddu Neutron</span> बना।',
    en: 'At 10⁻¹² s, fundamental particles interacted with the <span class="hl-gold">Higgs Field</span> to gain rest mass; at 10⁻⁶ s QGP confined quarks into <span class="hl-gold">protons & neutrons</span>.' },
  { act: 3, start: 414.56, end: 501.19, badge: 'ACT III • ANTIMATTER WAR & BBN',
    hi: 'हर 1 अरब जोड़ियों में 1 अतिरिक्त matter बचा! <span class="hl-emerald">T+3–20 मिनट (BBN)</span>: 75% Hydrogen + 25% Helium—पर free electrons के कारण चमकता कोहरा!',
    en: '1 extra matter particle per billion pairs survived! <span class="hl-emerald">BBN (3–20 min)</span> built 75% H & 25% He inside opaque Thomson fog.' },

  { act: 4, start: 501.19, end: 591.09, badge: 'ACT IV • SAHA RECOMBINATION & CMBR',
    hi: '<span class="hl-gold">T+3.8 लाख साल (3,000 K)</span>: मेघनाद साहा के समीकरण के अनुसार neutral atoms बने, photons आज़ाद हुए और <span class="hl-cyan">1,100× खिंचकर 2.725 K CMBR</span> बने!',
    en: 'At <span class="hl-gold">380k yr (3,000 K)</span>, Meghnad Saha’s balance formed neutral atoms; decoupled light stretched 1,100× to <span class="hl-cyan">2.725 K CMBR</span>.' },
  { act: 4, start: 591.09, end: 638.90, badge: 'ACT IV • HOLMDEL HORN & TV STATIC',
    hi: '1948 Gamow/Alpher/Herman की भविष्यवाणी, 1964–65 Penzias & Wilson <span class="hl-gold">Holmdel Horn</span> खोज, COBE/WMAP/Planck—और <span class="hl-cyan">1% TV Static</span>!',
    en: 'Predicted 1948; captured accidentally at <span class="hl-gold">Holmdel Horn (1964–65)</span>, refined by COBE/WMAP/Planck—even <span class="hl-cyan">1% of analog TV snow</span>!' },

  { act: 5, start: 638.90, end: 695.56, badge: 'ACT V • COSMIC DARK AGES & WEB',
    hi: 'अंतरिक्ष पारदर्शी होकर भी घना अंधेरा (<span class="hl-violet">Cosmic Dark Ages</span>)! तब अदृश्य <span class="hl-cyan">Dark Matter</span> ने विशाल मकड़ी का जाला (Cosmic Web) बुना।',
    en: 'Space turned transparent yet pitch black (<span class="hl-violet">Dark Ages</span>)—invisible <span class="hl-cyan">Dark Matter</span> wove the gravitational Cosmic Web.' },

  { act: 6, start: 695.56, end: 783.56, badge: 'ACT VI • POP III STARS & B²FH FORGE',
    hi: '<span class="hl-gold">T+10–20 Cr</span>: पहले gravity collapse → Protostar → Fusion (<span class="hl-cyan">Pop III Stars</span>)! B²FH (1957) और Cas A / Crab Nebula supernovae ने भारी तत्व बनाए।',
    en: '<span class="hl-gold">100–200 Myr</span>: Gravity collapse → Protostar → Fusion (<span class="hl-cyan">Pop III</span>). B²FH supernovae seeded C, O, Fe, Au & U.' },
  { act: 6, start: 783.56, end: 841.50, badge: 'ACT VI • FIRST GALAXIES & HUDF',
    hi: 'असली सबूत: <span class="hl-rose">MoM-z14 (T+28 Cr)</span>, <span class="hl-gold">JADES-GS-z14-0 (T+29 Cr)</span>, <span class="hl-cyan">GN-z11 (T+40 Cr)</span> और <span class="hl-emerald">Hubble Ultra Deep Field (10,000 galaxies)</span>!',
    en: 'Verified cosmos: <span class="hl-rose">MoM-z14</span>, <span class="hl-gold">JADES-GS-z14-0</span>, <span class="hl-cyan">GN-z11</span> & <span class="hl-emerald">10,000 galaxies in the Hubble Ultra Deep Field</span>.' },

  { act: 7, start: 841.50, end: 900.00, badge: 'ACT VII • DARK ENERGY (68/27/5)',
    hi: '1998 <span class="hl-rose">SN 1994D</span> से खुलासा—expansion तेज़ हो रहा है! ऊर्जा बजट: <span class="hl-violet">68% Dark Energy</span>, <span class="hl-cyan">27% Dark Matter</span>, <span class="hl-gold">5% Normal Matter</span>।',
    en: '1998 <span class="hl-rose">SN 1994D</span> proved accelerating expansion: <span class="hl-violet">68% Dark Energy</span>, <span class="hl-cyan">27% Dark Matter</span>, <span class="hl-gold">5% Normal Matter</span>.' },
  { act: 7, start: 900.00, end: 1027.60, badge: 'ACT VII • SOLAR NEBULA & HL TAU (4.6 BYA)',
    hi: '<span class="hl-gold">T+9.2 अरब साल (4.6 BYA)</span>: Orion जैसी नर्सरी में supernova shock → spinning Solar Nebula (<span class="hl-amber">ALMA HL Tau</span>) → 99.8% सूर्य, Rocky Planets & Gas Giants!',
    en: '<span class="hl-gold">4.6 BYA</span> (cosmos 2/3 old): Supernova-triggered <span class="hl-amber">ALMA-style Solar Nebula</span> -> 99.8% Sun, inner Rocky Worlds, outer Gas Giants & Earth’s Fe/Ca/O₂.' },

  { act: 8, start: 1027.60, end: 1122.00, badge: 'ACT VIII • 4 COSMOLOGICAL PILLARS',
    hi: 'हम कैसे जानते हैं? 1. <span class="hl-cyan">Hubble–Lemaître (v=H₀d)</span>  2. <span class="hl-gold">2.725 K CMBR</span>  3. <span class="hl-emerald">BBN H/He/D/Li</span>  4. <span class="hl-violet">Quasars & Gravitational Waves</span>!',
    en: 'Four independent pillars: 1. <span class="hl-cyan">v = H₀ d</span>, 2. <span class="hl-gold">2.725 K CMBR</span>, 3. <span class="hl-emerald">BBN abundances</span>, 4. <span class="hl-violet">Quasars & Gravitational Waves</span>.' },
  { act: 8, start: 1122.00, end: 1152.42, badge: 'ACT VIII • EPISODE 2 SUN BRIDGE',
    hi: '13.8 अरब साल की इस गाथा ने जन्म दिया हमारे सूर्य को—अगले episode में हम <span class="hl-gold">तारे के अंदर</span> झाँकेंगे। मिलते हैं <span class="hl-cyan">Episode 2</span> में!',
    en: 'All 13.8 billion years led to our living Sun—next in <span class="hl-cyan">Episode 2</span>, we step inside <span class="hl-gold">how stars are born, shine, and die</span>.' },
];

export const UPSC_PYQ_BANK_EP01 = [
  { n: 1, tag: 'UPSC PRELIMS 2021', type: 'prelims', ca: false, act: 'Act I • Look-Back Time',
    q: 'Why are astronomical distances measured in light-years?',
    opts: '(a) Interstellar distances do not change  (b) Gravity does not change  (c) Light always travels in straight line  (d) Speed of light is always same',
    ans: '(d) Speed of light in vacuum is invariant (~3×10⁸ m/s), making light-time a universal cosmic yardstick.' },
  { n: 2, tag: 'UPSC PRELIMS 2019 · Q44', type: 'prelims', ca: true, act: 'Act II • Singularity',
    q: "Terms 'Event Horizon', 'Singularity', 'String Theory' & 'Standard Model' relate to:",
    opts: '(a) Observation & understanding of the Universe  (b) Study of solar & lunar eclipses  (c) Satellites  (d) Living organisms',
    ans: '(a) Observation & understanding of the Universe (triggered by first Event Horizon Telescope image M87*).' },
  { n: 3, tag: 'UPSC PRELIMS 2018', type: 'prelims', ca: false, act: 'Act II • General Relativity',
    q: "Predictions of Albert Einstein's General Theory of Relativity: 1. Light bent by gravity  2. Universe expanding  3. Matter warps space-time",
    opts: '(a) 1 and 2 only  (b) 3 only  (c) 1 and 3 only  (d) 1, 2 and 3',
    ans: '(d) All three (1, 2 and 3) are direct predictions of General Relativity.' },
  { n: 4, tag: 'UPSC PRELIMS 2013 · Q96', type: 'prelims', ca: true, act: 'Act III • CERN & QGP',
    q: 'Importance of discovering the Higgs Boson: 1. Why elementary particles have mass  2. Transferring matter  3. Nuclear fission fuels',
    opts: '(a) 1 only  (b) 2 and 3 only  (c) 1 and 3 only  (d) 1, 2 and 3',
    ans: '(a) 1 only — The Higgs mechanism explains how elementary particles acquire mass after Electroweak breaking (10⁻¹² s).' },
  { n: 5, tag: 'UPSC PRELIMS 2012 · Q19', type: 'prelims', ca: false, act: 'Act IV • CMBR & Redshift',
    q: 'Evidence cited for continued expansion of universe: 1. Microwaves in space  2. Redshift  3. Asteroid motion  4. Supernova explosions',
    opts: '(a) 1 and 2 only  (b) 2 only  (c) 1, 3 and 4 only  (d) None',
    ans: '(a) 1 and 2 only — Cosmic Microwave Background Radiation (2.725 K) + Cosmological Redshift.' },
  { n: 6, tag: 'UPSC PRELIMS 2015 · Q30', type: 'prelims', ca: true, act: 'Act V • Dark Matter',
    q: "About 'IceCube' at South Pole: 1. Cubic-km neutrino detector  2. Searches dark matter  3. Buried deep in ice",
    opts: '(a) 1 only  (b) 2 and 3 only  (c) 1 and 3 only  (d) 1, 2 and 3',
    ans: '(d) 1, 2 and 3 — All statements are correct regarding the Antarctic IceCube observatory.' },
  { n: 7, tag: 'UPSC PRELIMS 2009', type: 'prelims', ca: false, act: 'Act VI • Stellar Collapse',
    q: 'Who proved stars with mass < 1.44 times the Sun end up as White Dwarfs when they die?',
    opts: '(a) Edwin Hubble  (b) S. Chandrasekhar  (c) Stephen Hawking  (d) Steven Weinberg',
    ans: '(b) Subrahmanyan Chandrasekhar (1.44 M☉ Chandrasekhar Limit).' },
  { n: 8, tag: 'UPSC PRELIMS 2016 · Q87', type: 'prelims', ca: true, act: 'Act VI • Space Telescopes',
    q: "India's AstroSat (launched 2015): 1. Only USA & Russia had similar earlier  2. 2000 kg satellite at 1650 km orbit?",
    opts: '(a) 1 only  (b) 2 only  (c) Both 1 and 2  (d) Neither 1 nor 2',
    ans: '(d) Neither 1 nor 2 — Multi-wavelength observatory (~1,513 kg) in a 650 km Near-Equatorial Orbit.' },
  { n: 9, tag: 'UPSC PRELIMS 2023', type: 'prelims', ca: false, act: 'Act VI & VII • Nebulae & Pulsars',
    q: 'Pairs: 1. Cepheids: Dust clouds  2. Nebulae: Brighten/dim periodically  3. Pulsars: Neutron stars from collapsed massive stars',
    opts: '(a) Only one  (b) Only two  (c) All three  (d) None',
    ans: '(a) Only one — Pair 3 is correct; Pairs 1 (pulsating stars) & 2 (gas/dust clouds) were deliberately swapped.' },
  { n: 10, tag: 'UPSC PRELIMS 2024 · Q32', type: 'prelims', ca: false, act: 'Act VI • Giant Stars',
    q: 'Statement-I: Giant stars live much longer than dwarf stars. Statement-II: Giant stars have a greater rate of nuclear reactions.',
    opts: '(a) Both correct & explains  (b) Both correct  (c) I correct, II wrong  (d) I incorrect, II correct',
    ans: '(d) Statement-I is incorrect (massive stars burn furiously & die rapidly like Pop III giants); Statement-II is correct.' },
  { n: 11, tag: 'UPSC PRELIMS 1997 / 1998', type: 'prelims', ca: false, act: 'Act VII • Solar Architecture',
    q: 'Where is the Main Asteroid Belt located, and what defines 1 Astronomical Unit (AU)?',
    opts: 'Solar System Foundations: Inner Rocky Worlds vs Outer Gas Giants & Mean Sun-Earth Distance',
    ans: 'Main Asteroid Belt lies between Mars and Jupiter; 1 AU = average Earth–Sun distance (~149.6M km).' },
  { n: 12, tag: 'UPSC PRELIMS 1999', type: 'prelims', ca: false, act: 'Act VII • Solar Nebula',
    q: 'Who propounded the Interstellar Dust Hypothesis for the origin of the Earth and Solar System?',
    opts: '(a) Laplace  (b) Otto Schmidt  (c) Chamberlin  (d) Jeans & Jeffreys',
    ans: '(b) Otto Schmidt (revised Nebular gas/dust accretion around the spinning Protosun).' },
  { n: 13, tag: 'UPSC PRELIMS 2011 · Q86', type: 'prelims', ca: false, act: 'Act VII • Asteroids vs Comets',
    q: '1. Asteroids are rocky planetoids; comets are frozen gases/dust  2. Asteroids mostly between Venus–Mercury  3. Comets show glowing tails',
    opts: '(a) 1 and 2 only  (b) 1 and 3 only  (c) 3 only  (d) 1, 2 and 3',
    ans: '(b) 1 and 3 only — Asteroids orbit mostly between Mars and Jupiter; icy comets form beyond the frost line.' },
  { n: 14, tag: 'UPSC PRELIMS 2014 · Q72', type: 'prelims', ca: true, act: 'Act VII • Planetary Probes',
    q: 'Correctly matched pairs: 1. Cassini-Huygens : Venus  2. MESSENGER : Mercury  3. Voyager 1 & 2 : Outer Solar System',
    opts: '(a) 1 only  (b) 2 and 3 only  (c) 1 and 3 only  (d) 1, 2 and 3',
    ans: '(b) 2 and 3 only — Cassini-Huygens studied Saturn and Titan, not Venus.' },
  { n: 15, tag: 'UPSC PRELIMS 2015 · Q45', type: 'prelims', ca: true, act: 'Act VII • Habitable Zone',
    q: "The term 'Goldilocks Zone' is often seen in the news in the context of:",
    opts: '(a) Habitable zone above Earth surface  (b) Shale gas regions  (c) Search for Earth-like habitable planets  (d) Precious metals',
    ans: '(c) Search for Earth-like habitable exoplanets where orbital distance supports liquid water.' },
  { n: 16, tag: 'UPSC PRELIMS 2024 · Q31', type: 'prelims', ca: true, act: 'Act VII • Deep Space Power',
    q: 'Radioisotope Thermoelectric Generators (RTGs): 1. Miniature fission reactors  2. Power spacecraft systems  3. Use Pu-238 decay heat',
    opts: '(a) 1 and 2  (b) 2 and 3  (c) 1 and 3  (d) 1, 2 and 3',
    ans: '(b) 2 and 3 only — RTGs harvest heat from natural Plutonium-238 alpha decay, NOT nuclear fission.' },
  { n: 17, tag: 'UPSC PRELIMS 2017 · Q84', type: 'prelims', ca: true, act: 'Act VIII • Grav. Waves',
    q: 'What is the purpose of the proposed eLISA (Evolved Laser Interferometer Space Antenna) project?',
    opts: '(a) Detect neutrinos  (b) Detect gravitational waves  (c) Missile defense shield  (d) Solar flares',
    ans: '(b) To detect low-frequency gravitational waves from space (complementing ground LIGO/LIGO-India).' },
  { n: 18, tag: 'UPSC PRELIMS 2019 (LIGO)', type: 'prelims', ca: true, act: 'Act VIII • Black Hole Merger',
    q: "Scientists observed the merger of giant 'black holes' billions of light-years away. What was its significance?",
    opts: "(a) Higgs boson detected  (b) 'Gravitational waves' were detected  (c) Wormhole travel  (d) Singularity verified",
    ans: "(b) 'Gravitational waves' were detected directly for the first time, opening non-EM observation past the 380k yr wall." },
  { n: 19, tag: 'UPSC PRELIMS 2020 · Q80', type: 'prelims', ca: true, act: 'Act VIII • LISA Triangle',
    q: 'Three spacecraft flying in an equilateral triangle 1 million km wide with lasers shining between them refers to:',
    opts: '(a) Voyager-2  (b) New Horizons  (c) LISA Pathfinder  (d) Evolved LISA (eLISA)',
    ans: '(d) Evolved LISA (eLISA) space-based gravitational wave interferometer.' },
  { n: 20, tag: 'UPSC MAINS GS-3 2022 · Q14 (15M)', type: 'mains', ca: true, act: 'Act I & VI • JWST',
    q: 'How is the James Webb Space Telescope (JWST) superior to predecessors? State its key goals and benefits to humanity.',
    opts: 'Framework: Sun–Earth L2 (1.5M km) · 0.6–28 μm Infrared · 6.5m Be-Gold segmented mirror · Sees MoM-z14 & JADES-GS-z14-0 (T+280–290 Myr)',
    ans: 'High-Yield Demand: Contrast Infrared L2 optics vs Hubble LEO UV/Optical + Cosmic Dawn + Exoplanet atmospheric biosignatures.' },
  { n: 21, tag: 'UPSC MAINS GS-1 2017 · Q18 (10M)', type: 'mains', ca: true, act: 'Act VII • NASA Juno',
    q: 'How does the Juno mission of NASA help to understand the origin and evolution of the Earth?',
    opts: 'Framework: Polar orbit around Jupiter · Primordial Solar Nebula H/He/H₂O ratio · Dilute Core Accretion · Grand Tack Migration',
    ans: 'High-Yield Demand: Jupiter acts as a 4.6 BYA chemical fossil preserving the original Solar Nebula composition lost on Earth.' },
];

// -----------------------------------------------------------------------------
// Circular Starfield Utility (Canvas2D high-FPS soft radial sprites — zero square pixels)
// -----------------------------------------------------------------------------
function makeStarfield(count = 260) {
  const rng = SC.mulberry32(2026);
  const sprite = SC.createStarSpriteCanvas(48);
  const stars = [];
  for (let i = 0; i < count; i++) {
    stars.push({
      x: (rng() - 0.5) * 2.2,
      y: (rng() - 0.5) * 2.2,
      z: 0.15 + rng() * 0.95,
      size: 1.8 + rng() * 5.2,
      tw: rng() * Math.PI * 2,
      col: rng() < 0.3 ? PAL.gold : rng() < 0.75 ? '#DDF3FF' : PAL.cyan,
    });
  }
  return { stars, sprite };
}

function drawStarBackdrop(ctx, sf, time, warp = 0.08, tint = '#070b18') {
  const grad = ctx.createRadialGradient(W * 0.5, H * 0.44, 60, W * 0.5, H * 0.5, W * 0.72);
  grad.addColorStop(0, tint);
  grad.addColorStop(0.55, '#050814');
  grad.addColorStop(1, '#02040a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  sf.stars.forEach((s) => {
    const z = ((s.z - time * warp) % 1 + 1) % 1 + 0.08;
    const sx = W * 0.5 + (s.x / z) * W * 0.45;
    const sy = H * 0.48 + (s.y / z) * H * 0.45;
    if (sx < -40 || sx > W + 40 || sy < -40 || sy > H + 40) return;
    const r = Math.min(18, s.size / z);
    const pulse = 0.55 + 0.45 * Math.sin(time * 2.6 + s.tw);
    ctx.globalAlpha = Math.min(0.95, (1.1 - z) * pulse);
    ctx.drawImage(sf.sprite, sx - r, sy - r, r * 2, r * 2);
  });
  ctx.restore();
}

function drawPhotoCard(ctx, img, box, progress, opts = {}) {
  const { title = '', badge = '', col = PAL.cyan, focusY = 0.5, zoomEnd = 1.12 } = opts;
  ctx.save();
  ctx.fillStyle = 'rgba(10, 14, 28, 0.92)';
  ctx.strokeStyle = col;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(box.x, box.y, box.w, box.h, 18);
  ctx.fill();

  if (img && img.complete && img.naturalWidth > 0) {
    SC.drawKenBurnsPhoto(ctx, img, { x: box.x + 4, y: box.y + 4, w: box.w - 8, h: box.h - 8 }, progress, {
      zoomStart: 1.0,
      zoomEnd,
      focusY,
      borderCol: col,
      borderW: 2.5,
      radius: 15,
    });
  } else {
    ctx.stroke();
    ctx.fillStyle = PAL.muted;
    ctx.font = '600 24px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(title || 'OBSERVATORY PLATE', box.x + box.w / 2, box.y + box.h / 2);
  }

  if (badge) {
    ctx.font = '700 18px "JetBrains Mono", monospace';
    const tw = ctx.measureText(badge).width + 26;
    ctx.fillStyle = 'rgba(5, 8, 18, 0.88)';
    ctx.strokeStyle = col;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(box.x + 14, box.y + box.h - 46, tw, 32, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = col;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(badge, box.x + 27, box.y + box.h - 30);
  }
  ctx.restore();
}

function drawTitleBanner(ctx, main, sub, col = PAL.gold) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = '800 44px "Space Grotesk", "Noto Sans", sans-serif';
  ctx.fillStyle = col;
  ctx.shadowColor = 'rgba(0,0,0,0.9)';
  ctx.shadowBlur = 14;
  ctx.fillText(main, W * 0.5, 92);
  if (sub) {
    ctx.font = '600 22px "JetBrains Mono", monospace';
    ctx.fillStyle = PAL.cream;
    ctx.fillText(sub, W * 0.5, 132);
  }
  ctx.restore();
}

// =============================================================================
// 1. MASTER EP01 FRAMEFORGE 8-ACT BROADCAST STUDIO
// =============================================================================
export class Ep01BroadcastStudio {
  constructor() {
    this.container = document.getElementById('cosmic-theater');
    this.wrapper = document.getElementById('cosmic-theater-wrapper') || (this.container ? this.container.parentElement : null);
    this.canvas = document.getElementById('broadcast-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.scrubber = document.getElementById('timeline-slider');
    this.W = this.canvas.width = W;
    this.H = this.canvas.height = H;

    this.imgs = createImageCache();
    this.sf = makeStarfield(280);
    this.paperBg = SC.createPaperCanvas('#060914', 'rgba(180,210,255,0.03)', 4096, 0.45);

    this.currentTime = 0;
    this.duration = 1152.42;
    this.isPlaying = false;
    this.speed = 1.0;
    this.lang = 'hi'; // 'hi' = exact Hinglish spoken script, 'en' = English conceptual cues
    this.audioEnabled = true;
    this.loadedAudioAct = null;
    this.audioEl = new Audio();
    this.audioEl.preload = 'none';
    this.audioEl.addEventListener('ended', () => this.onAudioActEnded());

    this.currentActIndex = 0;
    this.lastTimestamp = performance.now();
    this.isScrubbing = false;

    this.initEventListeners();
    this.updateHUDTime();

    this.renderLoop = this.renderLoop.bind(this);
    requestAnimationFrame(this.renderLoop);
  }

  getActAtTime(t) {
    return ACT_DEFINITIONS_EP01.find((a) => t >= a.start && t < a.end) || ACT_DEFINITIONS_EP01[ACT_DEFINITIONS_EP01.length - 1];
  }

  onAudioActEnded() {
    if (!this.isPlaying) return;
    const cur = this.getActAtTime(this.currentTime);
    const nextIdx = ACT_DEFINITIONS_EP01.findIndex((a) => a.id === cur.id) + 1;
    if (nextIdx < ACT_DEFINITIONS_EP01.length) {
      this.currentTime = ACT_DEFINITIONS_EP01[nextIdx].start + 0.02;
      this.syncAudioToCurrentTime(true);
    } else {
      this.isPlaying = false;
      this.currentTime = 0;
      this.updatePlayBtn();
    }
  }

  syncAudioToCurrentTime(forceReload = false) {
    if (!this.audioEnabled) {
      this.audioEl.pause();
      return;
    }
    const act = this.getActAtTime(this.currentTime);
    const targetSrc = assetUrl(act.audio);
    if (forceReload || this.loadedAudioAct !== act.id) {
      this.loadedAudioAct = act.id;
      this.audioEl.src = targetSrc;
    }
    const localT = Math.max(0, Math.min(act.duration - 0.1, this.currentTime - act.start));
    if (Math.abs((this.audioEl.currentTime || 0) - localT) > 0.35) {
      try {
        this.audioEl.currentTime = localT;
      } catch (_) {}
    }
    this.audioEl.playbackRate = this.speed;
    if (this.isPlaying) {
      this.audioEl.play().catch(() => {});
    } else {
      this.audioEl.pause();
    }
  }

  initEventListeners() {
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        this.togglePlay();
      }
    });

    const playBtn = document.getElementById('btn-play-pause');
    if (playBtn) playBtn.addEventListener('click', () => this.togglePlay());

    const muteBtn = document.getElementById('theater-btn-audio');
    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        this.audioEnabled = !this.audioEnabled;
        muteBtn.textContent = this.audioEnabled ? '🔊 Voiceover ON' : '🔇 Voiceover OFF';
        muteBtn.classList.toggle('active', this.audioEnabled);
        this.syncAudioToCurrentTime(false);
      });
    }

    const langBtn = document.getElementById('theater-btn-lang');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        this.lang = this.lang === 'hi' ? 'en' : 'hi';
        langBtn.textContent = this.lang === 'hi' ? '🇮🇳 Script (Hinglish)' : '🌐 English Cues';
        this.updateNarrationSubtitles(true);
      });
    }

    if (this.scrubber) {
      this.scrubber.addEventListener('input', (e) => {
        this.isScrubbing = true;
        this.currentTime = parseFloat(e.target.value);
        this.updateHUDTime();
      });
      this.scrubber.addEventListener('change', (e) => {
        this.isScrubbing = false;
        this.currentTime = parseFloat(e.target.value);
        this.syncAudioToCurrentTime(false);
        this.updateHUDTime();
      });
    }

    document.querySelectorAll('.act-pill').forEach((btn) => {
      btn.addEventListener('click', () => this.seekToAct(parseInt(btn.dataset.act, 10)));
    });

    document.querySelectorAll('.speed-btn').forEach((btn) => {
      btn.addEventListener('click', () => this.setSpeed(parseFloat(btn.dataset.speed)));
    });

    const pipBtn = document.getElementById('theater-btn-pip');
    if (pipBtn) pipBtn.addEventListener('click', () => this.togglePiP());

    const fsBtn = document.getElementById('theater-btn-fs');
    if (fsBtn) fsBtn.addEventListener('click', () => this.toggleFullscreen());
  }

  togglePiP() {
    if (!this.container) return;
    const isPip = this.container.classList.toggle('is-pip');
    if (this.wrapper) this.wrapper.classList.toggle('pip-active', isPip);
    const pipBtn = document.getElementById('theater-btn-pip');
    if (pipBtn) pipBtn.textContent = isPip ? '📌 Undock Player' : '📌 Dock PiP';
  }

  toggleFullscreen() {
    if (!this.container) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else this.container.requestFullscreen().catch(() => this.container.classList.toggle('is-fullscreen'));
  }

  togglePlay() {
    this.isPlaying = !this.isPlaying;
    this.lastTimestamp = performance.now();
    this.updatePlayBtn();
    this.syncAudioToCurrentTime(false);
  }

  setSpeed(v) {
    this.speed = v || 1.0;
    this.audioEl.playbackRate = this.speed;
    document.querySelectorAll('.speed-btn').forEach((b) => b.classList.toggle('active', parseFloat(b.dataset.speed) === this.speed));
  }

  updatePlayBtn() {
    const btn = document.getElementById('btn-play-pause');
    if (btn) {
      btn.innerHTML = this.isPlaying ? '❚❚' : '▶';
      btn.title = this.isPlaying ? 'Pause' : 'Play (Spacebar)';
    }
  }

  seekToAct(actId) {
    const act = ACT_DEFINITIONS_EP01.find((a) => a.id === actId);
    if (!act) return;
    this.currentTime = act.start;
    this.lastTimestamp = performance.now();
    this.syncAudioToCurrentTime(true);
    this.updateHUDTime();
  }

  formatTime(s) {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    const d = Math.floor((s % 1) * 10);
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}.${d}`;
  }

  updateHUDTime() {
    if (this.scrubber && !this.isScrubbing) this.scrubber.value = this.currentTime;
    const readoutEl = document.getElementById('time-current');
    if (readoutEl) readoutEl.textContent = `${this.formatTime(this.currentTime)} / ${this.formatTime(this.duration)}`;

    const act = this.getActAtTime(this.currentTime);
    if (act.id !== this.currentActIndex) {
      this.currentActIndex = act.id;
      document.querySelectorAll('.act-pill').forEach((b) => b.classList.toggle('active', parseInt(b.dataset.act, 10) === act.id));
      const titleEl = document.getElementById('live-act-title');
      if (titleEl) titleEl.textContent = act.title;
    }

    this.updateTelemetryAndFormula(act);
    this.updateNarrationSubtitles(false);
  }

  updateTelemetryAndFormula(act) {
    const t = this.currentTime;
    let epoch = act.subtitle;
    let temp = '2.725 K';
    let red = 'z = 0 → 14.44';
    if (act.id === 1) {
      epoch = t < 47 ? 'Sun Delay & Cosmic Lookback' : t < 115 ? 'JWST Frontier (MoM / JADES)' : '380k-Yr Plasma Fog Wall';
      temp = '2.725 K – 3,000 K';
      red = t < 47 ? 'd = 1 AU → 13.5 B ly' : 'z = 10.6 → 14.44';
    } else if (act.id === 2) {
      epoch = t < 227 ? 'Lemaître / Hubble / WMAP' : t < 286 ? 'Point of Singularity (T=0)' : 'Inflation (10⁻³⁶→10⁻³²s)';
      temp = '10³² K → 10²⁷ K';
      red = 'a(t) ~ e^(Ht)';
    } else if (act.id === 3) {
      epoch = t < 414 ? 'Forces & CERN ALICE QGP' : 'Baryon War & BBN Nuclei';
      temp = '10¹² K → 10⁹ K';
      red = '75% H · 25% He';
    } else if (act.id === 4) {
      epoch = 'Saha Recombination & CMBR';
      temp = '3,000 K → 2.725 K';
      red = 'z = 1,100 (1,100×)';
    } else if (act.id === 5) {
      epoch = 'Dark Ages & Dark Matter Web';
      temp = '60 K → 20 K';
      red = 'z = 30 → 15';
    } else if (act.id === 6) {
      epoch = 'Pop III Stars · B²FH · HUDF';
      temp = 'Core: 10⁸ K – 10⁹ K';
      red = 'z = 14.44 → 2';
    } else if (act.id === 7) {
      epoch = t < 900 ? 'Dark Energy Twist (SN 1994D)' : 'Solar Nebula (T+9.2 BYR)';
      temp = 'Cloud 10 K → Core 15 MK';
      red = '68% DE · 27% DM · 5% B';
    } else {
      epoch = '4 Cosmological Evidence Pillars';
      temp = 'CMBR 2.725 K / Sun 15 MK';
      red = 'v = H₀ d · Ep 2 Bridge';
    }

    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('tel-epoch', epoch);
    set('tel-temp', temp);
    set('tel-z', red);
    set('tel-a', act.obs);

    const cue = FORMULA_CUES_EP01.find((c) => t >= c.time && t <= c.endTime);
    const cardEl = document.getElementById('formula-card');
    const titleEl = document.getElementById('formula-title');
    const slotEl = document.getElementById('formula-katex');
    const descEl = document.getElementById('formula-desc');
    if (cue && cardEl) {
      cardEl.classList.remove('hidden');
      if (titleEl) titleEl.textContent = cue.title;
      if (descEl) descEl.textContent = cue.desc;
      if (slotEl && slotEl.dataset.cur !== cue.katex) {
        slotEl.dataset.cur = cue.katex;
        if (window.katex) window.katex.render(cue.katex, slotEl, { displayMode: true, throwOnError: false });
        else slotEl.textContent = cue.katex;
      }
    } else if (cardEl) {
      cardEl.classList.add('hidden');
    }
  }

  updateNarrationSubtitles(force) {
    const t = this.currentTime;
    const cue = NARRATION_CUES_EP01.find((c) => t >= c.start && t < c.end) || NARRATION_CUES_EP01[NARRATION_CUES_EP01.length - 1];
    const badgeEl = document.getElementById('subtitle-act-badge');
    const textEl = document.getElementById('subtitle-text');
    const html = this.lang === 'hi' ? cue.hi : cue.en;
    if (badgeEl && badgeEl.textContent !== cue.badge) badgeEl.textContent = cue.badge;
    if (textEl && (force || textEl.dataset.cur !== html)) {
      textEl.dataset.cur = html;
      textEl.innerHTML = html;
    }
  }

  renderLoop(now) {
    requestAnimationFrame(this.renderLoop);
    const dt = Math.min(0.1, (now - this.lastTimestamp) / 1000);
    this.lastTimestamp = now;

    if (this.isPlaying) {
      if (this.audioEnabled && !this.audioEl.paused && this.audioEl.duration > 0) {
        const act = this.getActAtTime(this.currentTime);
        this.currentTime = act.start + this.audioEl.currentTime;
      } else {
        this.currentTime += dt * this.speed;
      }
      if (this.currentTime >= this.duration) {
        this.currentTime = 0;
        this.isPlaying = false;
        this.updatePlayBtn();
      }
      this.updateHUDTime();
    }

    const act = this.getActAtTime(this.currentTime);
    const lt = Math.max(0, this.currentTime - act.start);
    const p = SC.clamp(lt / act.duration);
    const ctx = this.ctx;

    drawStarBackdrop(ctx, this.sf, this.currentTime, act.id === 2 && lt > 130 ? 0.35 : 0.055, act.id === 5 ? '#04050c' : '#091124');

    switch (act.id) {
      case 1: this.drawAct1(ctx, lt, p); break;
      case 2: this.drawAct2(ctx, lt, p); break;
      case 3: this.drawAct3(ctx, lt, p); break;
      case 4: this.drawAct4(ctx, lt, p); break;
      case 5: this.drawAct5(ctx, lt, p); break;
      case 6: this.drawAct6(ctx, lt, p); break;
      case 7: this.drawAct7(ctx, lt, p); break;
      case 8: this.drawAct8(ctx, lt, p); break;
      default: this.drawAct1(ctx, lt, p);
    }
  }

  drawAct1(ctx, lt, p) {
    if (lt < 28.7) {
      drawTitleBanner(ctx, 'LOOKING INTO THE NIGHT SKY = LOOKING BACK IN TIME', lt < 13.6 ? 'TWILIGHT OBSERVATORY • LIGHT-TRAVEL CLOCK' : 'SOLAR DELAY: 8 MINUTES 20 SECONDS', PAL.cyan);
      // Raised observatory bluff so tripod, telescope & astronomer stay 100% clear above subtitles
      ctx.save();
      const hg = ctx.createLinearGradient(0, 680, 0, H);
      hg.addColorStop(0, '#0b142a');
      hg.addColorStop(1, '#04060e');
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.moveTo(0, 740);
      ctx.quadraticCurveTo(420, 680, 920, 765);
      ctx.quadraticCurveTo(1440, 840, W, 745);
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fill();
      ctx.restore();
      CR.drawCartoonScientist(ctx, 430, 710, 0.85, this.currentTime, { pose: 'look', pointing: true });
      drawPhotoCard(ctx, this.imgs.nasa_sdo_sun, { x: 1120, y: 195, w: 560, h: 490 }, SC.seg(lt, 0, 28.7), { badge: '[NASA SDO] SUN 8m 20s AGO', col: PAL.gold });
      // Photon beam from Sun plate to Telescope
      const bx = SC.lerp(1120, 520, (lt * 0.7) % 1);
      const by = SC.lerp(440, 560, (lt * 0.7) % 1);
      ctx.save();
      ctx.fillStyle = PAL.gold;
      ctx.shadowColor = PAL.gold; ctx.shadowBlur = 18;
      ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (lt < 79.0) {
      drawTitleBanner(ctx, 'COSMOLOGICAL REDSHIFT  (EXPANDING SPACETIME)', 'LIGHT WAVE STRETCHES AS METRIC EXPANDS:  VIOLET → CYAN → GOLD → RED', PAL.amber);
      const u = SC.seg(lt, 28.7, 79.0);
      const gridS = 70 + u * 85;
      ctx.save();
      ctx.strokeStyle = 'rgba(90,210,255,0.14)'; ctx.lineWidth = 2;
      for (let x = 220; x <= 1700; x += gridS) { ctx.beginPath(); ctx.moveTo(x, 230); ctx.lineTo(x, 790); ctx.stroke(); }
      const wl = 68 + u * 210;
      const k = (Math.PI * 2) / wl;
      const col = u > 0.72 ? PAL.rose : u > 0.42 ? PAL.gold : PAL.cyan;
      ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.shadowColor = col; ctx.shadowBlur = 22;
      ctx.beginPath();
      for (let x = 180; x <= 1740; x += 4) {
        const y = 510 + Math.sin(k * x - lt * 8) * (105 / (1 + u * 0.45));
        if (x === 180) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();
    } else if (lt < 115.2) {
      drawTitleBanner(ctx, 'DEEPEST TELESCOPE SNAPSHOTS IN HISTORY', 'HUBBLE GN-z11 (T+40 Cr)  •  WEBB JADES-GS-z14-0 (T+29 Cr)  •  MoM-z14 (T+28 Cr)', PAL.gold);
      drawPhotoCard(ctx, this.imgs.hubble_orbit, { x: 110, y: 205, w: 400, h: 470 }, SC.seg(lt, 79, 115.2), { badge: 'HUBBLE SPACE TELESCOPE', col: PAL.cyan });
      drawPhotoCard(ctx, this.imgs.jwst_gn_z11, { x: 545, y: 205, w: 420, h: 470 }, SC.seg(lt, 79, 115.2), { badge: 'GN-z11 (T+40 Cr)', col: PAL.cyan });
      drawPhotoCard(ctx, this.imgs.jwst_jades_z14, { x: 1000, y: 205, w: 420, h: 470 }, SC.seg(lt, 79, 115.2), { badge: 'JADES-GS-z14-0 (29 Cr)', col: PAL.gold });
      drawPhotoCard(ctx, this.imgs.jwst_mom_z14, { x: 1455, y: 205, w: 365, h: 470 }, SC.seg(lt, 79, 115.2), { badge: 'MoM-z14 (T+28 Cr)', col: PAL.rose });
    } else {
      drawTitleBanner(ctx, 'THE 3.8 LAKH YEAR PLASMA FOG WALL', 'EM LIGHT IS TRAPPED — ONLY GRAVITATIONAL WAVES PASS STRAIGHT THROUGH!', PAL.gold);
      const wallX = 960;
      const wg = ctx.createLinearGradient(wallX - 220, 0, wallX + 220, 0);
      wg.addColorStop(0, 'rgba(255,159,67,0)');
      wg.addColorStop(0.5, 'rgba(255,159,67,0.78)');
      wg.addColorStop(1, 'rgba(255,159,67,0)');
      ctx.fillStyle = wg; ctx.fillRect(wallX - 220, 210, 440, 560);
      // Gravitational waves cutting right through
      ctx.save();
      ctx.strokeStyle = PAL.mint; ctx.lineWidth = 5; ctx.shadowColor = PAL.mint; ctx.shadowBlur = 16;
      for (let w = 0; w < 3; w++) {
        ctx.beginPath();
        for (let x = 220; x <= 1700; x += 6) {
          const y = 370 + w * 130 + Math.sin(x * 0.025 - lt * 7 + w) * 26;
          if (x === 220) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  drawAct2(ctx, lt, p) {
    if (lt < 73.8) {
      drawTitleBanner(ctx, 'ORIGINS OF BIG BANG THEORY (1927 – 2013)', 'LEMAÎTRE (PRIMEVAL ATOM)  •  EDWIN HUBBLE  •  WMAP & PLANCK (13.8 BYR)', PAL.gold);
      drawPhotoCard(ctx, this.imgs.lemaitre_1927, { x: 130, y: 205, w: 360, h: 470 }, SC.seg(lt, 0, 73.8), { badge: 'GEORGES LEMAÎTRE (1927)', col: PAL.gold, focusY: 0.25 });
      drawPhotoCard(ctx, this.imgs.hubble_1929, { x: 525, y: 205, w: 360, h: 470 }, SC.seg(lt, 0, 73.8), { badge: 'EDWIN HUBBLE (1929)', col: PAL.cyan, focusY: 0.25 });
      drawPhotoCard(ctx, this.imgs.wmap_timeline, { x: 925, y: 205, w: 865, h: 470 }, SC.seg(lt, 0, 73.8), { badge: 'NASA WMAP & PLANCK: 13.8 BILLION YEARS', col: PAL.violet });
    } else if (lt < 133.3) {
      drawTitleBanner(ctx, 'REWIND TO T = 0  •  THE POINT OF SINGULARITY', 'SMALLER THAN A PROTON (10²¹ PROTONS FIT IN THE DOT OF LETTER "i")', PAL.violet);
      const pulse = 18 + 8 * Math.sin(lt * 10);
      const sg = ctx.createRadialGradient(960, 490, 0, 960, 490, 220);
      sg.addColorStop(0, '#FFFFFF'); sg.addColorStop(0.22, PAL.cyan); sg.addColorStop(0.55, 'rgba(168,123,255,0.28)'); sg.addColorStop(1, 'transparent');
      ctx.fillStyle = sg; ctx.fillRect(660, 210, 600, 560);
      ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(960, 490, pulse, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 26px "JetBrains Mono", monospace'; ctx.fillStyle = PAL.gold; ctx.textAlign = 'center';
      ctx.fillText('T = 0 : NO OUTER EMPTY SPACE, NO PRE-EXISTING TIME', 960, 760);
    } else {
      drawTitleBanner(ctx, 'COSMIC INFLATION (10⁻³⁶ → 10⁻³² s) & PLANCK SEEDS', 'EXPONENTIAL STRETCH OF QUANTUM FLUCTUATIONS + E = mc² REHEATING', PAL.cyan);
      const r = 60 + ((lt - 133.3) / 72) * 380;
      ctx.save();
      ctx.strokeStyle = PAL.cyan; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(540, 490, r * 0.9, r * 0.55, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = PAL.violet; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(540, 490, r * 0.55, r * 0.34, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      drawPhotoCard(ctx, this.imgs.planck_cmbr, { x: 960, y: 205, w: 830, h: 470 }, SC.seg(lt, 133.3, 205.2), { badge: 'QUANTUM FLUCTUATIONS LOCKED IN CMBR', col: PAL.gold });
    }
  }

  drawAct3(ctx, lt, p) {
    if (lt < 24.0) {
      drawTitleBanner(ctx, 'DECOUPLING OF THE FOUR FUNDAMENTAL FORCES', 'GRAVITY (10⁻⁴³ s) → STRONG (10⁻³⁶ s) → ELECTROWEAK (10⁻¹² s)', PAL.amber);
      const forces = [
        ['GRAVITY', 'T + 10⁻⁴³ sec', PAL.violet],
        ['STRONG NUCLEAR', 'T + 10⁻³⁶ sec', PAL.rose],
        ['ELECTROMAGNETIC', 'T + 10⁻¹² sec', PAL.cyan],
        ['WEAK NUCLEAR', 'T + 10⁻¹² sec', PAL.mint],
      ];
      forces.forEach(([nm, tm, col], i) => {
        const fx = 150 + i * 420;
        const fy = 310 + Math.sin(lt * 2 + i) * 14;
        ctx.fillStyle = 'rgba(13,18,36,0.92)'; ctx.strokeStyle = col; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(fx, fy, 360, 290, 20); ctx.fill(); ctx.stroke();
        ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.font = '800 30px "Space Grotesk", sans-serif';
        ctx.fillText(nm, fx + 180, fy + 115);
        ctx.fillStyle = PAL.cream; ctx.font = '700 24px "JetBrains Mono", monospace';
        ctx.fillText(tm, fx + 180, fy + 185);
      });
    } else if (lt < 44.0) {
      drawTitleBanner(ctx, 'HIGGS FIELD ("GOD PARTICLE") IMPARTS REST MASS (10⁻¹² s)', 'QUARKS & ELECTRONS INTERACT WITH HIGGS FIELD TO GAIN MASS • PHOTONS GLIDE MASSLESS', PAL.gold);
      ctx.save();
      // Higgs Boson Quantum Lattice across central frame
      for (let gx = 280; gx <= 1640; gx += 136) {
        for (let gy = 250; gy <= 690; gy += 110) {
          const pulse = 5 + 2.5 * Math.sin(lt * 3.5 + gx * 0.01 + gy * 0.02);
          ctx.fillStyle = 'rgba(255, 209, 102, 0.25)';
          ctx.beginPath(); ctx.arc(gx, gy, pulse * 2.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = PAL.gold;
          ctx.beginPath(); ctx.arc(gx, gy, 3.2, 0, Math.PI * 2); ctx.fill();
        }
      }
      // Massive Quark/Electron dragging with Higgs wake
      const mx = 280 + ((lt * 115) % 1320);
      ctx.fillStyle = PAL.rose; ctx.shadowColor = PAL.rose; ctx.shadowBlur = 24;
      ctx.beginPath(); ctx.arc(mx, 390, 22, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0; ctx.fillStyle = PAL.cream; ctx.font = '800 20px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText('Quark / e⁻ + Higgs Drag → REST MASS', Math.min(mx + 34, 1280), 396);
      // Massless Photon gliding fast below
      const px = 280 + ((lt * 380) % 1360);
      ctx.fillStyle = PAL.cyan; ctx.shadowColor = PAL.cyan; ctx.shadowBlur = 22;
      ctx.beginPath(); ctx.arc(px, 585, 11, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0; ctx.fillStyle = PAL.cyan;
      ctx.fillText('Photon (γ) — Zero Higgs Coupling → MASSLESS (c)', Math.min(px + 26, 1200), 591);
      ctx.restore();
    } else if (lt < 96.0) {
      drawTitleBanner(ctx, 'CERN ALICE QUARK-GLUON PLASMA & HADRON LOCK-IN', 'T + 10⁻⁶ s (<10¹² K): QUARKS FORM u-u-d PROTONS & d-d-u NEUTRONS', PAL.cyan);
      drawPhotoCard(ctx, this.imgs.cern_alice_qgp, { x: 140, y: 205, w: 780, h: 480 }, SC.seg(lt, 38, 96), { badge: '[CERN] ALICE HEAVY-ION COLLISIONS', col: PAL.cyan });
      // uud Proton vs ddu Neutron
      ctx.save();
      ctx.fillStyle = 'rgba(13,18,36,0.9)'; ctx.strokeStyle = PAL.gold; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(980, 205, 800, 480, 20); ctx.fill(); ctx.stroke();
      const drawHadron = (cx, cy, qCols, label) => {
        ctx.strokeStyle = PAL.cyan; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(cx, cy, 105, 0, Math.PI * 2); ctx.stroke();
        qCols.forEach(([ql, qc], idx) => {
          const ang = lt * 2.2 + (idx * Math.PI * 2) / 3;
          const qx = cx + Math.cos(ang) * 52, qy = cy + Math.sin(ang) * 52;
          ctx.fillStyle = qc; ctx.beginPath(); ctx.arc(qx, qy, 26, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#05070c'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '800 22px "JetBrains Mono", monospace';
          ctx.fillText(ql, qx, qy);
        });
        ctx.fillStyle = PAL.cream; ctx.font = '800 24px "Space Grotesk", sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(label, cx, cy + 145);
      };
      drawHadron(1200, 415, [['u', PAL.gold], ['u', PAL.gold], ['d', PAL.rose]], 'PROTON (uud)');
      drawHadron(1560, 415, [['d', PAL.rose], ['d', PAL.rose], ['u', PAL.gold]], 'NEUTRON (ddu)');
      ctx.restore();
    } else {
      drawTitleBanner(ctx, 'BIG BANG NUCLEOSYNTHESIS (T + 3 TO 20 MINUTES)', 'MASS RATIO: ~75% HYDROGEN + ~25% HELIUM-4 (+ DEUTERIUM & LITHIUM-7)', PAL.mint);
      const elems = [['¹H', 'Hydrogen', '~75% mass', PAL.cyan], ['⁴He', 'Helium-4', '~25% mass', PAL.gold], ['²H', 'Deuterium', 'Trace', PAL.mint], ['⁷Li', 'Lithium-7', 'Trace', PAL.violet]];
      elems.forEach(([sym, nm, pct, col], i) => {
        const bx = 170 + i * 410;
        ctx.fillStyle = 'rgba(13,18,36,0.92)'; ctx.strokeStyle = col; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.roundRect(bx, 240, 350, 400, 20); ctx.fill(); ctx.stroke();
        ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.font = '800 76px "Space Grotesk", sans-serif';
        ctx.fillText(sym, bx + 175, 365);
        ctx.fillStyle = PAL.cream; ctx.font = '700 28px "Space Grotesk", sans-serif';
        ctx.fillText(nm, bx + 175, 455);
        ctx.fillStyle = PAL.muted; ctx.font = '700 24px "JetBrains Mono", monospace';
        ctx.fillText(pct, bx + 175, 535);
      });
    }
  }

  drawAct4(ctx, lt, p) {
    if (lt < 89.9) {
      drawTitleBanner(ctx, 'MEGHNAD SAHA & RECOMBINATION (T + 3.8 LAKH YRS)', 'COOLING TO 3,000 K → NEUTRAL ATOMS → 1,100× STRETCH TO 2.725 K CMBR', PAL.gold);
      drawPhotoCard(ctx, this.imgs.meghnad_saha, { x: 150, y: 205, w: 420, h: 480 }, SC.seg(lt, 0, 89.9), { badge: 'MEGHNAD SAHA (1920 EQ.)', col: PAL.gold, focusY: 0.22 });
      drawPhotoCard(ctx, this.imgs.planck_cmbr, { x: 640, y: 205, w: 1120, h: 480 }, SC.seg(lt, 0, 89.9), { badge: '[ESA PLANCK] 2.725 K RELIC RADIATION', col: PAL.cyan });
    } else {
      drawTitleBanner(ctx, 'HOLMDEL HORN (1964–65), COBE/WMAP/PLANCK & TV STATIC', '1% OF ANALOG TELEVISION STATIC SNOW IS ECHO OF THE BIG BANG!', PAL.gold);
      drawPhotoCard(ctx, this.imgs.holmdel_horn, { x: 130, y: 205, w: 580, h: 470 }, SC.seg(lt, 89.9, 137.7), { badge: 'HOLMDEL HORN ANTENNA', col: PAL.gold });
      drawPhotoCard(ctx, this.imgs.cobe_wmap_planck, { x: 750, y: 205, w: 690, h: 470 }, SC.seg(lt, 89.9, 137.7), { badge: 'COBE → WMAP → PLANCK', col: PAL.cyan, focusY: 0.56, zoomEnd: 1.06 });
      CR.drawVintageTV(ctx, 1650, 450, 0.72, lt);
    }
  }

  drawAct5(ctx, lt, p) {
    drawTitleBanner(ctx, 'THE COSMIC DARK AGES  &  DARK MATTER COSMIC WEB', 'TRANSPARENT VOID YET ZERO STARS — DARK MATTER SCAFFOLDING DRAWS GAS TOGETHER', PAL.violet);
    ctx.save();
    const fadeWeb = SC.easeOutCubic(SC.seg(lt, 12, 32));
    // Parametric cosmic web filaments glowing into focus
    const nodes = [[320, 260], [680, 410], [960, 290], [1290, 430], [1600, 280], [520, 670], [980, 640], [1480, 690]];
    const edges = [[0,1],[1,2],[2,3],[3,4],[1,5],[5,6],[6,7],[3,7],[1,6],[2,6]];
    ctx.strokeStyle = `rgba(125, 168, 255, ${0.15 + 0.65 * fadeWeb})`;
    ctx.lineWidth = 4;
    edges.forEach(([a, b]) => {
      ctx.beginPath(); ctx.moveTo(nodes[a][0], nodes[a][1]); ctx.lineTo(nodes[b][0], nodes[b][1]); ctx.stroke();
    });
    nodes.forEach(([nx, ny], i) => {
      const r = 12 + Math.sin(lt * 3 + i) * 3;
      const ng = ctx.createRadialGradient(nx, ny, 0, nx, ny, 65);
      ng.addColorStop(0, `rgba(90,210,255,${0.7 * fadeWeb + 0.2})`); ng.addColorStop(1, 'transparent');
      ctx.fillStyle = ng; ctx.beginPath(); ctx.arc(nx, ny, 65, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = PAL.cyan; ctx.beginPath(); ctx.arc(nx, ny, r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  drawAct6(ctx, lt, p) {
    if (lt < 88.0) {
      drawTitleBanner(ctx, 'POPULATION III STARS  •  B²FH & SUPERNOVA ALCHEMY', '1. GRAVITY COLLAPSE → 2. PROTOSTAR → 3. FUSION → SUPERNOVA HEAVY ELEMENTS', PAL.rose);
      drawPhotoCard(ctx, this.imgs.fred_hoyle_b2fh, { x: 130, y: 205, w: 360, h: 470 }, SC.seg(lt, 0, 88), { badge: 'FRED HOYLE (B²FH 1957)', col: PAL.gold, focusY: 0.25 });
      drawPhotoCard(ctx, this.imgs.cas_a, { x: 535, y: 205, w: 600, h: 470 }, SC.seg(lt, 0, 88), { badge: '[REAL CHANDRA/WEBB] CASSIOPEIA A', col: PAL.cyan });
      drawPhotoCard(ctx, this.imgs.crab_nebula, { x: 1180, y: 205, w: 600, h: 470 }, SC.seg(lt, 0, 88), { badge: '[REAL HUBBLE] CRAB NEBULA M1', col: PAL.rose });
    } else {
      drawTitleBanner(ctx, 'FIRST GALAXIES & HUBBLE ULTRA DEEP FIELD (10,000 GALAXIES)', 'MoM-z14 (28 Cr) • JADES-GS-z14-0 (29 Cr) • GN-z11 (40 Cr) • HUDF', PAL.cyan);
      drawPhotoCard(ctx, this.imgs.jwst_mom_z14, { x: 120, y: 205, w: 500, h: 470 }, SC.seg(lt, 88, 145.9), { badge: 'JWST MoM-z14 (T+28 Cr)', col: PAL.rose });
      drawPhotoCard(ctx, this.imgs.jwst_jades_z14, { x: 655, y: 205, w: 500, h: 470 }, SC.seg(lt, 88, 145.9), { badge: 'JADES-GS-z14-0 (T+29 Cr)', col: PAL.gold });
      drawPhotoCard(ctx, this.imgs.hudf_10k, { x: 1190, y: 205, w: 600, h: 470 }, SC.seg(lt, 88, 145.9), { badge: 'HUBBLE ULTRA DEEP FIELD (10k GALAXIES)', col: PAL.cyan });
    }
  }

  drawAct7(ctx, lt, p) {
    if (lt < 58.0) {
      drawTitleBanner(ctx, 'DARK ENERGY ACCELERATION (SN 1994D) & ENERGY BUDGET', '68% DARK ENERGY  •  27% DARK MATTER  •  5% NORMAL MATTER', PAL.violet);
      drawPhotoCard(ctx, this.imgs.sn1994d, { x: 150, y: 205, w: 720, h: 470 }, SC.seg(lt, 0, 58), { badge: '[HUBBLE] SN 1994D TYPE Ia SUPERNOVA', col: PAL.gold });
      // Animated Donut Budget
      const cx = 1340, cy = 440, r = 175;
      const segs = [[0.68, PAL.violet, '68% DARK ENERGY'], [0.27, PAL.cyan, '27% DARK MATTER'], [0.05, PAL.gold, '5% NORMAL']];
      let ang = -Math.PI / 2;
      segs.forEach(([frac, col, lbl], idx) => {
        const span = frac * Math.PI * 2;
        ctx.strokeStyle = col; ctx.lineWidth = 46;
        ctx.beginPath(); ctx.arc(cx, cy, r, ang, ang + span - 0.04); ctx.stroke();
        ang += span;
        ctx.fillStyle = col; ctx.font = '800 22px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
        ctx.fillText(lbl, cx - 100, cy - 28 + idx * 34);
      });
    } else {
      drawTitleBanner(ctx, 'T + 9.2 BYR (4.6 BYA): BIRTH OF OUR SOLAR SYSTEM', 'ORION-LIKE CLOUD → SOLAR NEBULA (ALMA HL TAU) → 99.8% SUN + PLANETS', PAL.mint);
      drawPhotoCard(ctx, this.imgs.orion_nebula, { x: 130, y: 205, w: 520, h: 470 }, SC.seg(lt, 58, 186.1), { badge: '[HUBBLE] ORION NEBULA M42', col: PAL.mint });
      drawPhotoCard(ctx, this.imgs.alma_hl_tau, { x: 690, y: 205, w: 540, h: 470 }, SC.seg(lt, 58, 186.1), { badge: '[ALMA] HL TAU PROTOPLANETARY DISK', col: PAL.amber });
      drawPhotoCard(ctx, this.imgs.nasa_sdo_sun, { x: 1270, y: 205, w: 510, h: 470 }, SC.seg(lt, 58, 186.1), { badge: '99.8% SUN + Fe/Ca/O₂ STARDUST', col: PAL.gold });
    }
  }

  drawAct8(ctx, lt, p) {
    if (lt < 94.3) {
      drawTitleBanner(ctx, 'EPILOGUE: FOUR COSMOLOGICAL EVIDENCE PILLARS', 'HUBBLE–LEMAÎTRE (v = H₀ d) • 2.725 K CMBR • BBN RATIOS • GRAVITATIONAL WAVES', PAL.gold);
      drawPhotoCard(ctx, this.imgs.holmdel_horn, { x: 140, y: 205, w: 500, h: 470 }, SC.seg(lt, 0, 94.3), { badge: 'PILLAR 2: HOLMDEL HORN', col: PAL.gold });
      drawPhotoCard(ctx, this.imgs.cobe_wmap_planck, { x: 680, y: 205, w: 620, h: 470 }, SC.seg(lt, 0, 94.3), { badge: 'COBE → WMAP → PLANCK', col: PAL.cyan, focusY: 0.56, zoomEnd: 1.05 });
      // Binary BH GW ripple card
      ctx.fillStyle = 'rgba(13,18,36,0.92)'; ctx.strokeStyle = PAL.violet; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(1340, 205, 450, 470, 20); ctx.fill(); ctx.stroke();
      for (let r = 0; r < 4; r++) {
        const u = (lt * 0.5 + r / 4) % 1;
        ctx.strokeStyle = `rgba(90,210,255,${0.8 * (1 - u)})`; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(1565, 440, u * 190, u * 115, 0.2, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = PAL.violet; ctx.textAlign = 'center'; ctx.font = '800 22px "JetBrains Mono", monospace';
      ctx.fillText('PILLAR 4: GRAV. WAVES', 1565, 645);
    } else {
      drawTitleBanner(ctx, 'OUR LIVING SUN AWAKENS  →  NEXT: EPISODE 2', 'HOW STARS ARE BORN, SHINE & DIE (SDO SOLAR BRIDGE)', PAL.gold);
      drawPhotoCard(ctx, this.imgs.nasa_sdo_sun, { x: 300, y: 195, w: 560, h: 520 }, SC.seg(lt, 94.3, 124.8), { badge: '[NASA SDO] EPISODE 2 PREVIEW', col: PAL.gold });
      ctx.fillStyle = 'rgba(13,18,36,0.92)'; ctx.strokeStyle = PAL.gold; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(920, 225, 740, 460, 22); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = PAL.cyan; ctx.font = '800 32px "Space Grotesk", sans-serif';
      ctx.fillText('13.8 BILLION YEARS OF COSMIC HISTORY', 1290, 340);
      ctx.fillStyle = PAL.gold; ctx.font = '800 38px "Space Grotesk", sans-serif';
      ctx.fillText('NEXT: EPISODE 2 — OUR LIVING SUN', 1290, 455);
      ctx.fillStyle = PAL.mint; ctx.font = '700 24px "JetBrains Mono", monospace';
      ctx.fillText('SOLAR INTERIOR • PP-CHAIN • HELIOSPHERE', 1290, 560);
    }
  }
}

// =============================================================================
// 2. SIMULATION LAB 02: EARLY COSMOS (INFLATION → QGP → BBN → SAHA RECOMBINATION)
// =============================================================================
export function initEp01RecombinationLab() {
  const canvas = document.getElementById('recombination-canvas');
  if (!canvas || canvas.dataset.initialized === 'true') return;
  canvas.dataset.initialized = 'true';

  const ctx = canvas.getContext('2d');
  const container = canvas.parentElement;
  let Wc = (canvas.width = container.clientWidth || 720);
  let Hc = (canvas.height = container.clientHeight || 400);

  const phases = [
    { id: 0, label: '01 · Cosmic Inflation', tStamp: '10⁻³⁶ → 10⁻³² s', temp: '10²⁷ K (Reheating)', ratio: 'Exponential Metric', desc: 'Alan Guth’s Inflation stretches sub-atomic quantum fluctuations into density ripples, seeding future galaxies.' },
    { id: 1, label: '02 · Higgs Field (God Particle)', tStamp: 'T + 10⁻¹² s', temp: '~10¹⁵ K (Electroweak)', ratio: 'Massless → Massive', desc: 'The Higgs Field freezes into vacuum; quarks, electrons & W/Z bosons interact with Higgs excitations to acquire rest mass, while photons stay massless.' },
    { id: 2, label: '03 · Quark-Gluon Plasma', tStamp: 'T + 10⁻⁶ s', temp: '< 10¹² K', ratio: 'Quarks → p⁺ & n⁰', desc: 'As temperatures dip below 10¹² K (recreated at CERN ALICE), gluons lock quarks into uud Protons & ddu Neutrons (~99% gluon mass + ~1% Higgs quark mass).' },
    { id: 3, label: '04 · BBN First Nuclei', tStamp: 'T + 3 to 20 min', temp: '~10⁹ K', ratio: '75% ¹H / 25% ⁴He', desc: 'Big Bang Nucleosynthesis fuses protons & neutrons into ¹H, ²H, ³He, ⁴He, and ⁷Li inside opaque Thomson fog.' },
    { id: 4, label: '05 · Saha Recombination', tStamp: 'T + 380,000 yr', temp: '3,000 K → 2.725 K', ratio: 'Free γ (CMBR)', desc: 'Saha Ionization balance captures free electrons into neutral atoms; first light travels cleanly across 1,100× redshift.' },
  ];

  let curPhase = 4;
  const setPhase = (idx) => {
    curPhase = idx;
    const p = phases[idx];
    document.querySelectorAll('.recomb-phase-btn').forEach((b) => b.classList.toggle('active', parseInt(b.dataset.phase, 10) === idx));
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('rec-time', p.tStamp);
    set('rec-temp', p.temp);
    set('rec-state', p.ratio);
    set('rec-desc', p.desc);
  };

  document.querySelectorAll('.recomb-phase-btn').forEach((b) => {
    b.addEventListener('click', () => setPhase(parseInt(b.dataset.phase, 10)));
  });
  setPhase(4);

  let t = 0;
  let visible = true;
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
  io.observe(container);
  new ResizeObserver(() => {
    Wc = canvas.width = container.clientWidth || 720;
    Hc = canvas.height = container.clientHeight || 400;
  }).observe(container);

  function frame() {
    requestAnimationFrame(frame);
    if (!visible) return;
    t += 0.03;
    ctx.fillStyle = '#050814';
    ctx.fillRect(0, 0, Wc, Hc);

    const cx = Wc / 2, cy = Hc / 2;
    if (curPhase === 0) {
      for (let r = 0; r < 6; r++) {
        const u = (t * 0.45 + r / 6) % 1;
        ctx.strokeStyle = `rgba(90,210,255,${0.8 * (1 - u)})`;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, u * Wc * 0.46, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.fillStyle = PAL.gold; ctx.font = '700 13px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('INFLATIONARY HORIZON EXPANSION: a(t) ∝ exp(H·t)', cx, 28);
    } else if (curPhase === 1) {
      for (let gx = 60; gx <= Wc - 40; gx += 70) {
        for (let gy = 55; gy <= Hc - 35; gy += 62) {
          ctx.fillStyle = `rgba(255,209,102,${0.25 + 0.2 * Math.sin(t * 3 + gx * 0.02 + gy * 0.02)})`;
          ctx.beginPath(); ctx.arc(gx, gy, 5, 0, Math.PI * 2); ctx.fill();
        }
      }
      const mx = 40 + ((t * 58) % (Wc - 80));
      ctx.fillStyle = PAL.rose; ctx.beginPath(); ctx.arc(mx, cy - 36, 12, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = PAL.cream; ctx.font = '700 12px "JetBrains Mono", monospace'; ctx.textAlign = 'left';
      ctx.fillText('Quark/e⁻ interacts w/ Higgs → MASS', Math.min(mx + 18, Wc - 250), cy - 32);
      const px = 40 + ((t * 170) % (Wc - 80));
      ctx.fillStyle = PAL.cyan; ctx.beginPath(); ctx.arc(px, cy + 44, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillText('Photon (γ) ignores Higgs → c (Massless)', Math.min(px + 14, Wc - 280), cy + 48);
      ctx.fillStyle = PAL.gold; ctx.textAlign = 'center';
      ctx.fillText('HIGGS FIELD VACUUM (246 GeV) & CERN ATLAS/CMS DISCOVERY', cx, 28);
    } else if (curPhase === 2) {
      for (let i = 0; i < 42; i++) {
        const px = cx + Math.sin(t * 1.4 + i * 1.9) * (Wc * 0.36);
        const py = cy + Math.cos(t * 1.1 + i * 2.3) * (Hc * 0.34);
        ctx.fillStyle = ['#5AD2FF', '#FF6B8B', '#FFD166'][i % 3];
        ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = PAL.amber; ctx.font = '700 13px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('CERN-STYLE QUARK-GLUON PLASMA COOLING (< 10¹² K)', cx, 28);
    } else if (curPhase === 3) {
      const ratios = [['¹H (~75%)', 0.75, PAL.cyan], ['⁴He (~25%)', 0.25, PAL.gold], ['²H / ⁷Li (Trace)', 0.08, PAL.mint]];
      ratios.forEach(([nm, v, c], idx) => {
        const y = 90 + idx * 90;
        ctx.fillStyle = PAL.cream; ctx.font = '700 14px "Space Grotesk", sans-serif'; ctx.textAlign = 'left';
        ctx.fillText(nm, 60, y);
        ctx.fillStyle = 'rgba(255,255,255,0.09)'; ctx.fillRect(60, y + 12, Wc - 120, 26);
        ctx.fillStyle = c; ctx.fillRect(60, y + 12, (Wc - 120) * v, 26);
      });
    } else {
      // Bound atoms + decoupled golden photons flying cleanly straight!
      for (let i = 0; i < 6; i++) {
        const ax = (Wc * 0.16) + i * (Wc * 0.135);
        const ay = Hc * 0.52 + (i % 2 === 0 ? -36 : 36);
        ctx.strokeStyle = 'rgba(90,210,255,0.35)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(ax, ay, 22, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = PAL.rose; ctx.beginPath(); ctx.arc(ax, ay, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = PAL.cyan; ctx.beginPath(); ctx.arc(ax + Math.cos(t * 4 + i) * 22, ay + Math.sin(t * 4 + i) * 22, 3.5, 0, Math.PI * 2); ctx.fill();
      }
      for (let g = 0; g < 10; g++) {
        const gx = ((t * 160 + g * 85) % (Wc + 40)) - 20;
        const gy = 70 + g * ((Hc - 120) / 10);
        ctx.fillStyle = PAL.gold; ctx.beginPath(); ctx.arc(gx, gy, 3.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = PAL.mint; ctx.font = '700 13px "JetBrains Mono", monospace'; ctx.textAlign = 'center';
      ctx.fillText('NEUTRAL ATOMS LOCKED — PHOTONS DECOUPLED AT 3,000 K (T + 380k YR)', cx, 28);
    }
  }
  requestAnimationFrame(frame);
}

// =============================================================================
// 3. SIMULATION LAB 03: SOLAR NEBULA & PROTOPLANETARY SORTING (EP01 ACT VII)
// =============================================================================
export function initEp01SolarNebulaStage() {
  const root = document.getElementById('stellar-genesis-stage');
  const canvas = document.getElementById('stellar-stage-canvas');
  if (!root || !canvas || root.dataset.initialized === 'true') return;
  root.dataset.initialized = 'true';

  const container = canvas.parentElement;
  let Wc = container.clientWidth || 800;
  let Hc = container.clientHeight || 500;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050711);
  const camera = new THREE.PerspectiveCamera(45, Wc / Hc, 0.1, 100);
  camera.position.set(0, 3.2, 13.5);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(Wc, Hc);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const softTex = new THREE.CanvasTexture(SC.createStarSpriteCanvas(64));
  const forgeGroup = new THREE.Group();
  scene.add(forgeGroup);

  // Cloud + Nebula Disk + Protosun + Inner/Outer Planet Rings
  const diskGeo = new THREE.BufferGeometry();
  const N = 1600;
  const pos = new Float32Array(N * 3);
  const col = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) {
    const r = 1.0 + Math.random() * 6.2;
    const a = Math.random() * Math.PI * 2;
    pos[i * 3] = Math.cos(a) * r;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 0.45 * (6.5 / r);
    pos[i * 3 + 2] = Math.sin(a) * r;
    col[i * 3] = 1.0;
    col[i * 3 + 1] = r < 2.8 ? 0.58 : 0.78;
    col[i * 3 + 2] = r < 2.8 ? 0.25 : 0.95;
  }
  diskGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  diskGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const disk = new THREE.Points(diskGeo, new THREE.PointsMaterial({
    size: 0.48, map: softTex, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  forgeGroup.add(disk);

  const sun = new THREE.Mesh(
    new THREE.SphereGeometry(1.15, 32, 24),
    new THREE.MeshBasicMaterial({ color: 0xffc14d }),
  );
  forgeGroup.add(sun);

  const planets = [
    { r: 2.1, spd: 1.4, size: 0.14, col: 0x9fb8cc }, // Rocky Earth-like
    { r: 3.1, spd: 0.95, size: 0.12, col: 0xff7b54 }, // Rocky Mars
    { r: 4.5, spd: 0.52, size: 0.34, col: 0xffb703 }, // Gas Giant Jupiter
    { r: 5.8, spd: 0.36, size: 0.28, col: 0x5ad2ff }, // Ice/Gas Outer
  ].map((p) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(p.size, 20, 16), new THREE.MeshBasicMaterial({ color: p.col }));
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(p.r - 0.02, p.r + 0.02, 64),
      new THREE.MeshBasicMaterial({ color: p.col, side: THREE.DoubleSide, transparent: true, opacity: 0.28 }),
    );
    ring.rotation.x = Math.PI / 2;
    forgeGroup.add(mesh, ring);
    return { ...p, mesh, ring };
  });

  const phaseMeta = [
    { title: 'MOLECULAR CLOUD COLLAPSE', era: 'T + 9.2 BYR (4.6 BYA)', temp: '~10 – 50 K', den: '10⁵ cm⁻³', state: 'Supernova Shock Compression', astro: 'Orion / Pillars Analog', nar: 'Cosmic gas and dead-star metals inside a Milky Way molecular cloud collapse under a passing supernova shockwave.' },
    { title: 'SPINNING SOLAR NEBULA (HL TAU)', era: 'T + 9.2 BYR (+100 kyr)', temp: '100 – 1,500 K', den: 'Flat Accretion Disk', state: 'Angular Momentum Conservation', astro: 'ALMA HL Tau Observation', nar: 'Contraction spins up the cloud into a flattened protoplanetary disk—matching ALMA’s real observation of HL Tau.' },
    { title: '99.8% MASS PROTOSUN IGNITES', era: '4.56 Billion Years Ago', temp: '15,000,000 K Core', den: 'p-p Fusion Onset', state: '99.8% Central Mass Concentration', astro: 'T-Tauri Solar Winds', nar: 'Over 99.8% of the nebula forms our central Protosun, unleashing fierce solar winds across the surrounding disk.' },
    { title: 'PLANETARY SORTING (ROCKY VS GAS)', era: '4.50 Billion Years Ago', temp: 'Frost Line ~ 170 K', den: '0.2% Remnant Debris', state: 'Rocky Inner · Gas Giants Outer', astro: 'Goldilocks & Jupiter Fossil', nar: 'Solar winds push H/He gas outward (Jupiter & Saturn), leaving heavy silicates near the Sun to build Earth.' },
  ];

  let curPhase = 3;
  const setPhase = (idx) => {
    curPhase = idx;
    const d = phaseMeta[idx];
    root.querySelectorAll('.stellar-phase-btn').forEach((b, i) => b.classList.toggle('active', i === idx));
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('stellar-phase-title', d.title);
    set('tel-era', d.era);
    set('tel-core-temp', d.temp);
    set('tel-core-density', d.den);
    set('tel-phys-state', d.state);
    set('tel-astro', d.astro);
    set('stellar-phase-narrative', d.nar);
    sun.scale.setScalar(idx === 0 ? 0.35 : idx === 1 ? 0.72 : 1.0);
    planets.forEach((pl) => {
      pl.mesh.visible = idx >= 2;
      pl.ring.visible = idx >= 2;
    });
  };
  root.querySelectorAll('.stellar-phase-btn').forEach((b) => b.addEventListener('click', () => setPhase(parseInt(b.dataset.phase, 10))));
  setPhase(3);

  let rotX = 0.35, rotY = 0.0, dragging = false, px = 0, py = 0;
  canvas.addEventListener('mousedown', (e) => { dragging = true; px = e.clientX; py = e.clientY; });
  window.addEventListener('mouseup', () => { dragging = false; });
  window.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    rotY += (e.clientX - px) * 0.008;
    rotX += (e.clientY - py) * 0.008;
    px = e.clientX; py = e.clientY;
  });

  let visible = true, t = 0;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 }).observe(container);
  new ResizeObserver(() => {
    Wc = container.clientWidth || 800; Hc = container.clientHeight || 500;
    camera.aspect = Wc / Hc; camera.updateProjectionMatrix(); renderer.setSize(Wc, Hc);
  }).observe(container);

  function animate() {
    requestAnimationFrame(animate);
    if (!visible) return;
    t += 0.016;
    disk.rotation.y += 0.0045;
    forgeGroup.rotation.x += (rotX - forgeGroup.rotation.x) * 0.08;
    forgeGroup.rotation.y += (rotY - forgeGroup.rotation.y) * 0.08;
    planets.forEach((pl, i) => {
      const a = t * pl.spd + i * 1.4;
      pl.mesh.position.set(Math.cos(a) * pl.r, 0, Math.sin(a) * pl.r);
    });
    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);
}

// =============================================================================
// 4. INTERACTIVE 21-CARD UPSC PYQ EXPLORER
// =============================================================================
export function initEp01PyqExplorer() {
  const host = document.getElementById('ep01-pyq-grid');
  if (!host || host.dataset.initialized === 'true') return;
  host.dataset.initialized = 'true';

  const renderCards = (filter) => {
    const items = UPSC_PYQ_BANK_EP01.filter((q) => {
      if (filter === 'all') return true;
      if (filter === 'prelims' || filter === 'mains') return q.type === filter;
      if (filter === 'ca') return q.ca;
      if (filter === 'static') return !q.ca;
      return true;
    });

    host.innerHTML = items.map((q) => `
      <div class="ep01-pyq-card" data-open="false">
        <div class="pyq-card-top">
          <span class="pyq-tag">${q.tag}</span>
          <span class="pyq-badge ${q.ca ? 'ca' : 'static'}">${q.ca ? '[CA] TRIGGER' : '[STATIC] CORE'}</span>
        </div>
        <div class="pyq-act">${q.act}</div>
        <p class="pyq-q">${q.q}</p>
        <p class="pyq-opts">${q.opts}</p>
        <button type="button" class="pyq-reveal-btn">Reveal Answer &amp; Synthesis</button>
        <div class="pyq-ans">${q.ans}</div>
      </div>
    `).join('');

    host.querySelectorAll('.pyq-reveal-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.ep01-pyq-card');
        const open = card.getAttribute('data-open') === 'true';
        card.setAttribute('data-open', open ? 'false' : 'true');
        btn.textContent = open ? 'Reveal Answer & Synthesis' : 'Hide Answer';
      });
    });
  };

  document.querySelectorAll('.pyq-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pyq-filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderCards(btn.dataset.filter || 'all');
    });
  });

  renderCards('all');
}
