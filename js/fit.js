function fitPage() {
  const wrap = document.querySelector(".wrap");
  const page = document.querySelector(".page");
  if (!wrap || !page) return;
  const scale = Math.min(1, window.innerWidth / 1440);
  page.style.transform = `translateX(-50%) scale(${scale})`;
  wrap.style.height = `${page.offsetHeight * scale}px`;
}

window.addEventListener("resize", fitPage);
document.fonts.ready.then(fitPage);
fitPage();
