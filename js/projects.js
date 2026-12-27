/**
 * Portfolio Project Data & Card Renderer
 * Every description, technology tag, and link reflects verified project information.
 */

const PORTFOLIO_PROJECTS = [
  {
    id: "offertrust",
    title: "OfferTrust",
    categories: ["AI/ML", "Web Development"],
    purpose: "Privacy-first recruitment offer verification portal for candidates, recruiters, and admins.",
    description:
      "Combines SHA-256 document fingerprinting, role-based offer lifecycle tracking, field-level HR consent controls, public QR verification passports, and optional Gemini-assisted plain-language offer explanations.",
    note: "AI and scam-risk scores are strictly advisory and require verification or admin review rather than automatically labeling an offer fake.",
    image: "assets/images/project-offertrust.svg",
    imageAlt: "OfferTrust architecture illustration showing SHA-256 document verification shield and QR passport",
    technologies: ["Python", "Streamlit", "SQLAlchemy", "SQLite", "PyMuPDF", "Plotly", "Pandas", "Docker"],
    liveUrl: "https://offertrust-beai.onrender.com",
    githubUrl: "https://github.com/dlitoriya5-alt/trustoffer"
  },
  {
    id: "kisansetu",
    title: "KisanSetu",
    categories: ["Web Development"],
    purpose: "Farmer-focused full-stack digital platform connecting agricultural stakeholders.",
    description:
      "Full-stack web application built around role-based accounts (Farmer, Buyer, Admin), farmer profiles, crop tracking, produce listings, order workflows, mandi price records, and in-app chat session models.",
    note: "",
    image: "assets/images/project-kisansetu.svg",
    imageAlt: "KisanSetu full-stack diagram linking React UI, JWT API layer, and PostgreSQL database",
    technologies: ["React", "Node.js", "Express.js", "PostgreSQL", "Prisma", "JWT Authentication"],
    liveUrl: "https://kisansetu-frontend-8nbr.onrender.com",
    githubUrl: "https://github.com/dlitoriya5-alt/kisansetu"
  },
  {
    id: "mental-health-predictor",
    title: "Mental Health Predictor",
    categories: ["AI/ML", "Data Science"],
    purpose: "Machine-learning web app estimating a student mental health score from daily habit inputs.",
    description:
      "Uses a serialized Scikit-learn model served via Flask to process structured user inputs such as sleep duration, study hours, physical activity, stress level, and social media usage habits.",
    note: "Educational and technical ML project only — not a clinically validated diagnostic tool or medical advice.",
    image: "assets/images/project-mental-health.svg",
    imageAlt: "Mental Health Predictor illustration displaying a predictive curve with data nodes",
    technologies: ["Python", "Flask", "Scikit-learn", "Pandas", "NumPy", "Joblib", "Gunicorn", "Jupyter Notebook"],
    liveUrl: "https://mental-health-predictor-j62m.onrender.com",
    githubUrl: "https://github.com/dlitoriya5-alt/mental-health-predictor"
  },
  {
    id: "multi-agent-research-system",
    title: "Multi-Agent Research System",
    categories: ["AI Agents", "AI/ML", "NLP"],
    purpose: "Automated research workflow splitting web discovery, synthesis, and review across specialized roles.",
    description:
      "Orchestrates a Search Agent (Tavily web search), Reader Agent (URL scraping with BeautifulSoup4), Writer chain (structured report with introduction, findings, conclusion, and sources), and Critic chain (scored review with strengths and improvement areas).",
    note: "",
    image: "assets/images/project-multi-agent.svg",
    imageAlt: "Multi-Agent Research System pipeline showing Search, Reader, Writer, and Critic stages",
    technologies: ["Python", "Streamlit", "LangChain", "Mistral AI", "Tavily Search API", "BeautifulSoup4"],
    liveUrl: "",
    githubUrl: "https://github.com/dlitoriya5-alt/multi-agent-reasearch-system-"
  },
  {
    id: "emotion-detector-nlp",
    title: "Emotion Detector Using NLP",
    categories: ["NLP", "AI/ML", "Data Science"],
    purpose: "Natural language processing project focused on classifying emotions from text.",
    description:
      "Applies text preprocessing and NLP-based modeling workflows to identify emotional categories across input text samples.",
    note: "Reported project accuracy: approximately 88%. This is a reported project result and not independently verified performance.",
    image: "assets/images/project-emotion-nlp.svg",
    imageAlt: "Emotion Detector NLP diagram depicting tokenization, classification, and emotion class outputs",
    technologies: ["Python", "NLP", "Text Classification"],
    liveUrl: "",
    githubUrl: ""
  },
  {
    id: "heart-disease-detection",
    title: "Heart Disease Detection",
    categories: ["AI/ML", "Data Science"],
    purpose: "Machine-learning classification project exploring heart disease prediction from structured inputs.",
    description:
      "Focuses on data preprocessing and predictive modeling over structured health-related input features to explore binary classification workflows.",
    note: "Educational machine-learning project; no clinical validation or performance metrics are claimed.",
    image: "assets/images/project-heart-disease.svg",
    imageAlt: "Heart Disease Detection illustration featuring a clean geometric waveform on a navy grid",
    technologies: ["Python", "Machine Learning", "Data Analysis"],
    liveUrl: "",
    githubUrl: ""
  }
];

