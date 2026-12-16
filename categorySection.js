const categoryButtons = Array.from(document.querySelectorAll(".category-btn"));
const categoryPanels = Array.from(document.querySelectorAll(".category-panel"));

function selectCategory(categoryId) {
  const selectedPanel = categoryPanels.find(panel => panel.id === categoryId);
  if (!selectedPanel) {
    throw new Error("Missing category panel: " + categoryId);
  }

  categoryButtons.forEach(button => {
    const isSelected = button.dataset.categoryTarget === categoryId;
    button.classList.toggle("active", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });

  categoryPanels.forEach(panel => {
    panel.hidden = panel !== selectedPanel;
  });
}

categoryButtons.forEach(button => {
  button.addEventListener("click", () => {
    selectCategory(button.dataset.categoryTarget);
  });
});
