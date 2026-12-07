const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const supportsReveal = "IntersectionObserver" in window && !reduceMotion;

if (supportsReveal) {
  document.documentElement.classList.add("js-motion");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(".reveal").forEach((element) => {
    revealObserver.observe(element);
  });
}

const progress = document.querySelector("#progress");
const timeline = document.querySelector("#workTimeline");
const timelineFill = document.querySelector("#timelineFill");
const heroArt = document.querySelector(".hero-art");
let scrollUpdatePending = false;

function updateScrollEffects() {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPosition = window.scrollY;

  if (progress) {
    const percentage = scrollableHeight > 0 ? (scrollPosition / scrollableHeight) * 100 : 0;
    progress.style.width = `${Math.max(0, Math.min(100, percentage))}%`;
  }

  if (timeline && timelineFill) {
    const start = timeline.getBoundingClientRect().top + scrollPosition - window.innerHeight * 0.7;
    const end = timeline.getBoundingClientRect().bottom + scrollPosition - window.innerHeight * 0.65;
    const range = end - start;
    const percentage = range > 0 ? ((scrollPosition - start) / range) * 100 : 100;
    timelineFill.style.height = `${Math.max(0, Math.min(100, percentage))}%`;
  }

  if (heroArt && !reduceMotion && window.innerWidth > 650) {
    heroArt.style.translate = `0 ${Math.min(55, scrollPosition * 0.08)}px`;
  }

  scrollUpdatePending = false;
}

window.addEventListener("scroll", () => {
  if (!scrollUpdatePending) {
    window.requestAnimationFrame(updateScrollEffects);
    scrollUpdatePending = true;
  }
}, { passive: true });
window.addEventListener("resize", updateScrollEffects);
updateScrollEffects();

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});
