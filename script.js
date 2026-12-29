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
            <button class="pub-link js-summary-btn" data-id="${p.id}" type="button">Summary</button>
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

// Theme management
(function initTheme() {
  const saved = localStorage.getItem("jhb-theme");
  const prefersDark =
    window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", initial);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("jhb-theme", next);
  });
})();

// Init page
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
  renderPublications("all");
  renderSoftware();

  // Filter chips
  document.querySelectorAll(".filter-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderPublications(btn.dataset.filter);
    });
  });

  // Delegated Summary & BibTeX handlers
  const dialog = document.getElementById("bibtex-dialog");
  const bibContent = document.getElementById("bibtex-content");
  const copyBtn = document.getElementById("bib-copy");

  document.getElementById("pub-list").addEventListener("click", (e) => {
    const sumBtn = e.target.closest(".js-summary-btn");
    if (sumBtn) {
      const box = document.getElementById(`sum-${sumBtn.dataset.id}`);
      box.classList.toggle("open");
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
