// ==========================================================================
// UzLitrPro — auto sliders: every 2 seconds the row slides left by one card,
// and the card that left comes back in at the end, so the loop never ends.
// Pauses while hovered or off screen; stays still for reduced motion.
// ==========================================================================

(function () {
  const INTERVAL = 2000;
  const DURATION = 600;
  const still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still) return;

  document.querySelectorAll(".auto-slider").forEach((slider) => {
    const track = slider.querySelector(".slider-track");
    if (!track || track.children.length < 2) return;

    let paused = false;
    let visible = true;
    let busy = false;

    function step() {
      if (paused || !visible || busy || document.hidden) return;
      const first = track.firstElementChild;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const shift = first.getBoundingClientRect().width + gap;
      busy = true;
      track.style.transition = `transform ${DURATION}ms cubic-bezier(0.4, 0, 0.2, 1)`;
      track.style.transform = `translateX(${-shift}px)`;
      setTimeout(() => {
        track.style.transition = "none";
        track.appendChild(first);
        track.style.transform = "translateX(0)";
        busy = false;
      }, DURATION);
    }

    slider.addEventListener("mouseenter", () => { paused = true; });
    slider.addEventListener("mouseleave", () => { paused = false; });
    slider.addEventListener("focusin", () => { paused = true; });
    slider.addEventListener("focusout", () => { paused = false; });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(slider);
    }

    setInterval(step, INTERVAL);
  });
})();
