<div align="center">

# Thota Sathwika — AI & Intelligent Systems Portfolio

**3rd-Year B.Tech CSE Undergraduate · AIML & Data Science Enthusiast · Aspiring Intelligent Systems Engineer**

[![Live Demo](https://img.shields.io/badge/Live%20Site-GitHub%20Pages-6366f1?style=for-the-badge&logo=githubpages&logoColor=white)](https://thotasathwika.github.io/Professional-Portfolio-Development/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#tech-stack)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#tech-stack)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#tech-stack)
[![License: MIT](https://img.shields.io/badge/License-MIT-22d3ee?style=for-the-badge)](./LICENSE)

</div>

---

## Overview

A modern, dark glassmorphic personal portfolio engineered with zero build dependencies. It highlights AI/ML explorations, data analytics simulations, live-synced GitHub projects, and a 22-credential holographic gallery with interactive PDF previews.

## Features

- **Initializer Splash & Ambient Canvas**: Subtle loading sequence transitioning into a mouse-reactive constellation particle network.
- **Floating Pill Navigation**: Dynamic active-section indicator on desktop and an accessible dropdown drawer on mobile viewports.
- **Hero Orbital System**: Concentric orbital rings, floating parallax chips (`AI · ML · NLP`, `22+ Certifications`, `B.Tech CSE · 3rd Year`), and an animated role typewriter.
- **About & Journey Timeline**: Core focus pillars (`Intelligent Systems`, `AI / ML Explorer`, `Data Science & Analytics`, `Creative Technologist`) paired with a `2023–2026` timeline.
- **Skills Matrix**: 32 technical and analytical competencies across 4 categories with ScrollTrigger-animated progress indicators.
- **Live GitHub Project Sync**: Highlights featured AI projects alongside live repository metadata fetched from the GitHub REST API.
- **Holographic Credentials Gallery**: 22 verified certifications from Tata, Quantium, British Airways (Forage), Google (Coursera), and Infosys Springboard with modal PDF inspection.

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Markup & Metadata** | Semantic HTML5, Open Graph / Twitter Cards, Web Manifest |
| **Styling & Layout** | CSS3 Custom Properties, Flexbox, CSS Grid, Glassmorphism |
| **Interactivity & Motion** | Vanilla ES6+ JavaScript, HTML5 Canvas, GSAP 3 + ScrollTrigger |
| **Typography & Icons** | Google Fonts (`Outfit`, `Inter`), Font Awesome 6 |
| **CI/CD & Hosting** | GitHub Actions (`actions/deploy-pages@v4`), GitHub Pages |

## Repository Structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── workflows/
│   │   └── deploy.yml             # Automated GitHub Pages deployment workflow
│   └── PULL_REQUEST_TEMPLATE.md
├── assets/
│   ├── certificates/              # 22 PNG certificate preview thumbnails
│   └── pdfs/                      # 22 original verified certificate PDFs
├── css/
│   └── style.css                  # Theme tokens, glassmorphism & responsive rules
├── js/
│   └── script.js                  # Canvas particles, GSAP, GitHub sync & modal
├── .editorconfig                  # Consistent formatting across editors
├── .gitignore
├── .nojekyll                      # Ensures static assets bypass Jekyll processing
├── CHANGELOG.md
├── CONTRIBUTING.md
├── favicon.svg                    # Custom TS neon monogram icon
├── index.html                     # Portfolio entry point
├── LICENSE
├── README.md
├── robots.txt
└── site.webmanifest
```

## Getting Started

Run a local static server from the repository root:

```bash
git clone https://github.com/ThotaSathwika/Professional-Portfolio-Development.git
cd Professional-Portfolio-Development
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

## Deployment (GitHub Pages)

This repository includes an official GitHub Actions workflow at [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml):

1. Push your files to the `main` branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment**, set **Source** to **GitHub Actions** (or **Deploy from a branch** → `main` / `/ (root)`).
4. Each push to `main` automatically deploys the updated site.

## License

Released under the [MIT License](./LICENSE) © 2026 Thota Sathwika.

## Connect

- **GitHub**: [github.com/ThotaSathwika](https://github.com/ThotaSathwika)
- **LinkedIn**: [linkedin.com/in/thota-sathwika-9046b2297](https://www.linkedin.com/in/thota-sathwika-9046b2297)
