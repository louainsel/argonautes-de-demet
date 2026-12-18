const tabs = [...document.querySelectorAll(".religion-tabs a")];
const panels = [...document.querySelectorAll(".religion-panel")];
const cards = [...document.querySelectorAll(".dragon-card")];

function showReligion() {
  const anchor = document.getElementById(location.hash.slice(1));
  const panel = anchor?.closest(".religion-panel") ?? panels[0];
  const dragon = anchor?.closest(".dragon-fiche");

  for (const item of panels) {
    item.hidden = item !== panel;
  }
  for (const tab of tabs) {
    if (tab.hash === "#" + panel.id) {
      tab.setAttribute("aria-current", "location");
    } else {
      tab.removeAttribute("aria-current");
    }
  }
  for (const card of cards) {
    const detail = document.getElementById(card.hash.slice(1));
    const open = detail === dragon;
    detail.hidden = !open;
    card.setAttribute("aria-expanded", String(open));
    card.setAttribute("aria-controls", detail.id);
  }
  if (anchor && anchor !== panel) {
    anchor.scrollIntoView({ block: "nearest" });
  }
}

for (const card of cards) {
  card.addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (location.hash === card.hash) {
      event.preventDefault();
      location.hash = card.closest(".religion-panel").id;
    }
  });
}

window.addEventListener("hashchange", showReligion);
showReligion();
