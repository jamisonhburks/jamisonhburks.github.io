// Public, corroborated works live today (Dec 2026).
// When each Wave 1–3 preprint drops, paste its block from ../WAVE_1_TO_3_UNLOCK_SNIPPETS.md at the top of PUBLICATIONS.

const PUBLICATIONS = [
  {
    id: "garger2026tb",
    year: 2026,
    title: "Time-resolved predictability of end-of-therapy outcome and relapse after cure in Phase 3 tuberculosis trials",
    authors: "Dániel Garger*, <strong>Jamison H. Burks*</strong>, et al., Francesco Paolo Casale",
    venue: "medRxiv Preprint (In review at BMC Medicine)",
    roleBadge: "Co-First Author",
    isCoLead: true,
    isLead: true,
    pillar: "ehr",
    hasCode: false,
    summary: "Across 2,918 harmonized participants in two Phase 3 tuberculosis trials, time-resolved tabular and LLM-embedding models quantify how end-of-therapy and post-cure relapse predictability evolve monthly—improving relapse-free risk stratification (94.8% vs. 78.5% 4-month relapse-free survival) while identifying the clinical observability ceiling motivating relapse-specific biomarkers.",
    links: [
      { label: "DOI / Preprint", url: "https://doi.org/10.64898/2026.09.15.26362605" }
    ],
    bibtex: `@article{garger2026time,\n  title={Time-resolved predictability of end-of-therapy outcome and relapse after cure in Phase 3 tuberculosis trials},\n  author={Garger, D{\\'a}niel and Burks, Jamison H. and others and Casale, Francesco Paolo},\n  journal={medRxiv},\n  year={2026},\n  doi={10.64898/2026.09.15.26362605}\n}`
  },
  {
    id: "hager2026risq",
    year: 2026,
    title: "Learning the shared structure of human health across diseases, modalities, and time",
    authors: "Paul Hager, ..., <strong>Jamison H. Burks</strong>, ..., Francesco Paolo Casale",
    venue: "medRxiv Preprint (In review at Nature Health)",
    roleBadge: null,
    isLead: false,
    pillar: "ehr",
    hasCode: false,
    summary: "Introduces RisQ, a unified multimodal representation of human health queried via natural language to estimate disease risk across arbitrary conditions and time horizons—trained in 488,170 UK Biobank participants, zero-shot validated in 257,538 All of Us participants, and biologically grounded via loss-of-function genetic associations.",
    links: [
      { label: "DOI / Preprint", url: "https://doi.org/10.64898/2026.07.07.26357373" }
    ],
    bibtex: `@article{hager2026learning,\n  title={Learning the shared structure of human health across diseases, modalities, and time},\n  author={Hager, Paul and others and Burks, Jamison H. and others and Casale, Francesco Paolo},\n  journal={medRxiv},\n  year={2026},\n  doi={10.64898/2026.07.07.26357373}\n}`
  },
  {
    id: "lima2026hiv",
    year: 2026,
    title: "Genetic Influences on Long-term CSF and Plasma Biomarker Stability in People With HIV (S22.002)",
    authors: "Daniel V. Siqueira Lima Junior, Mattia Trunfio, <strong>Jamison H. Burks</strong>, Scott Letendre, Benjamin L. Smarr, ..., Ronald J. Ellis",
    venue: "Neurology (Conference Abstract)",
    roleBadge: null,
    isLead: false,
    pillar: "ehr",
    hasCode: false,
    summary: "Examines 12-year intra-individual stability of paired cerebrospinal fluid and plasma neuroinflammatory and neurodegenerative biomarkers (CSF Aβ-42 r = 0.84, sTNFR-II r = 0.86) and host genetic SNP modulation in the CHARTER HIV cohort.",
    links: [
      { label: "DOI", url: "https://doi.org/10.1212/wnl.0000000000217739" }
    ],
    bibtex: `@article{lima2026genetic,\n  title={Genetic Influences on Long-term CSF and Plasma Biomarker Stability in People With HIV},\n  author={Siqueira Lima Junior, Daniel Vicente and Trunfio, Mattia and Burks, Jamison H. and others and Ellis, Ronald J.},\n  journal={Neurology},\n  year={2026},\n  doi={10.1212/wnl.0000000000217739}\n}`
  },
  {
    id: "burks2026skintemp",
    year: 2026,
    title: "Wearable-derived skin temperature dynamics during sleep reveal cardiovascular perfusion deficits through mechanistic modeling",
    authors: "<strong>Jamison H. Burks</strong>, Lauryn Keeler Bruce, Varun K. Viswanath, Ashley E. Mason, Benjamin L. Smarr",
    venue: "npj Digital Medicine 9, 464",
    roleBadge: "1st & Corresponding",
    isLead: true,
    pillar: "wearables",
    hasCode: true,
    summary: "Develops a physics-informed dynamical model of nocturnal distal skin temperature and activity in uncontrolled free-living settings, explaining substantially more longitudinal variance than equally parsimonious linear baselines and separating cardiovascular cohorts with thermoregulatory perfusion deficits.",
    links: [
      { label: "Article", url: "https://doi.org/10.1038/s41746-026-02633-2" },
      { label: "Code", url: "https://github.com/jamisonhburks/skin-temperature-cardiovascular-perfusion" }
    ],
    bibtex: `@article{burks2026wearable,\n  title={Wearable-derived skin temperature dynamics during sleep reveal cardiovascular perfusion deficits through mechanistic modeling},\n  author={Burks, Jamison H. and Keeler Bruce, Lauryn and Viswanath, Varun K. and Mason, Ashley E. and Smarr, Benjamin L.},\n  journal={npj Digital Medicine},\n  volume={9},\n  pages={464},\n  year={2026},\n  doi={10.1038/s41746-026-02633-2}\n}`
  },
  {
    id: "viswanath2026diabetes",
    year: 2026,
    title: "Sleep and temperature data from wearable devices support noninvasive detection of diabetes mellitus in a large-scale, retrospective analysis",
    authors: "Varun K. Viswanath*, Shreenithi Navaneethan*, <strong>Jamison H. Burks*</strong>, et al., Ashley E. Mason, Edward J. Wang, Benjamin L. Smarr",
    venue: "Communications Medicine 6, 223",
    roleBadge: "Co-First Author",
    isCoLead: true,
    isLead: true,
    pillar: "wearables",
    hasCode: false,
    summary: "Demonstrates across >11,000 TemPredict participants that 21-night longitudinal windows of biologically informed distal body temperature, circadian disruption, and sleep features achieve 0.88 AUROC for noninvasive diabetes detection and generalize across population-imbalanced cohorts.",
    links: [
      { label: "Article", url: "https://doi.org/10.1038/s43856-026-01501-0" }
    ],
    bibtex: `@article{viswanath2026sleep,\n  title={Sleep and temperature data from wearable devices support noninvasive detection of diabetes mellitus in a large-scale, retrospective analysis},\n  author={Viswanath, Varun K. and Navaneethan, Shreenithi and Burks, Jamison H. and others and Smarr, Benjamin L.},\n  journal={Communications Medicine},\n  volume={6},\n  pages={223},\n  year={2026},\n  doi={10.1038/s43856-026-01501-0}\n}`
  },
  {
    id: "burks2026mouse",
    year: 2026,
    title: "Dynamical model of aperiodic locomotor activity effects on mouse core body temperature removes transient perturbations from longitudinal temperature signals",
    authors: "<strong>Jamison H. Burks</strong>, Benjamin L. Smarr",
    venue: "Scientific Reports 16, 2164",
    roleBadge: "1st & Corresponding",
    isLead: true,
    pillar: "wearables",
    hasCode: false,
    summary: "Introduces a parsimonious time-domain dynamical model that disentangles nonlinear, aperiodic locomotor heating and resting-state cooling from endogenous circadian and ultradian rhythms, isolating physiological sex and estrous-cycle parameter shifts.",
    links: [
      { label: "Article", url: "https://doi.org/10.1038/s41598-025-31953-8" }
    ],
    bibtex: `@article{burks2026dynamical,\n  title={Dynamical model of aperiodic locomotor activity effects on mouse core body temperature removes transient perturbations from longitudinal temperature signals},\n  author={Burks, Jamison H. and Smarr, Benjamin L.},\n  journal={Scientific Reports},\n  volume={16},\n  pages={2164},\n  year={2026},\n  doi={10.1038/s41598-025-31953-8}\n}`
  },
  {
    id: "burks2025thesis",
    year: 2025,
    title: "Towards Systems Approaches for Processing Longitudinal Physiological Time Series for Health and Disease Monitoring",
    authors: "<strong>Jamison H. Burks</strong>",
    venue: "PhD Dissertation, UC San Diego Bioengineering",
    roleBadge: "Sole Author",
    isLead: true,
    pillar: "wearables",
    hasCode: false,
    summary: "Establishes that framing free-living longitudinal physiological signals through state-space and system-identification models recovers stationary, mechanistically interpretable physiological parameters that explain emergent statistical and multiscale complexity features.",
    links: [
      { label: "eScholarship", url: "https://escholarship.org/uc/item/1p076598" }
    ],
    bibtex: `@phdthesis{burks2025towards,\n  title={Towards Systems Approaches for Processing Longitudinal Physiological Time Series for Health and Disease Monitoring},\n  author={Burks, Jamison H.},\n  school={University of California, San Diego},\n  year={2025}\n}`
  },
  {
    id: "burks2025msaad",
    year: 2025,
    title: "Multiscale Average Absolute Difference (MSAAD): A Computationally Efficient and Nonparametric Adaptation of Line Length for Noisy, Uncontrolled Wearables Time Series",
    authors: "<strong>Jamison H. Burks</strong>, et al., Benjamin L. Smarr",
    venue: "Algorithms 18(9), 577",
    roleBadge: "1st & Corresponding",
    isLead: true,
    pillar: "wearables",
    hasCode: true,
    summary: "Presents MSAAD, a fast nonparametric multiscale time-series operator outperforming multiscale sample entropy and Katz fractal dimension in runtime, short-window stability, diabetic cohort separation, and detection of age-related critical slowing down.",
    links: [
      { label: "Article", url: "https://doi.org/10.3390/a18090577" },
      { label: "Code", url: "https://github.com/jamisonhburks/msaad" }
    ],
    bibtex: `@article{burks2025msaad,\n  title={Multiscale Average Absolute Difference (MSAAD): A Computationally Efficient and Nonparametric Adaptation of Line Length for Noisy, Uncontrolled Wearables Time Series},\n  author={Burks, Jamison H. and others and Smarr, Benjamin L.},\n  journal={Algorithms},\n  volume={18},\n  number={9},\n  pages={577},\n  year={2025},\n  doi={10.3390/a18090577}\n}`
  },
  {
    id: "burks2025cgm",
    year: 2025,
    title: "Chronobiologically-informed features from CGM data provide unique information for XGBoost prediction of longer-term glycemic dysregulation in 8,000 individuals with type-2 diabetes",
    authors: "<strong>Jamison H. Burks</strong>, et al., Benjamin L. Smarr",
    venue: "PLOS Digital Health 4(4), e0000815",
    roleBadge: "1st Author",
    isLead: true,
    pillar: "wearables",
    hasCode: true,
    summary: "Develops multi-timescale chronobiological complexity features across longitudinal Dexcom continuous glucose monitoring records in 8,000 individuals with type 2 diabetes, improving multi-day glycemic stability prediction.",
    links: [
      { label: "Article", url: "https://doi.org/10.1371/journal.pdig.0000815" },
      { label: "Code", url: "https://github.com/jamisonhburks/cgm-chronobiological-features" },
      { label: "Dataset", url: "https://doi.org/10.6075/j0br8sk9" }
    ],
    bibtex: `@article{burks2025chronobiologically,\n  title={Chronobiologically-informed features from CGM data provide unique information for XGBoost prediction of longer-term glycemic dysregulation in 8,000 individuals with type-2 diabetes},\n  author={Burks, Jamison H. and others and Smarr, Benjamin L.},\n  journal={PLOS Digital Health},\n  volume={4},\n  number={4},\n  pages={e0000815},\n  year={2025},\n  doi={10.1371/journal.pdig.0000815}\n}`
  },
  {
    id: "soltani2025circadian",
    year: 2025,
    title: "Augmenting Circadian Biology Research With Data Science",
    authors: "Severine Soltani*, <strong>Jamison H. Burks*</strong>, Benjamin L. Smarr",
    venue: "Journal of Biological Rhythms 40(2), 143–170",
    roleBadge: "Co-First Author",
    isCoLead: true,
    isLead: true,
    pillar: "wearables",
    hasCode: false,
    summary: "Methodological review bridging biological rhythms domain structure with modern longitudinal data science so rhythmic variance is harnessed rather than averaged away as noise.",
    links: [
      { label: "Article", url: "https://doi.org/10.1177/07487304241310923" }
    ],
    bibtex: `@article{soltani2025augmenting,\n  title={Augmenting Circadian Biology Research With Data Science},\n  author={Soltani, Severine and Burks, Jamison H. and Smarr, Benjamin L.},\n  journal={Journal of Biological Rhythms},\n  volume={40},\n  number={2},\n  pages={143--170},\n  year={2025},\n  doi={10.1177/07487304241310923}\n}`
  },
  {
    id: "burks2024sexdebiasing",
    year: 2024,
    title: "General feature selection technique supporting sex-debiasing in chronic illness algorithms validated using wearable device data",
    authors: "<strong>Jamison H. Burks</strong>, Lauryn Keeler Bruce, Patrick Kasl, Severine Soltani, Varun Viswanath, ..., Ashley E. Mason, Benjamin L. Smarr",
    venue: "npj Women's Health 2, 37",
    roleBadge: "1st Author",
    isLead: true,
    pillar: "wearables",
    hasCode: false,
    summary: "Formalizes how demographic-specific disease vectors cancel in pooled clinical ML models and introduces a two-stage statistical feature-selection pipeline minimizing sex-effect disparity across diabetes, hypertension, and comorbid cohorts.",
    links: [
      { label: "Article", url: "https://doi.org/10.1038/s44294-024-00041-z" }
    ],
    bibtex: `@article{burks2024general,\n  title={General feature selection technique supporting sex-debiasing in chronic illness algorithms validated using wearable device data},\n  author={Burks, Jamison H. and Keeler Bruce, Lauryn and others and Mason, Ashley E. and Smarr, Benjamin L.},\n  journal={npj Women's Health},\n  volume={2},\n  pages={37},\n  year={2024},\n  doi={10.1038/s44294-024-00041-z}\n}`
  },
  {
    id: "bu2024vcmng",
    year: 2024,
    title: "Non-invasive ventral cervical magnetoneurography as a proxy of in vivo lipopolysaccharide-induced inflammation",
    authors: "Yifeng Bu, <strong>Jamison Burks</strong>, ..., Truong Q. Nguyen, Imanuel R. Lerman",
    venue: "Communications Biology 7, 893",
    roleBadge: null,
    isLead: false,
    pillar: "wearables",
    hasCode: false,
    summary: "Demonstrates in human intravenous lipopolysaccharide endotoxemia challenge that optically pumped magnetometer cervical magnetoneurography tracks circulating TNF-α dynamics and discriminates IL-6 and IL-10 inflammatory responder endotypes.",
    links: [
      { label: "Article", url: "https://doi.org/10.1038/s42003-024-06435-8" }
    ],
    bibtex: `@article{bu2024noninvasive,\n  title={Non-invasive ventral cervical magnetoneurography as a proxy of in vivo lipopolysaccharide-induced inflammation},\n  author={Bu, Yifeng and Burks, Jamison and others and Lerman, Imanuel R.},\n  journal={Communications Biology},\n  volume={7},\n  pages={893},\n  year={2024},\n  doi={10.1038/s42003-024-06435-8}\n}`
  }
];

