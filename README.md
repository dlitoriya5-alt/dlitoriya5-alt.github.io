# Dewansh — Personal Portfolio Website

A clean, static, recruiter-focused personal portfolio website for **Dewansh**, built with **HTML5**, **CSS3**, and **Vanilla JavaScript**. Ready to deploy directly on **GitHub Pages** with zero build steps or external frameworks.

**Target GitHub Pages URL:** `https://dlitoriya5-alt.github.io/`

---

## Folder Structure

```text
portfolio/
├── index.html                          # Main portfolio page (repository root)
├── README.md                           # Documentation & deployment guide
├── css/
│   ├── style.css                       # Core design system & section styles
│   ├── animations.css                  # Scroll reveal, entrance & reduced-motion rules
│   └── responsive.css                  # Laptop, tablet & mobile breakpoints
├── js/
│   ├── projects.js                     # Project data array & card renderer
│   ├── project-filters.js              # Interactive category filtering + keyboard nav
│   ├── neural-network.js               # Subtle hero canvas animation
│   └── main.js                         # Sticky nav, mobile drawer, scroll reveal, email copy
└── assets/
    ├── icons/
    │   └── favicon.svg                 # Custom SVG favicon
    └── images/
        ├── project-offertrust.svg
        ├── project-kisansetu.svg
        ├── project-mental-health.svg
        ├── project-multi-agent.svg
        ├── project-emotion-nlp.svg
        └── project-heart-disease.svg
```

*(No empty `assets/resume/` placeholder file is included because no resume PDF was present. See "Adding Your Resume" below when ready.)*

---

## 1. Running the Website Locally

No installation or build command is required.

### Option A — Open directly in your browser
Double-click `index.html`, or drag it into Chrome / Edge / Firefox.

### Option B — Run a lightweight local server (recommended)
From the project root folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

---

## 2. Uploading the Files to GitHub

To host your portfolio at **`https://dlitoriya5-alt.github.io/`**, create a public GitHub repository named exactly:

```text
dlitoriya5-alt.github.io
```

Then upload all files directly to the **repository root** (so `index.html`, `css/`, `js/`, and `assets/` sit at the top level):

```bash
git init
git add .
git commit -m "Initial portfolio website"
git branch -M main
git remote add origin https://github.com/dlitoriya5-alt/dlitoriya5-alt.github.io.git
git push -u origin main
```

---

## 3. Enabling GitHub Pages

1. Open your repository on GitHub (`dlitoriya5-alt.github.io`).
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **Deploy from a branch**.
4. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait 1–2 minutes and visit `https://dlitoriya5-alt.github.io/`.

---

## 4. Updating Project Information

All project cards are managed from one place: **`js/projects.js`**.

Open `js/projects.js` and edit the `PORTFOLIO_PROJECTS` array:

- **`title`**: Project display name.
- **`categories`**: Array matching filter button `data-filter` values in `index.html`:
  `"AI/ML"`, `"Data Science"`, `"NLP"`, `"AI Agents"`, `"Web Development"`.
- **`purpose`**: Short one-line problem/goal statement.
- **`description`**: Technical summary of what the project does.
- **`note`**: Optional factual disclaimer (leave `""` to omit).
- **`image`** & **`imageAlt`**: Path inside `assets/images/` and descriptive alt text.
- **`technologies`**: Array of verified technologies/tools used.
- **`liveUrl`** / **`githubUrl`**: Leave `""` if unavailable — cards with neither display *"Project details available on request"*.

---

## 5. Updating Personal Information

- **Hero, About Me, Skills, Experience, Education, Business Exposure, Professional Skills, and Contact:** Edit the corresponding semantic `<section>` directly in **`index.html`**.
- **Colors, typography & spacing:** Edit CSS custom properties (`:root`) at the top of **`css/style.css`**.
- **Email copy button:** Automatically reads the email inside `#emailText` in `index.html`.
- **Adding Your Resume Later:** Place your actual PDF at `assets/resume/Dewansh-Resume.pdf`, then add a download link in the hero and/or contact section:
  ```html
  <a href="assets/resume/Dewansh-Resume.pdf" class="btn btn-outline-light" download>Download Resume</a>
  ```

---

## Accessibility & Performance

- Semantic HTML5 landmarks and heading hierarchy
- Skip-to-content link and visible keyboard focus indicators
- Keyboard-accessible mobile navigation and project filter tabs
- Lightweight custom SVG graphics (no large raster images)
- Full `prefers-reduced-motion` support for CSS animations and hero canvas
