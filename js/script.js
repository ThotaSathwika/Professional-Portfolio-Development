(() => {
    "use strict";

    // 1. Splash Screen
    const splash = document.getElementById("splash-screen");
    window.addEventListener("load", () => {
        setTimeout(() => {
            if (splash) splash.classList.add("hidden");
        }, 850);
    });

    // 2. Constellation Particle Canvas
    function initConstellationCanvas() {
        const canvas = document.getElementById("bg-canvas");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");

        let width = (canvas.width = window.innerWidth);
        let height = (canvas.height = window.innerHeight);

        const mouse = { x: null, y: null, radius: 140 };
        window.addEventListener("mousemove", (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });
        window.addEventListener("mouseleave", () => {
            mouse.x = null;
            mouse.y = null;
        });

        const palette = ["#22d3ee", "#a855f7", "#6366f1", "#3b82f6"];
        const count = Math.min(85, Math.max(40, Math.floor((width * height) / 18000)));
        const particles = Array.from({ length: count }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.42,
            vy: (Math.random() - 0.5) * 0.42,
            r: Math.random() * 1.7 + 0.8,
            color: palette[Math.floor(Math.random() * palette.length)]
        }));

        window.addEventListener("resize", () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        function draw() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                if (mouse.x !== null && mouse.y !== null) {
                    const dx = mouse.x - p.x;
                    const dy = mouse.y - p.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist < mouse.radius && dist > 0) {
                        const force = (mouse.radius - dist) / mouse.radius;
                        p.x -= (dx / dist) * force * 0.65;
                        p.y -= (dy / dist) * force * 0.65;
                    }
                }

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = p.color;
                ctx.globalAlpha = 0.72;
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const q = particles[j];
                    const dist = Math.hypot(p.x - q.x, p.y - q.y);
                    if (dist < 130) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(q.x, q.y);
                        ctx.strokeStyle = "#6366f1";
                        ctx.globalAlpha = (1 - dist / 130) * 0.18;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }

            ctx.globalAlpha = 1;
            requestAnimationFrame(draw);
        }

        draw();
    }

    initConstellationCanvas();

    // 3. Desktop Custom Cursor & Hero Chip Parallax
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorGlow = document.querySelector(".cursor-glow");
    const heroChips = document.querySelectorAll(".hero-chip");

    if (window.matchMedia("(pointer: fine)").matches && cursorDot && cursorGlow) {
        window.addEventListener("mousemove", (e) => {
            cursorDot.style.opacity = "1";
            cursorGlow.style.opacity = "1";
            cursorDot.style.left = `${e.clientX}px`;
            cursorDot.style.top = `${e.clientY}px`;
            cursorGlow.animate(
                { left: `${e.clientX}px`, top: `${e.clientY}px` },
                { duration: 350, fill: "forwards" }
            );

            const nx = (e.clientX / window.innerWidth - 0.5) * 2;
            const ny = (e.clientY / window.innerHeight - 0.5) * 2;
            heroChips.forEach((chip) => {
                const depth = Number(chip.dataset.depth || 16);
                chip.style.transform = `translate3d(${nx * depth}px, ${ny * depth}px, 0)`;
            });
        });

        document.addEventListener("mouseover", (e) => {
            if (e.target.closest("a, button, .glass-card, .cert-card")) {
                cursorGlow.classList.add("active");
            }
        });

        document.addEventListener("mouseout", (e) => {
            if (e.target.closest("a, button, .glass-card, .cert-card")) {
                cursorGlow.classList.remove("active");
            }
        });
    }

    // 4. Navbar Active Section & Mobile Toggle
    const header = document.getElementById("site-header");
    const hamburger = document.getElementById("hamburger");
    const mobileMenu = document.getElementById("mobile-menu");
    const navLinks = document.querySelectorAll(".nav-link");
    const mobileLinks = document.querySelectorAll(".mobile-nav-link");
    const sections = document.querySelectorAll("main section[id]");

    function setActiveLink(sectionId) {
        navLinks.forEach((link) => {
            link.classList.toggle("active", link.dataset.section === sectionId);
        });
        mobileLinks.forEach((link) => {
            link.classList.toggle("active", link.dataset.section === sectionId);
        });
    }

    window.addEventListener("scroll", () => {
        if (header) {
            header.classList.toggle("scrolled", window.scrollY > 36);
        }

        let currentId = "home";
        const offset = window.scrollY + 180;
        sections.forEach((sec) => {
            if (offset >= sec.offsetTop) {
                currentId = sec.id;
            }
        });
        setActiveLink(currentId);
    });

    if (hamburger && mobileMenu) {
        hamburger.addEventListener("click", () => {
            const isOpen = mobileMenu.classList.toggle("open");
            hamburger.setAttribute("aria-expanded", String(isOpen));
            hamburger.innerHTML = isOpen
                ? '<i class="fas fa-times"></i>'
                : '<i class="fas fa-bars"></i>';
        });

        mobileLinks.forEach((link) => {
            link.addEventListener("click", () => {
                mobileMenu.classList.remove("open");
                hamburger.setAttribute("aria-expanded", "false");
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });
    }

    // 5. Typewriter Roles (AIML, Data Science & Intelligent Systems)
    const typewriterEl = document.getElementById("typewriter");
    const roles = [
        "an AIML & Data Science Enthusiast",
        "an Aspiring Intelligent Systems Engineer",
        "a Machine Learning Explorer",
        "a Data Analytics Learner",
        "an NLP & Generative AI Builder",
        "a Creative Technologist"
    ];

    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function runTypewriter() {
        if (!typewriterEl) return;
        const current = roles[roleIdx];

        if (deleting) {
            charIdx--;
            typewriterEl.textContent = current.slice(0, charIdx);
        } else {
            charIdx++;
            typewriterEl.textContent = current.slice(0, charIdx);
        }

        let delay = deleting ? 38 : 72;

        if (!deleting && charIdx === current.length) {
            deleting = true;
            delay = 1900;
        } else if (deleting && charIdx === 0) {
            deleting = false;
            roleIdx = (roleIdx + 1) % roles.length;
            delay = 360;
        }

        setTimeout(runTypewriter, delay);
    }

    setTimeout(runTypewriter, 900);

    // 6. Projects (Curated Intelligent Systems & GitHub Sync)
    const CURATED_PROJECTS = [
        {
            title: "AI-Assisted VR Training & Learning Environment",
            description: "An AI-powered virtual learning environment designed to elevate digital education through personalized adaptive paths, immersive training modules, and smart learner analytics.",
            tags: ["Python", "AI", "Adaptive Systems", "Analytics"],
            language: "Python",
            featured: true,
            url: "https://github.com/ThotaSathwika"
        },
        {
            title: "AI & Plagiarism — Detection & Ethical Usage",
            description: "An intelligent system exploring AI-generated content detection, semantic plagiarism analysis, ethical AI usage, and responsible academic integrity workflows.",
            tags: ["BERT", "Transformers", "NLP", "Ethics"],
            language: "Python",
            featured: true,
            url: "https://github.com/ThotaSathwika"
        },
        {
            title: "Space Facts",
            description: "An interactive astronomy exploration project highlighting planets, galaxies, black holes, and cosmic phenomena through engaging educational interactions.",
            tags: ["Interactive Data", "Astronomy", "Visualization"],
            language: "HTML",
            featured: false,
            url: "https://github.com/ThotaSathwika"
        },
        {
            title: "Data Science & Predictive Modeling Labs",
            description: "Applied analytics notebooks covering customer segmentation, uplift modeling, churn prediction, and business KPI storytelling.",
            tags: ["Python", "Pandas", "Scikit-Learn", "EDA"],
            language: "Python",
            featured: false,
            url: "https://github.com/ThotaSathwika"
        },
        {
            title: "NLP & Prompt Engineering Experiments",
            description: "Structured prompt pipelines, text classification experiments, and LLM evaluation workflows built while exploring GPT and transformer architectures.",
            tags: ["NLP", "Generative AI", "Prompting"],
            language: "Python",
            featured: false,
            url: "https://github.com/ThotaSathwika"
        },
        {
            title: "Intelligent Portfolio & Analytics Showcase",
            description: "A dark glassmorphic portfolio showcasing verified AIML credentials, data analytics simulations, and intelligent systems experiments.",
            tags: ["JavaScript", "GSAP", "Canvas", "Glassmorphism"],
            language: "JavaScript",
            featured: false,
            url: "https://github.com/ThotaSathwika"
        }
    ];

    function renderProjects(items) {
        const grid = document.getElementById("projects-grid");
        if (!grid) return;

        grid.innerHTML = items
            .map(
                (proj) => `
                <a href="${proj.url}" target="_blank" rel="noopener noreferrer" class="project-card glass-card">
                    <div>
                        <div class="project-card-top">
                            <div class="project-gh-badge">
                                <i class="fab fa-github"></i>
                            </div>
                            ${proj.featured ? '<span class="featured-badge">☆ Featured</span>' : ""}
                        </div>
                        <h3 class="project-title">${proj.title}</h3>
                        <p class="project-desc">${proj.description}</p>
                        <div class="project-tags">
                            ${proj.tags.map((tag) => `<span class="project-tag">${tag}</span>`).join("")}
                        </div>
                    </div>
                    <div class="project-card-footer">
                        <span class="project-lang">
                            <span class="lang-dot"></span>
                            ${proj.language || "Python"}
                        </span>
                        <span class="project-view">View ↗</span>
                    </div>
                </a>
            `
            )
            .join("");
    }

    async function syncGitHubProjects() {
        renderProjects(CURATED_PROJECTS);

        try {
            const resp = await fetch("https://api.github.com/users/ThotaSathwika/repos?sort=updated&per_page=10");
            if (!resp.ok) return;
            const repos = await resp.json();
            if (!Array.isArray(repos) || repos.length === 0) return;

            const nonForks = repos.filter((r) => !r.fork);
            if (nonForks.length === 0) return;

            const merged = [...CURATED_PROJECTS.slice(0, 3)];
            const usedNames = new Set(merged.map((p) => p.title.toLowerCase()));

            for (const repo of nonForks) {
                if (merged.length >= 6) break;
                const cleanName = repo.name.replace(/[-_]+/g, " ");
                if (usedNames.has(cleanName.toLowerCase())) continue;

                const lower = repo.name.toLowerCase();
                if (lower.includes("space")) {
                    merged[2].url = repo.html_url;
                    continue;
                }
                if (lower.includes("plagiarism")) {
                    merged[1].url = repo.html_url;
                    continue;
                }
                if (lower.includes("virtual") || lower.includes("vr") || lower.includes("training")) {
                    merged[0].url = repo.html_url;
                    continue;
                }

                merged.push({
                    title: cleanName,
                    description: repo.description || "Experimental repository exploring intelligent workflows, data analysis, and modern computing concepts.",
                    tags: [repo.language || "Code", ...(repo.topics?.slice(0, 2) || ["GitHub"])],
                    language: repo.language || "Python",
                    featured: false,
                    url: repo.html_url
                });
                usedNames.add(cleanName.toLowerCase());
            }

            while (merged.length < 6) {
                merged.push(CURATED_PROJECTS[merged.length]);
            }

            renderProjects(merged.slice(0, 6));
        } catch (err) {
            // Keep curated projects silently on network/rate-limit error
        }
    }

    syncGitHubProjects();

    // 7. Verified 22 Certifications Gallery & Modal (Clean GitHub-safe Asset Slugs)
    const CERTIFICATIONS = [
        {
            issuer: "TATA · FORAGE",
            title: "Data Visualisation: Empowering Business with Effective Insights",
            slug: "01-tata-data-visualisation"
        },
        {
            issuer: "QUANTIUM · FORAGE",
            title: "Data Analytics Job Simulation",
            slug: "02-quantium-data-analytics"
        },
        {
            issuer: "BRITISH AIRWAYS · FORAGE",
            title: "Data Science Job Simulation",
            slug: "03-british-airways-data-science"
        },
        {
            issuer: "GOOGLE · COURSERA",
            title: "Discover the Art of Prompting",
            slug: "04-google-discover-art-of-prompting"
        },
        {
            issuer: "GOOGLE · COURSERA",
            title: "Use AI Responsibly",
            slug: "05-google-use-ai-responsibly"
        },
        {
            issuer: "GOOGLE · COURSERA",
            title: "Maximize Productivity With AI Tools",
            slug: "06-google-maximize-productivity-ai"
        },
        {
            issuer: "GOOGLE · COURSERA",
            title: "Stay Ahead of the AI Curve",
            slug: "07-google-stay-ahead-ai-curve"
        },
        {
            issuer: "INFOSYS SPRINGBOARD",
            title: "Artificial Intelligence for All",
            slug: "08-infosys-ai-for-all"
        },
        {
            issuer: "INFOSYS SPRINGBOARD",
            title: "Generative AI for All",
            slug: "09-infosys-generative-ai-for-all"
        },
        {
            issuer: "INFOSYS SPRINGBOARD",
            title: "Artificial Intelligence Primer Certification",
            slug: "10-infosys-ai-primer"
        },
        {
            issuer: "INFOSYS SPRINGBOARD",
            title: "Computer Vision 101",
            slug: "11-infosys-computer-vision-101"
        },
        {
            issuer: "INFOSYS SPRINGBOARD",
            title: "Introduction to Deep Learning",
            slug: "12-infosys-intro-deep-learning"
        },
        {
            issuer: "INFOSYS SPRINGBOARD",
            title: "Introduction to Natural Language Processing",
            slug: "13-infosys-intro-nlp"
        },
        {
            issuer: "INFOSYS SPRINGBOARD",
            title: "Introduction to Artificial Intelligence",
            slug: "14-infosys-intro-ai"
        },
        {
            issuer: "INFOSYS SPRINGBOARD",
            title: "Introduction to Data Science",
            slug: "15-infosys-intro-data-science"
        },
        {
            issuer: "INFOSYS SPRINGBOARD",
            title: "Introduction to Robotic Process Automation",
            slug: "16-infosys-intro-rpa"
        },
        {
            issuer: "INFOSYS SPRINGBOARD",
            title: "Introduction to OpenAI GPT Models",
            slug: "17-infosys-intro-openai-gpt"
        },
        {
            issuer: "INFOSYS SPRINGBOARD",
            title: "OpenAI GPT-3 for Developers",
            slug: "18-infosys-gpt3-for-developers"
        },
        {
            issuer: "INFOSYS SPRINGBOARD",
            title: "Natural Language Processing for Developers",
            slug: "19-infosys-nlp-for-developers"
        },
        {
            issuer: "INFOSYS SPRINGBOARD",
            title: "AI-first Software Engineering",
            slug: "20-infosys-ai-first-software-engineering"
        },
        {
            issuer: "INFOSYS SPRINGBOARD",
            title: "Prompt Engineering",
            slug: "21-infosys-prompt-engineering"
        },
        {
            issuer: "INFOSYS SPRINGBOARD",
            title: "Programming Fundamentals using Python - Part 1",
            slug: "22-infosys-python-fundamentals-part1"
        }
    ];

    const certsGrid = document.getElementById("certs-grid");
    const certModal = document.getElementById("cert-modal");
    const modalBackdrop = document.getElementById("modal-backdrop");
    const modalCloseBtn = document.getElementById("close-modal");
    const modalIssuer = document.getElementById("modal-cert-issuer");
    const modalTitle = document.getElementById("modal-cert-title");
    const modalImg = document.getElementById("modal-cert-img");
    const modalOpenPdf = document.getElementById("modal-open-pdf");

    function openCertModal(cert) {
        if (!certModal) return;
        const thumbUrl = `./assets/certificates/${cert.slug}.png`;
        const pdfUrl = `./assets/pdfs/${cert.slug}.pdf`;

        modalIssuer.textContent = cert.issuer;
        modalTitle.textContent = cert.title;
        modalImg.src = thumbUrl;
        modalImg.alt = `${cert.title} certificate preview`;
        modalOpenPdf.href = pdfUrl;

        certModal.hidden = false;
        document.body.classList.add("modal-open");
    }

    function closeCertModal() {
        if (!certModal || certModal.hidden) return;
        certModal.hidden = true;
        document.body.classList.remove("modal-open");
        modalImg.src = "";
    }

    if (certsGrid) {
        CERTIFICATIONS.forEach((cert) => {
            const thumbUrl = `./assets/certificates/${cert.slug}.png`;
            const card = document.createElement("button");
            card.type = "button";
            card.className = "cert-card";
            card.innerHTML = `
                <div class="cert-thumb-wrap">
                    <img src="${thumbUrl}" alt="${cert.title}" loading="lazy">
                    <div class="cert-vignette"></div>
                    <div class="cert-holo-sheen"></div>
                </div>
                <div class="cert-card-footer">
                    <div class="cert-issuer-row">
                        <span class="cert-issuer">${cert.issuer}</span>
                        <i class="fas fa-award cert-ribbon" aria-hidden="true"></i>
                    </div>
                    <h3 class="cert-title">${cert.title}</h3>
                </div>
            `;
            card.addEventListener("click", () => openCertModal(cert));
            certsGrid.appendChild(card);
        });
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeCertModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeCertModal);
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeCertModal();
    });

    // 8. GSAP Scroll Animations & Skill Progress Bars
    function initAnimations() {
        if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") {
            document.querySelectorAll(".skill-fill").forEach((bar) => {
                bar.style.width = `${bar.dataset.width}%`;
            });
            return;
        }

        gsap.registerPlugin(ScrollTrigger);

        gsap.from(".status-pill, .hero-title, .hero-subtitle, .typewriter-line, .hero-cta", {
            y: 26,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            delay: 0.65
        });

        gsap.utils.toArray(".section-header").forEach((headerEl) => {
            gsap.from(headerEl, {
                scrollTrigger: { trigger: headerEl, start: "top 86%", once: true },
                y: 28,
                opacity: 0,
                duration: 0.65,
                ease: "power2.out"
            });
        });

        gsap.from(".about-bio-card, .capability-card", {
            scrollTrigger: { trigger: ".about-grid", start: "top 84%", once: true },
            y: 30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out"
        });

        gsap.from(".timeline-item", {
            scrollTrigger: { trigger: ".timeline", start: "top 84%", once: true },
            y: 28,
            opacity: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: "power2.out"
        });

        gsap.from(".skill-group-card", {
            scrollTrigger: { trigger: ".skills-grid-2x2", start: "top 84%", once: true },
            y: 30,
            opacity: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: "power2.out",
            onStart: () => {
                document.querySelectorAll(".skill-fill").forEach((bar) => {
                    bar.style.width = `${bar.dataset.width}%`;
                });
            }
        });

        gsap.from(".project-card", {
            scrollTrigger: { trigger: "#projects-grid", start: "top 85%", once: true },
            y: 30,
            opacity: 0,
            duration: 0.55,
            stagger: 0.09,
            ease: "power2.out"
        });

        gsap.from(".cert-card", {
            scrollTrigger: { trigger: "#certs-grid", start: "top 86%", once: true },
            y: 24,
            opacity: 0,
            duration: 0.45,
            stagger: 0.04,
            ease: "power2.out"
        });

        gsap.from(".contact-link-card, .collab-card", {
            scrollTrigger: { trigger: "#contact", start: "top 84%", once: true },
            y: 28,
            opacity: 0,
            duration: 0.6,
            stagger: 0.12,
            ease: "power2.out"
        });
    }

    document.addEventListener("DOMContentLoaded", initAnimations);
})();
