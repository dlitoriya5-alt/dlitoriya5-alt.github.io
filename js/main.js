/**
 * Main Portfolio UI & Motion Controller
 * Handles sticky header state, scroll progress bar, animated role rotator,
 * mobile drawer menu, active nav highlighting, scroll reveal + timeline,
 * staggered skill pills, back-to-top button, email copy, and footer year.
 */

(function () {
  let revealObserver = null;

  function initMain() {
    initYear();
    initScrollProgressAndBackToTop();
    initHeaderScroll();
    initMobileMenu();
    initHeroParallax();
    initActiveNavHighlight();
    initScrollReveal();
    initTimelineReveal();
    initTiltCards();
    initCopyEmail();
  }

  function initYear() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function initScrollProgressAndBackToTop() {
    const progressBar = document.getElementById("scrollProgressBar");
    const backToTop = document.getElementById("backToTop");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ticking = false;

    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      if (progressBar) {
        progressBar.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      if (backToTop) {
        backToTop.classList.toggle("is-visible", scrollTop > 420);
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    if (backToTop) {
      backToTop.addEventListener("click", () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth"
        });
      });
    }
  }

  function initHeaderScroll() {
    const header = document.getElementById("siteHeader");
    if (!header) return;

    const updateHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 18);
    };

    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");
    if (!toggle || !mobileNav) return;

    const drawerLinks = Array.from(mobileNav.querySelectorAll("a"));

    const setMenuState = (isOpen) => {
      toggle.setAttribute("aria-expanded", String(isOpen));
      mobileNav.classList.toggle("is-open", isOpen);
      mobileNav.setAttribute("aria-hidden", String(!isOpen));
      drawerLinks.forEach((link) => {
        link.setAttribute("tabindex", isOpen ? "0" : "-1");
      });
    };

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      setMenuState(!expanded);
    });

    // Close on link click
    mobileNav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        setMenuState(false);
      }
    });

    // Close on Escape
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenuState(false);
        toggle.focus();
      }
    });

    // Reset drawer on resize above tablet breakpoint
    window.addEventListener("resize", () => {
      if (window.innerWidth > 860 && toggle.getAttribute("aria-expanded") === "true") {
        setMenuState(false);
      }
    });
  }

  // Role rotator disabled so "Focused on Data Science Enthusiast" stays static.

  function initActiveNavHighlight() {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-nav-link"));
    if (sections.length === 0 || navLinks.length === 0) return;

    const navSectionIds = new Set(["home", "skills", "projects", "about", "experience", "contact"]);

    function setActive(id) {
      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        const isActive = href === `#${id}`;
        link.classList.toggle("is-active", isActive);
        if (isActive) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting && navSectionIds.has(entry.target.id))
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

          if (visible.length > 0) {
            setActive(visible[0].target.id);
          }
        },
        {
          rootMargin: "-25% 0px -55% 0px",
          threshold: [0.1, 0.35, 0.6]
        }
      );

      sections.forEach((section) => {
        if (navSectionIds.has(section.id)) {
          observer.observe(section);
        }
      });
    }
  }

  function applyStaggerDelays(container) {
    const children = Array.from(container.children);
    children.forEach((child, idx) => {
      child.style.transitionDelay = `${Math.min(idx * 45, 420)}ms`;
    });
  }

  function observeRevealElements(elements) {
    const list = Array.from(elements || []);
    if (list.length === 0) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !revealObserver) {
      list.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const vh = window.innerHeight || document.documentElement.clientHeight;
    list.forEach((el) => {
      if (el.classList.contains("reveal-stagger")) {
        applyStaggerDelays(el);
      }
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 30 && rect.bottom > 0) {
        el.classList.add("is-visible");
      } else {
        revealObserver.observe(el);
      }
    });
  }

  function initScrollReveal() {
    const revealEls = Array.from(document.querySelectorAll(".reveal, .reveal-stagger"));
    if (revealEls.length === 0) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px 30px 0px" }
    );

    observeRevealElements(revealEls);
  }

  function initTimelineReveal() {
    const timeline = document.getElementById("experienceTimeline");
    if (!timeline) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      timeline.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(timeline);
  }

  function initCopyEmail() {
    const btn = document.getElementById("copyEmailBtn");
    const emailEl = document.getElementById("emailText");
    if (!btn || !emailEl) return;

    let resetTimer = null;

    btn.addEventListener("click", async () => {
      const email = emailEl.textContent.trim();
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch (_err) {
          copied = false;
        }
      }

      if (!copied) {
        const tempInput = document.createElement("textarea");
        tempInput.value = email;
        tempInput.setAttribute("readonly", "");
        tempInput.style.position = "absolute";
        tempInput.style.left = "-9999px";
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
          copied = document.execCommand("copy");
        } catch (_err) {
          copied = false;
        }
        document.body.removeChild(tempInput);
      }

      if (copied) {
        btn.textContent = "Copied";
        btn.classList.add("is-copied");
        window.clearTimeout(resetTimer);
        resetTimer = window.setTimeout(() => {
          btn.textContent = "Copy";
          btn.classList.remove("is-copied");
        }, 2200);
      }
    });
  }

  function initHeroParallax() {
    const hero = document.getElementById("home");
    if (!hero) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReducedMotion || !isFinePointer) return;

    let rafId = null;
    let targetX = 0;
    let targetY = 0;

    const applyParallax = () => {
      hero.style.setProperty("--px", `${targetX.toFixed(2)}px`);
      hero.style.setProperty("--py", `${targetY.toFixed(2)}px`);
      rafId = null;
    };

    hero.addEventListener(
      "mousemove",
      (event) => {
        const rect = hero.getBoundingClientRect();
        const nx = (event.clientX - rect.left) / rect.width - 0.5;
        const ny = (event.clientY - rect.top) / rect.height - 0.5;
        targetX = nx * 18;
        targetY = ny * 14;
        if (rafId === null) {
          rafId = window.requestAnimationFrame(applyParallax);
        }
      },
      { passive: true }
    );

    hero.addEventListener("mouseleave", () => {
      targetX = 0;
      targetY = 0;
      if (rafId === null) {
        rafId = window.requestAnimationFrame(applyParallax);
      }
    });
  }

  function attachTilt(elements, maxTilt = 4.2) {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReducedMotion || !isFinePointer) return;

    Array.from(elements || []).forEach((card) => {
      if (card.dataset.tiltReady === "true") return;
      card.dataset.tiltReady = "true";
      card.classList.add("tilt-card");

      if (!card.querySelector(".tilt-glare")) {
        const glare = document.createElement("span");
        glare.className = "tilt-glare";
        glare.setAttribute("aria-hidden", "true");
        card.appendChild(glare);
      }

      let rafId = null;
      let nextTransform = "";

      const apply = () => {
        card.style.transform = nextTransform;
        rafId = null;
      };

      card.addEventListener(
        "mousemove",
        (event) => {
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          const px = x / rect.width;
          const py = y / rect.height;

          const rx = (0.5 - py) * (maxTilt * 2);
          const ry = (px - 0.5) * (maxTilt * 2);

          card.classList.add("is-tilting");
          card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
          card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
          nextTransform = `perspective(960px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-5px)`;

          if (rafId === null) {
            rafId = window.requestAnimationFrame(apply);
          }
        },
        { passive: true }
      );

      card.addEventListener("mouseleave", () => {
        card.classList.remove("is-tilting");
        nextTransform = "";
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        card.style.transform = "";
      });
    });
  }

  function initTiltCards() {
    attachTilt(document.querySelectorAll(".snapshot-card"), 3.6);
    attachTilt(document.querySelectorAll(".skill-card"), 3.2);
    attachTilt(document.querySelectorAll("#projectsGrid .project-card"), 3.8);
  }

  window.initTiltOnElements = attachTilt;
  window.observeRevealElements = observeRevealElements;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMain);
  } else {
    initMain();
  }
})();
