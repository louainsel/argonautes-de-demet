const layout = document.querySelector(".reading-layout");
const tabs = [...layout.querySelectorAll(".reading-tabs a")];
const panels = [...layout.querySelectorAll(".reading-panel")];

function selectPanel() {
  const target = document.getElementById(location.hash.slice(1));
  const active = target?.closest(".reading-panel") ?? panels[0];

  for (const panel of panels) {
    panel.hidden = panel !== active;
  }

  for (const tab of tabs) {
    if (tab.hash === "#" + active.id) {
      tab.setAttribute("aria-current", "location");
    } else {
      tab.removeAttribute("aria-current");
    }
  }

  if (target && target !== active) {
    target.scrollIntoView({ block: "nearest" });
  }
}

layout.querySelector(".reading-tabs").addEventListener("click", (event) => {
  const tab = event.target.closest("a");
  if (!tab || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (tab.hash !== location.hash) {
    history.pushState(null, "", tab.hash);
    selectPanel();
  }
});

window.addEventListener("hashchange", selectPanel);
selectPanel();
