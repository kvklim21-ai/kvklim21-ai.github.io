document.documentElement.classList.add("js");

const header = document.querySelector("[data-header]");
const heroMedia = document.querySelector("[data-parallax]");
const cursor = document.querySelector("[data-cursor]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(pointer: fine)");

function updateHeader() {
  header?.classList.toggle("is-scrolled", window.scrollY > 36);
}

function updateParallax() {
  if (!heroMedia || reducedMotion.matches || !finePointer.matches) return;
  const offset = Math.min(window.scrollY * 0.035, 16);
  heroMedia.style.translate = `0 ${offset}px`;
}

updateHeader();
window.addEventListener("scroll", () => {
  updateHeader();
  updateParallax();
}, { passive: true });

const revealElements = document.querySelectorAll("[data-reveal]");

if (reducedMotion.matches || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.16 });

  revealElements.forEach((element) => revealObserver.observe(element));
}

if (cursor && finePointer.matches && !reducedMotion.matches) {
  window.addEventListener("pointermove", (event) => {
    cursor.style.transform = `translate3d(${event.clientX - cursor.offsetWidth / 2}px, ${event.clientY - cursor.offsetHeight / 2}px, 0)`;
  }, { passive: true });

  document.querySelectorAll("a").forEach((link) => {
    link.addEventListener("pointerenter", () => cursor.classList.add("is-hovering"));
    link.addEventListener("pointerleave", () => cursor.classList.remove("is-hovering"));
  });
}
