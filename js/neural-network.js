/**
 * Subtle Neural-Network Canvas Background for Hero Section
 * Lightweight particles + connecting nodes with gentle pointer interaction.
 * Pauses off-screen and strictly respects prefers-reduced-motion.
 */

(function () {
  function initNeuralCanvas() {
    const canvas = document.getElementById("neuralCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const hero = canvas.parentElement;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;

    let width = 0;
    let height = 0;
    let nodes = [];
    let particles = [];
    let animationId = null;
    let isHeroVisible = true;

    const pointer = { x: -9999, y: -9999, active: false };
    const MAX_LINK_DIST = 140;
    const POINTER_LINK_DIST = 165;

    function createNodes() {
      const isMobile = width < 640;
      const densityArea = isMobile ? 34000 : 25000;
      const maxNodes = isMobile ? 20 : 44;
      const count = Math.min(maxNodes, Math.max(14, Math.floor((width * height) / densityArea)));

      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.26,
        vy: (Math.random() - 0.5) * 0.26,
        r: Math.random() * 1.5 + 1.15
      }));

      // Sparse ambient floating particles for depth
      const particleCount = isMobile ? 8 : 16;
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: -(Math.random() * 0.16 + 0.06),
        r: Math.random() * 1.1 + 0.6,
        alpha: Math.random() * 0.28 + 0.12
      }));
    }

    function resize() {
      const rect = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createNodes();
      drawFrame();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      // Ambient drifting particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.fillStyle = `rgba(191, 219, 254, ${p.alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Neural connecting edges
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < MAX_LINK_DIST) {
            const alpha = (1 - dist / MAX_LINK_DIST) * 0.28;
            ctx.strokeStyle = `rgba(96, 165, 250, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Subtle pointer proximity links (desktop fine pointer only)
        if (pointer.active && isFinePointer) {
          const pdx = a.x - pointer.x;
          const pdy = a.y - pointer.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < POINTER_LINK_DIST) {
            const alpha = (1 - pdist / POINTER_LINK_DIST) * 0.34;
            ctx.strokeStyle = `rgba(147, 197, 253, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      // Neural nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let alpha = 0.68;
        let radius = n.r;

        if (pointer.active && isFinePointer) {
          const pdist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (pdist < POINTER_LINK_DIST) {
            alpha = 0.92;
            radius = n.r * 1.25;
          }
        }

        ctx.fillStyle = `rgba(147, 197, 253, ${alpha})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function step() {
      if (!isHeroVisible || prefersReducedMotion) {
        animationId = null;
        return;
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;

        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y += p.vy;
        if (p.y < -4) {
          p.y = height + 4;
          p.x = Math.random() * width;
        }
      }

      drawFrame();
      animationId = window.requestAnimationFrame(step);
    }

    function start() {
      if (prefersReducedMotion || animationId !== null || !isHeroVisible) return;
      animationId = window.requestAnimationFrame(step);
    }

    if (isFinePointer && !prefersReducedMotion) {
      hero.addEventListener(
        "mousemove",
        (event) => {
          const rect = hero.getBoundingClientRect();
          pointer.x = event.clientX - rect.left;
          pointer.y = event.clientY - rect.top;
          pointer.active = true;
        },
        { passive: true }
      );
      hero.addEventListener("mouseleave", () => {
        pointer.active = false;
      });
    }

    if ("IntersectionObserver" in window) {
      const heroObserver = new IntersectionObserver(
        (entries) => {
          isHeroVisible = entries[0].isIntersecting;
          if (isHeroVisible) {
            start();
          } else if (animationId !== null) {
            window.cancelAnimationFrame(animationId);
            animationId = null;
          }
        },
        { threshold: 0.05 }
      );
      heroObserver.observe(hero);
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && animationId !== null) {
        window.cancelAnimationFrame(animationId);
        animationId = null;
      } else if (!document.hidden && isHeroVisible) {
        start();
      }
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 160);
    });

    resize();
    start();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNeuralCanvas);
  } else {
    initNeuralCanvas();
  }
})();