const ICONS = {
  externalLink: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
  github: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"></path></svg>`,
  info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M12 16v-4"></path><path d="M12 8h.01"></path></svg>`,
  lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`
};

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function buildProjectCard(project, animate = false) {
  const article = document.createElement("article");
  article.className = animate ? "project-card is-entering" : "project-card";
  article.dataset.categories = project.categories.join(",");

  const categoryBadges = project.categories
    .map((cat) => `<span class="project-category-badge">${escapeHtml(cat)}</span>`)
    .join("");

  const techTags = project.technologies
    .map((tech) => `<li class="project-tech">${escapeHtml(tech)}</li>`)
    .join("");

  const noteBlock = project.note
    ? `<p class="project-note">${ICONS.info}<span>${escapeHtml(project.note)}</span></p>`
    : "";

  const actions = [];
  if (project.liveUrl) {
    actions.push(
      `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" aria-label="Open ${escapeHtml(project.title)} live demo (opens in new tab)">
        <span>Live Demo</span>${ICONS.externalLink}
      </a>`
    );
  }
  if (project.githubUrl) {
    actions.push(
      `<a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-dark btn-sm" aria-label="View ${escapeHtml(project.title)} source code on GitHub (opens in new tab)">
        ${ICONS.github}<span>GitHub</span>
      </a>`
    );
  }

  const footerContent =
    actions.length > 0
      ? actions.join("")
      : `<span class="request-note">${ICONS.lock}<span>Project details available on request</span></span>`;

  article.innerHTML = `
    <div class="project-media">
      <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" loading="lazy" width="600" height="220">
    </div>
    <div class="project-body">
      <div class="project-meta-row">${categoryBadges}</div>
      <h3 class="project-title">${escapeHtml(project.title)}</h3>
      <p class="project-purpose">${escapeHtml(project.purpose)}</p>
      <p class="project-description">${escapeHtml(project.description)}</p>
      ${noteBlock}
      <ul class="project-tech-list" aria-label="Technologies used in ${escapeHtml(project.title)}">
        ${techTags}
      </ul>
      <div class="project-footer">
        ${footerContent}
      </div>
    </div>
  `;

  return article;
}

function renderProjects(filter = "all", animate = false) {
  const grid = document.getElementById("projectsGrid");
  const countEl = document.getElementById("projectsCount");
  if (!grid) return;

  const filtered =
    filter === "all"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((project) => project.categories.includes(filter));

  grid.innerHTML = "";

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "projects-empty";
    empty.textContent = "No projects found in this category.";
    grid.appendChild(empty);
  } else {
    const fragment = document.createDocumentFragment();
    filtered.forEach((project, idx) => {
      const card = buildProjectCard(project, animate);
      if (animate) {
        card.style.animationDelay = `${idx * 55}ms`;
      } else {
        card.classList.add("reveal");
        card.style.transitionDelay = `${Math.min(idx * 65, 260)}ms`;
      }
      fragment.appendChild(card);
    });
    grid.appendChild(fragment);

    // Register newly rendered project cards with scroll reveal & 3D tilt
    if (!animate && typeof window.observeRevealElements === "function") {
      window.observeRevealElements(grid.querySelectorAll(".reveal"));
    }
    if (typeof window.initTiltOnElements === "function") {
      window.initTiltOnElements(grid.querySelectorAll(".project-card"), 3.8);
    }
  }

  if (countEl) {
    const total = PORTFOLIO_PROJECTS.length;
    countEl.textContent =
      filter === "all"
        ? `Showing ${total} of ${total} projects`
        : `Showing ${filtered.length} of ${total} projects in ${filter}`;
  }
}

window.PORTFOLIO_PROJECTS = PORTFOLIO_PROJECTS;
window.renderProjects = renderProjects;
