function openLinkedCard() {
  const card = document.getElementById(location.hash.slice(1))?.closest("details.fiche-card");
  if (!card) return;
  card.open = true;
  card.scrollIntoView({ block: "nearest" });
}

window.addEventListener("hashchange", openLinkedCard);
openLinkedCard();
