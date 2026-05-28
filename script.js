const stage = document.querySelector("#stage");
const progress = document.querySelector(".progress span");
const navLinks = document.querySelectorAll('a[href^="#"]');
const loops = document.querySelectorAll(".vertical-loop");
const horizontalQuery = window.matchMedia("(min-width: 901px)");

const cloneLoopItems = () => {
  loops.forEach((loop) => {
    const items = Array.from(loop.children);
    items.forEach((item) => {
      const clone = item.cloneNode(true);
      clone.classList.add("loop-clone");
      clone.setAttribute("aria-hidden", "true");
      loop.appendChild(clone);
    });
  });
};

const updateProgress = () => {
  if (!progress) return;
  const maxScroll = stage.scrollWidth - stage.clientWidth;
  const progressValue = maxScroll > 0 ? stage.scrollLeft / maxScroll : 0;
  progress.style.setProperty("--progress", progressValue.toFixed(4));
};

const goToPanel = (hash) => {
  const target = document.querySelector(hash);
  if (!target) return;

  if (horizontalQuery.matches) {
    stage.scrollTo({
      left: target.offsetLeft,
      behavior: "smooth",
    });
    return;
  }

  window.scrollTo({
    top: target.offsetTop,
    behavior: "smooth",
  });
};

cloneLoopItems();
updateProgress();

stage.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);

window.addEventListener(
  "wheel",
  (event) => {
    if (!horizontalQuery.matches) return;

    const dominantDelta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (Math.abs(dominantDelta) < 1) return;

    event.preventDefault();
    stage.scrollBy({
      left: dominantDelta,
      behavior: "auto",
    });
  },
  { passive: false }
);

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;
    event.preventDefault();
    goToPanel(hash);
    history.pushState(null, "", hash);
  });
});

if (window.location.hash) {
  window.addEventListener("load", () => goToPanel(window.location.hash));
}
