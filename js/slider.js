// ==========================================================================
// UzLitrPro — auto sliders: every 2 seconds the row slides left by one card,
// and the card that left comes back in at the end, so the loop never ends.
// Pauses only while off screen or while the tab is hidden.
// ==========================================================================

(function () {
  const INTERVAL = 2000;
  const DURATION = 600;
  document.querySelectorAll(".auto-slider").forEach((slider) => {
    const track = slider.querySelector(".slider-track");
    if (!track || track.children.length < 2) return;

    let visible = true;
    let busy = false;

    function step() {
      if (!visible || busy || document.hidden) return;
      const first = track.firstElementChild;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const shift = first.getBoundingClientRect().width + gap;
      busy = true;
      // "important" so the site-wide reduced-motion rule doesn't cancel the slide
      track.style.setProperty("transition", `transform ${DURATION}ms cubic-bezier(0.4, 0, 0.2, 1)`, "important");
      track.style.transform = `translateX(${-shift}px)`;
      setTimeout(() => {
        track.style.setProperty("transition", "none", "important");
        track.appendChild(first);
        track.style.transform = "translateX(0)";
        busy = false;
      }, DURATION);
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => { visible = entries[0].isIntersecting; }).observe(slider);
    }

    setInterval(step, INTERVAL);
  });
})();