const SOFTWARE = [
  {
    name: "skin-temperature-cardiovascular-perfusion",
    kind: "Code · Python / Jupyter",
    url: "https://github.com/jamisonhburks/skin-temperature-cardiovascular-perfusion",
    desc: "Reference implementation of physics-informed nocturnal wearable skin-temperature state modeling for cardiovascular perfusion stratification.",
    paper: "npj Digital Medicine (2026)"
  },
  {
    name: "cgm-chronobiological-features",
    kind: "Code · Python (MIT)",
    url: "https://github.com/jamisonhburks/cgm-chronobiological-features",
    desc: "Multi-timescale chronobiological complexity feature engineering and longitudinal glycemic stability prediction for continuous glucose monitoring.",
    paper: "PLOS Digital Health (2025)"
  },
  {
    name: "msaad",
    kind: "Code · Time-Series Operator",
    url: "https://github.com/jamisonhburks/msaad",
    desc: "Multiscale Average Absolute Difference (MSAAD): fast nonparametric multiscale temporal complexity extraction for noisy physiological time series.",
    paper: "Algorithms (2025)"
  },
  {
    name: "UCSD CGM Chronobiological Dataset",
    kind: "Open Dataset · DOI",
    url: "https://doi.org/10.6075/j0br8sk9",
    desc: "Archived feature and benchmark dataset supporting longer-term glycemic dysregulation modeling across 8,000 individuals with type 2 diabetes.",
    paper: "UC San Diego Library Digital Collections"
  }
];

