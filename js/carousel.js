// The looping project carousel. A copy of the last slide sits before the first, and a copy of
// the first sits after the last. Moving past either end slides onto the copy, then snaps without
// animation to the matching real slide, so motion keeps going in the same direction.
//
// Track positions: 0 = copy of the last, 1..count = real slides, count + 1 = copy of the first.
(() => {
  const AUTOPLAY_MS = 6000;
  const wrap = document.querySelector(".carousel-wrap");
  const carousel = wrap.querySelector(".project-carousel");
  const track = wrap.querySelector(".carousel-track");
  const slides = [...track.children];
  const count = slides.length;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let position = 1;
  let paused = false;
  let timer;

  function copy(slide) {
    const clone = slide.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.inert = true;
    return clone;
  }

  track.prepend(copy(slides[count - 1]));
  track.append(copy(slides[0]));

  const dots = slides.map((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Go to slide ${i + 1} of ${count}`);
    dot.addEventListener("click", () => {
      show(i + 1, true);
      restart();
    });
    wrap.querySelector(".carousel-dots").append(dot);
    return dot;
  });

  function show(next, animate) {
    position = next;
    track.style.transition = animate ? "" : "none";
    track.style.transform = `translateX(-${position * 100}%)`;
    const active = (position - 1 + count) % count;
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === active));
  }

  /** Moves from a copy to the real slide it stands for, which looks the same. */
  function snap() {
    if (position === count + 1) show(1, false);
    else if (position === 0) show(count, false);
  }

  function step(direction) {
    show(Math.min(count + 1, Math.max(0, position + direction)), true);
    // Without motion there is no transition to wait for.
    if (reducedMotion.matches) snap();
  }

  function manual(direction) {
    step(direction);
    restart();
  }

  /** Starts the autoplay interval afresh, unless the carousel should stay still. */
  function restart() {
    clearInterval(timer);
    if (!paused && !reducedMotion.matches) timer = setInterval(() => step(1), AUTOPLAY_MS);
  }

  function setPaused(value) {
    paused = value;
    restart();
  }

  track.addEventListener("transitionend", (event) => {
    if (event.target === track && event.propertyName === "transform") snap();
  });

  wrap.addEventListener("mouseenter", () => setPaused(true));
  wrap.addEventListener("mouseleave", () => setPaused(false));
  wrap.addEventListener("focusin", () => setPaused(true));
  wrap.addEventListener("focusout", () => setPaused(false));

  wrap.querySelector(".carousel-nav.prev").addEventListener("click", () => manual(-1));
  wrap.querySelector(".carousel-nav.next").addEventListener("click", () => manual(1));
  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") manual(-1);
    if (event.key === "ArrowRight") manual(1);
  });

  let touchStart = null;
  track.addEventListener("touchstart", (event) => {
    touchStart = event.touches[0].clientX;
  });
  track.addEventListener("touchend", (event) => {
    if (touchStart === null) return;
    const distance = event.changedTouches[0].clientX - touchStart;
    if (Math.abs(distance) > 40) manual(distance < 0 ? 1 : -1);
    touchStart = null;
  });

  // The carousel is as tall as its tallest slide, so nothing below it moves between slides.
  const observer = new ResizeObserver(() => {
    carousel.style.height = `${Math.max(...slides.map((slide) => slide.offsetHeight))}px`;
  });
  slides.forEach((slide) => observer.observe(slide));

  show(1, false);
  restart();
})();
