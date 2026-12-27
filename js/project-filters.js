/**
 * Interactive Category Filtering for Featured Projects
 */

(function () {
  function initProjectFilters() {
    const filterContainer = document.getElementById("projectFilters");
    if (!filterContainer || typeof window.renderProjects !== "function") return;

    const buttons = Array.from(filterContainer.querySelectorAll(".filter-btn"));

    // Initial render
    window.renderProjects("all", false);

    function setActiveFilter(selectedBtn) {
      const category = selectedBtn.dataset.filter || "all";

      buttons.forEach((btn) => {
        const isActive = btn === selectedBtn;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });

      window.renderProjects(category, true);
    }

    filterContainer.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter-btn");
      if (!btn || btn.classList.contains("is-active")) return;
      setActiveFilter(btn);
    });

    // Keyboard navigation between filter tabs
    filterContainer.addEventListener("keydown", (event) => {
      const currentIndex = buttons.indexOf(document.activeElement);
      if (currentIndex === -1) return;

      let nextIndex = null;
      if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % buttons.length;
      if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = buttons.length - 1;

      if (nextIndex !== null) {
        event.preventDefault();
        buttons[nextIndex].focus();
        setActiveFilter(buttons[nextIndex]);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initProjectFilters);
  } else {
    initProjectFilters();
  }
})();
