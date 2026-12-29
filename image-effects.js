/* Independent image motion controller for the storefront gallery. */
(() => {
  const tiles = document.querySelectorAll(".reveal-image");
  if (!tiles.length) return;

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          activeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: "0px 0px -35px 0px" });
    tiles.forEach(tile => observer.observe(tile));
  } else {
    tiles.forEach(tile => tile.classList.add("is-visible"));
  }

  tiles.forEach(tile => {
    tile.addEventListener("pointermove", event => {
      if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const bounds = tile.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      tile.style.setProperty("--pointer-x", (x * 5).toFixed(2) + "deg");
      tile.style.setProperty("--pointer-y", (y * -4).toFixed(2) + "deg");
      tile.style.transform = "translateY(-5px) perspective(900px) rotateX(var(--pointer-y)) rotateY(var(--pointer-x))";
    });
    tile.addEventListener("pointerleave", () => {
      tile.style.removeProperty("--pointer-x");
      tile.style.removeProperty("--pointer-y");
      tile.style.removeProperty("transform");
    });
  });
})();
