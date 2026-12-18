const siteHeader = document.querySelector("body > header");

function updateHeaderHeight() {
  const height = Math.ceil(siteHeader.getBoundingClientRect().height);
  document.documentElement.style.setProperty("--header-height", height + "px");
}

updateHeaderHeight();
if ("ResizeObserver" in window) {
  new ResizeObserver(updateHeaderHeight).observe(siteHeader);
} else {
  window.addEventListener("resize", updateHeaderHeight);
}