/* =========================================================================
   Interactive 3-Tab Canvas "Observation Firewall" Dynamical Simulator
   ========================================================================= */
const SIM_MODES = {
  ehr: {
    naiveLabel: "Naive Entangled",
    fwLabel: "Firewalled State-Space",
    captionNaive:
      "<strong>Naive Entangled Model:</strong> During an 8-hour unmeasured overnight gap, missing lab draws are misread as clinical stability—pulling predicted risk falsely downward below the alert threshold.",
    captionFw:
      "<strong>Firewalled State-Space Model:</strong> Absent orders contribute zero precision update (&delta;&Lambda; = 0), keeping latent physiology drift-free while the 90% uncertainty cone widens monotonically across silence."
  },
  pkpd: {
    naiveLabel: "Trough-Only",
    fwLabel: "Tobit + Early Check",
    captionNaive:
      "<strong>Trough-Only Clinic Visits:</strong> Sampling solely at late pre-dose troughs aliases fast post-treatment clearance onto slow rebound, while treating sub-floor scans as interior values biases forecasts.",
    captionFw:
      "<strong>Censoring-Aware Filter + Early Check:</strong> Modeling the detection floor (LLOQ) and adding a single early post-dose check resolves acute clearance kinetics and tightens relapse trajectories."
  },
  wearable: {
    naiveLabel: "Raw Observed Signal",
    fwLabel: "Mechanistic Separation",
    captionNaive:
      "<strong>Raw Free-Living Signal:</strong> Aperiodic nocturnal movement and ambient perturbations inject transient heating spikes that mask the underlying cardiovascular and circadian trajectory.",
    captionFw:
      "<strong>Mechanistic State Separation:</strong> Explicitly modeling activity-driven heating and passive cooling strips transient perturbations in the time domain to recover the stationary endogenous physiology."
  }
};

class DynamicsSimulator {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.mode = "ehr";
    this.firewalled = true;
    this.reducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.playing = !this.reducedMotion;
    this.progress = this.reducedMotion ? 1 : 0.25;
    this.lastTs = 0;

    this.resize();
    window.addEventListener("resize", () => this.resize());
    this.updateCopy();
    this.draw();
    requestAnimationFrame((ts) => this.tick(ts));
  }

  getTokens() {
    const cs = getComputedStyle(document.documentElement);
    return {
      surface: cs.getPropertyValue("--surface").trim() || "#ffffff",
      ink: cs.getPropertyValue("--ink").trim() || "#141923",
      muted: cs.getPropertyValue("--ink-muted").trim() || "#4b5563",
      subtle: cs.getPropertyValue("--ink-subtle").trim() || "#6b7280",
      border: cs.getPropertyValue("--border").trim() || "#e3e2dc",
      accent: cs.getPropertyValue("--accent").trim() || "#0f4c5c",
      accentSoft: cs.getPropertyValue("--accent-soft").trim() || "rgba(15,76,92,0.14)",
      warn: cs.getPropertyValue("--warn").trim() || "#b45309",
      warnSoft: cs.getPropertyValue("--warn-soft").trim() || "rgba(180,83,9,0.14)",
      danger: cs.getPropertyValue("--danger").trim() || "#b91c1c",
      dangerSoft: cs.getPropertyValue("--danger-soft").trim() || "rgba(185,28,28,0.12)"
    };
  }

  resize() {
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = Math.max(320, rect.width);
    this.h = Math.max(210, rect.height);
    this.canvas.width = Math.round(this.w * dpr);
    this.canvas.height = Math.round(this.h * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.draw();
  }

  setMode(mode) {
    this.mode = mode;
    this.progress = this.reducedMotion ? 1 : 0.15;
    this.updateCopy();
    this.draw();
  }

  setFirewalled(val) {
    this.firewalled = val;
    this.updateCopy();
    this.draw();
  }

  togglePlay() {
    this.playing = !this.playing;
    if (this.playing && this.progress >= 1) this.progress = 0.05;
    return this.playing;
  }

  updateCopy() {
    const m = SIM_MODES[this.mode];
    const btnNaive = document.getElementById("sim-btn-naive");
    const btnFw = document.getElementById("sim-btn-firewalled");
    btnNaive.textContent = m.naiveLabel;
    btnFw.textContent = m.fwLabel;
    btnNaive.classList.toggle("active", !this.firewalled);
    btnFw.classList.toggle("active", this.firewalled);
    btnNaive.setAttribute("aria-pressed", String(!this.firewalled));
    btnFw.setAttribute("aria-pressed", String(this.firewalled));

    document.getElementById("sim-caption").innerHTML = this.firewalled
      ? m.captionFw
      : m.captionNaive;

    const tk = this.getTokens();
    const legendEl = document.getElementById("sim-legend");
    if (this.mode === "ehr") {
      legendEl.innerHTML = `
        <span class="leg-item"><i class="leg-swatch" style="background:${tk.subtle}"></i>True latent state</span>
        <span class="leg-item"><i class="leg-swatch" style="background:${this.firewalled ? tk.accent : tk.danger}"></i>${this.firewalled ? "Firewalled belief ± 90% CI" : "Naive drift"}</span>
        <span class="leg-item"><i class="leg-swatch" style="background:${tk.warn}"></i>Clinical alert threshold</span>
      `;
    } else if (this.mode === "pkpd") {
      legendEl.innerHTML = `
        <span class="leg-item"><i class="leg-swatch" style="background:${tk.subtle}"></i>True tissue kinetics</span>
        <span class="leg-item"><i class="leg-swatch" style="background:${this.firewalled ? tk.accent : tk.danger}"></i>${this.firewalled ? "Tobit-filtered curve" : "Aliased trough fit"}</span>
        <span class="leg-item"><i class="leg-swatch" style="background:${tk.warn}"></i>Detection floor (LLOQ)</span>
      `;
    } else {
      legendEl.innerHTML = `
        <span class="leg-item"><i class="leg-swatch" style="background:${tk.subtle}"></i>Observed wearable signal</span>
        <span class="leg-item"><i class="leg-swatch" style="background:${tk.warn}"></i>Activity bursts</span>
        <span class="leg-item"><i class="leg-swatch" style="background:${tk.accent}"></i>Deconfounded physiology</span>
      `;
    }
  }

  tick(ts) {
    if (!this.lastTs) this.lastTs = ts;
    const dt = Math.min(0.05, (ts - this.lastTs) / 1000);
    this.lastTs = ts;

    if (this.playing) {
      this.progress += dt * 0.14;
      if (this.progress > 1.28) this.progress = 0.08;
      this.draw();
    }
    requestAnimationFrame((t) => this.tick(t));
  }

  draw() {
    const ctx = this.ctx;
    const tk = this.getTokens();
    const w = this.w;
    const h = this.h;
    const pad = { l: 46, r: 22, t: 24, b: 32 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;
    const cursor = Math.min(1, Math.max(0.06, this.progress));

    ctx.clearRect(0, 0, w, h);

    // Subtle horizontal grid
    ctx.strokeStyle = tk.border;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 3; i++) {
      const y = pad.t + (ph * i) / 3;
      ctx.beginPath();
      ctx.moveTo(pad.l, y);
      ctx.lineTo(w - pad.r, y);
      ctx.stroke();
    }

    const toX = (u) => pad.l + u * pw;
    const toY = (v) => pad.t + (1 - v) * ph;

    if (this.mode === "ehr") {
      this.drawEhr(ctx, tk, pad, pw, ph, toX, toY, cursor);
    } else if (this.mode === "pkpd") {
      this.drawPkpd(ctx, tk, pad, pw, ph, toX, toY, cursor);
    } else {
      this.drawWearable(ctx, tk, pad, pw, ph, toX, toY, cursor);
    }

    // Playhead indicator
    if (cursor < 0.995) {
      const cx = toX(cursor);
      ctx.save();
      ctx.strokeStyle = tk.accent;
      ctx.globalAlpha = 0.35;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(cx, pad.t);
      ctx.lineTo(cx, h - pad.b);
      ctx.stroke();
      ctx.restore();
    }
  }

  drawEhr(ctx, tk, pad, pw, ph, toX, toY, cursor) {
    const gapStart = 0.38;
    const gapEnd = 0.84;

    // Silent gap shading
    ctx.fillStyle = this.firewalled ? tk.accentSoft : tk.dangerSoft;
    ctx.fillRect(toX(gapStart), pad.t, toX(gapEnd) - toX(gapStart), ph);

    ctx.fillStyle = tk.subtle;
    ctx.font = "500 10.5px 'JetBrains Mono', monospace";
    ctx.fillText("8-HOUR UNMEASURED GAP (0 LABS)", toX(gapStart) + 8, pad.t + 14);

    // Clinical threshold line (drawn over ribbon later too; keep subtle backing)
    const threshY = toY(0.66);

    const trueFn = (u) => 0.34 + 0.44 * Math.pow(u, 1.35) + 0.03 * Math.sin(u * 14);
    const estFn = (u) => {
      if (u <= gapStart) return trueFn(u);
      if (u <= gapEnd) {
        const g = (u - gapStart) / (gapEnd - gapStart);
        if (this.firewalled) {
          return trueFn(gapStart) + 0.19 * g;
        }
        // Phantom stabilization downward drift
        return trueFn(gapStart) - 0.23 * Math.sin(g * Math.PI * 0.78);
      }
      return trueFn(u);
    };
    const halfWidthFn = (u) => {
      if (u <= gapStart) return 0.045;
      if (u <= gapEnd) {
        const g = (u - gapStart) / (gapEnd - gapStart);
        return this.firewalled ? 0.045 + 0.18 * Math.pow(g, 0.85) : 0.045 + 0.025 * g;
      }
      return 0.05;
    };

    const steps = 110;
    const maxStep = Math.max(2, Math.floor(steps * cursor));

    // Uncertainty ribbon
    ctx.beginPath();
    for (let i = 0; i <= maxStep; i++) {
      const u = i / steps;
      const x = toX(u);
      const y = toY(Math.min(0.98, estFn(u) + halfWidthFn(u)));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    for (let i = maxStep; i >= 0; i--) {
      const u = i / steps;
      const x = toX(u);
      const y = toY(Math.max(0.02, estFn(u) - halfWidthFn(u)));
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = this.firewalled ? tk.accentSoft : tk.dangerSoft;
    ctx.fill();

    // True latent curve (dashed)
    ctx.save();
    ctx.strokeStyle = tk.subtle;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    for (let i = 0; i <= maxStep; i++) {
      const u = i / steps;
      const x = toX(u);
      const y = toY(trueFn(u));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // Model estimate line
    ctx.strokeStyle = this.firewalled ? tk.accent : tk.danger;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= maxStep; i++) {
      const u = i / steps;
      const x = toX(u);
      const y = toY(estFn(u));
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Observed lab draws
    const drawTimes = [0.06, 0.14, 0.23, 0.31, 0.38, 0.85, 0.94];
    ctx.fillStyle = tk.ink;
    drawTimes.forEach((t) => {
      if (t <= cursor) {
        ctx.beginPath();
        ctx.arc(toX(t), toY(trueFn(t)), 3.8, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Draw threshold line on top of ribbon so it never breaks across the gap
    ctx.save();
    ctx.strokeStyle = tk.warn;
    ctx.lineWidth = 1.4;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(pad.l, threshY);
    ctx.lineTo(pad.l + pw, threshY);
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = tk.warn;
    ctx.font = "500 10.5px 'JetBrains Mono', monospace";
    ctx.fillText("Alert threshold", pad.l + 6, threshY - 6);

    // Axis labels
    ctx.fillStyle = tk.subtle;
    ctx.font = "400 10.5px 'JetBrains Mono', monospace";
    ctx.fillText("Dense monitoring", pad.l, pad.t + ph + 20);
    ctx.fillText("Overnight gap", toX(0.54), pad.t + ph + 20);
    ctx.fillText("Return draw", toX(0.84), pad.t + ph + 20);
  }

  drawPkpd(ctx, tk, pad, pw, ph, toX, toY, cursor) {
    const floorVal = 0.22;
    const floorY = toY(floorVal);

    // Detection floor band
    ctx.fillStyle = tk.warnSoft;
    ctx.fillRect(pad.l, floorY, pw, pad.t + ph - floorY);
    ctx.save();
    ctx.strokeStyle = tk.warn;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(pad.l, floorY);
    ctx.lineTo(pad.l + pw, floorY);
    ctx.stroke();
    ctx.restore();

    // True fast resorption + slow washout rebound across two cycles
    const trueFn = (u) => {
      const c1 = 0.78 * Math.exp(-u * 14) + 0.08 + 0.42 * Math.pow(Math.max(0, u - 0.36), 1.6);
      return Math.min(0.92, c1);
    };
    const estFn = (u) => {
      if (this.firewalled) return trueFn(u);
      // Trough-only slow aliased fit
      return 0.72 * Math.exp(-u * 2.7) + 0.24 * Math.pow(u, 1.4) + 0.12;
    };

    const steps = 110;
    const maxStep = Math.max(2, Math.floor(steps * cursor));

    // Uncertainty band
    ctx.beginPath();
    for (let i = 0; i <= maxStep; i++) {
      const u = i / steps;
      const bw = this.firewalled ? 0.055 : 0.09;
      const y = toY(Math.min(0.98, estFn(u) + bw));
      if (i === 0) ctx.moveTo(toX(u), y);
      else ctx.lineTo(toX(u), y);
    }
    for (let i = maxStep; i >= 0; i--) {
      const u = i / steps;
      const bw = this.firewalled ? 0.055 : 0.09;
      const y = toY(Math.max(0.03, estFn(u) - bw));
      ctx.lineTo(toX(u), y);
    }
    ctx.closePath();
    ctx.fillStyle = this.firewalled ? tk.accentSoft : tk.dangerSoft;
    ctx.fill();

    // True curve
    ctx.save();
    ctx.strokeStyle = tk.subtle;
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    for (let i = 0; i <= maxStep; i++) {
      const u = i / steps;
      if (i === 0) ctx.moveTo(toX(u), toY(trueFn(u)));
      else ctx.lineTo(toX(u), toY(trueFn(u)));
    }
    ctx.stroke();
    ctx.restore();

    // Model fit
    ctx.strokeStyle = this.firewalled ? tk.accent : tk.danger;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= maxStep; i++) {
      const u = i / steps;
      if (i === 0) ctx.moveTo(toX(u), toY(estFn(u)));
      else ctx.lineTo(toX(u), toY(estFn(u)));
    }
    ctx.stroke();

    // Visits: baseline + troughs (+ Day-7 check when firewalled)
    const visits = this.firewalled ? [0.02, 0.14, 0.56, 0.92] : [0.02, 0.56, 0.92];
    visits.forEach((t) => {
      if (t <= cursor) {
        const val = Math.max(floorVal, trueFn(t));
        ctx.fillStyle = t === 0.14 ? tk.accent : tk.ink;
        ctx.beginPath();
        ctx.arc(toX(t), toY(val), t === 0.14 ? 4.8 : 3.8, 0, Math.PI * 2);
        ctx.fill();
        if (t === 0.14) {
          ctx.fillStyle = tk.accent;
          ctx.font = "500 10.5px 'JetBrains Mono', monospace";
          ctx.fillText("Early check", toX(t) + 7, toY(val) - 5);
        }
      }
    });

    // Draw LLOQ label cleanly at bottom-right inside floor band, clear of curve
    ctx.fillStyle = tk.warn;
    ctx.font = "500 10.5px 'JetBrains Mono', monospace";
    const lloqLabel = "Detection floor (left-censored LLOQ)";
    const lw = ctx.measureText(lloqLabel).width;
    ctx.fillText(lloqLabel, pad.l + pw - lw - 8, pad.t + ph - 7);

    ctx.fillStyle = tk.subtle;
    ctx.font = "400 10.5px 'JetBrains Mono', monospace";
    ctx.fillText("Dose (t=0)", pad.l, pad.t + ph + 20);
    ctx.fillText("Maintenance trough", toX(0.5), pad.t + ph + 20);
    ctx.fillText("Washout rebound", toX(0.82), pad.t + ph + 20);
  }

  drawWearable(ctx, tk, pad, pw, ph, toX, toY, cursor) {
    const spikes = [
      { t: 0.19, amp: 0.25 },
      { t: 0.44, amp: 0.31 },
      { t: 0.67, amp: 0.22 },
      { t: 0.83, amp: 0.27 }
    ];
    const endoFn = (u) => 0.44 + 0.18 * Math.sin(u * Math.PI * 2 - 0.8);
    const spikeResponse = (u) => {
      let s = 0;
      for (const sp of spikes) {
        if (u >= sp.t) s += sp.amp * Math.exp(-(u - sp.t) * 18);
      }
      return s;
    };
    const rawFn = (u) => Math.min(0.95, endoFn(u) + spikeResponse(u) + 0.015 * Math.sin(u * 55));

    const steps = 140;
    const maxStep = Math.max(2, Math.floor(steps * cursor));

    // Activity burst impulses along baseline
    ctx.fillStyle = tk.warn;
    spikes.forEach((sp) => {
      if (sp.t <= cursor) {
        const x = toX(sp.t);
        const bh = sp.amp * 85;
        ctx.globalAlpha = 0.7;
        ctx.fillRect(x - 2.5, pad.t + ph - bh, 5, bh);
        ctx.globalAlpha = 1;
      }
    });

    // Observed raw signal
    ctx.strokeStyle = this.firewalled ? tk.subtle : tk.danger;
    ctx.lineWidth = this.firewalled ? 1.5 : 2.3;
    ctx.beginPath();
    for (let i = 0; i <= maxStep; i++) {
      const u = i / steps;
      if (i === 0) ctx.moveTo(toX(u), toY(rawFn(u)));
      else ctx.lineTo(toX(u), toY(rawFn(u)));
    }
    ctx.stroke();

    // Mechanistically deconfounded endogenous curve
    if (this.firewalled) {
      ctx.strokeStyle = tk.accent;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= maxStep; i++) {
        const u = i / steps;
        if (i === 0) ctx.moveTo(toX(u), toY(endoFn(u)));
        else ctx.lineTo(toX(u), toY(endoFn(u)));
      }
      ctx.stroke();
    }

    ctx.fillStyle = tk.subtle;
    ctx.font = "400 10.5px 'JetBrains Mono', monospace";
    ctx.fillText("Sleep onset", pad.l, pad.t + ph + 20);
    ctx.fillText("Aperiodic activity heating bursts", toX(0.35), pad.t + ph + 20);
    ctx.fillText("Wake", toX(0.91), pad.t + ph + 20);
  }
}

/* =========================================================================
   Rendering Publications, Metrics Strip & Software
   ========================================================================= */
function renderMetricsStrip() {
  const total = PUBLICATIONS.length;
  const lead = PUBLICATIONS.filter((p) => p.isLead).length;
  const codeRepos = SOFTWARE.filter((s) => s.kind.startsWith("Code")).length;
  const datasets = SOFTWARE.filter((s) => s.kind.includes("Dataset")).length;

  document.getElementById("metrics-strip").innerHTML = `
    <span class="metric-item"><strong>${total}</strong> Public Works</span>
    <span class="metric-item"><strong>${lead}</strong> First / Co-First</span>
    <span class="metric-item"><strong>${codeRepos}</strong> Open Codebases</span>
    <span class="metric-item"><strong>${datasets}</strong> Archived Benchmark Dataset</span>
  `;
}

function renderPublications(filter = "all") {
  const container = document.getElementById("pub-list");
  const filtered = PUBLICATIONS.filter((p) => {
    if (filter === "lead") return p.isLead;
    if (filter === "ehr") return p.pillar === "ehr" || p.pillar === "imaging";
    if (filter === "wearables") return p.pillar === "wearables";
    if (filter === "code") return p.hasCode;
    return true;
  });

  container.innerHTML = filtered
    .map((p) => {
      const badgeHtml = p.roleBadge
        ? `<span class="role-badge ${p.isCoLead ? "colead" : ""}">${p.roleBadge}</span>`
        : "";
      const linksHtml = p.links
        .map(
          (l) =>
            `<a class="pub-link" href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`
        )
        .join("");

      return `
        <article class="pub-card">
          <div class="pub-meta-top">
            <span class="pub-year">${p.year}</span>
            <span class="pub-venue">${p.venue}</span>
            ${badgeHtml}
          </div>
          <h3 class="pub-title">${p.title}</h3>
          <p class="pub-authors">${p.authors}</p>
          <div class="pub-actions">
            ${linksHtml}
            <button class="pub-link js-summary-btn" data-id="${p.id}" aria-expanded="false" aria-controls="sum-${p.id}" type="button">Summary</button>
            <button class="pub-link js-bib-btn" data-id="${p.id}" type="button">BibTeX</button>
          </div>
          <div id="sum-${p.id}" class="pub-summary">${p.summary}</div>
        </article>
      `;
    })
    .join("");
}

function renderSoftware() {
  const grid = document.getElementById("software-grid");
  grid.innerHTML = SOFTWARE.map(
    (s) => `
      <article class="sw-card">
        <div>
          <div class="sw-top">
            <a class="sw-name" href="${s.url}" target="_blank" rel="noopener">${s.name} ↗</a>
            <span class="sw-kind">${s.kind}</span>
          </div>
          <p class="sw-desc">${s.desc}</p>
        </div>
        <div class="sw-paper">${s.paper}</div>
      </article>
    `
  ).join("");
}

// Theme management (supports both desktop & mobile toggle buttons + simulator repaint)
let simulatorInstance = null;

function initTheme() {
  const saved = localStorage.getItem("jhb-theme");
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", initial);

  const toggleHandler = () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("jhb-theme", next);
    if (simulatorInstance) {
      simulatorInstance.updateCopy();
      simulatorInstance.draw();
    }
  };

  document.getElementById("theme-toggle").addEventListener("click", toggleHandler);
  document.getElementById("theme-toggle-mobile").addEventListener("click", toggleHandler);
}

// Init page
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  document.getElementById("year").textContent = new Date().getFullYear();
  renderMetricsStrip();
  renderPublications("all");
  renderSoftware();

  // Init Canvas Simulator
  const canvas = document.getElementById("dynamics-canvas");
  if (canvas) {
    simulatorInstance = new DynamicsSimulator(canvas);

    document.querySelectorAll(".sim-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".sim-tab").forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        simulatorInstance.setMode(tab.dataset.mode);
      });
    });

    document.getElementById("sim-btn-naive").addEventListener("click", () => {
      simulatorInstance.setFirewalled(false);
    });
    document.getElementById("sim-btn-firewalled").addEventListener("click", () => {
      simulatorInstance.setFirewalled(true);
    });

    const playBtn = document.getElementById("sim-play-btn");
    if (!simulatorInstance.playing) {
      playBtn.textContent = "▶";
      playBtn.setAttribute("aria-label", "Play animation");
    }
    playBtn.addEventListener("click", () => {
      const isPlaying = simulatorInstance.togglePlay();
      playBtn.textContent = isPlaying ? "❚❚" : "▶";
      playBtn.setAttribute("aria-label", isPlaying ? "Pause animation" : "Play animation");
    });
  }

  // Filter chips with aria-selected
  document.querySelectorAll(".filter-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderPublications(btn.dataset.filter);
    });
  });

  // Delegated Summary (with aria-expanded) & BibTeX handlers
  const dialog = document.getElementById("bibtex-dialog");
  const bibContent = document.getElementById("bibtex-content");
  const copyBtn = document.getElementById("bib-copy");

  document.getElementById("pub-list").addEventListener("click", (e) => {
    const sumBtn = e.target.closest(".js-summary-btn");
    if (sumBtn) {
      const box = document.getElementById(`sum-${sumBtn.dataset.id}`);
      const isOpen = box.classList.toggle("open");
      sumBtn.setAttribute("aria-expanded", String(isOpen));
      return;
    }

    const bibBtn = e.target.closest(".js-bib-btn");
    if (bibBtn) {
      const item = PUBLICATIONS.find((p) => p.id === bibBtn.dataset.id);
      if (item && dialog) {
        bibContent.textContent = item.bibtex;
        copyBtn.textContent = "Copy BibTeX";
        dialog.showModal();
      }
    }
  });

  document.getElementById("bib-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(bibContent.textContent);
      copyBtn.textContent = "Copied ✓";
    } catch {
      copyBtn.textContent = "Select & Copy Manually";
    }
  });
});
