document.addEventListener("DOMContentLoaded", () => {
  const btnOpen = document.getElementById("btn-open-search");
  const btnClose = document.getElementById("btn-close-search");
  const searchBar = document.getElementById("search-bar");
  const searchInput = document.getElementById("searchInput");

  // Abrir busca
  if (btnOpen && searchBar) {
    btnOpen.addEventListener("click", () => {
      searchBar.classList.add("open");
      btnOpen.classList.add("invisible"); // mantém espaço reservado
      if (searchInput) searchInput.focus();
    });
  }

  // Fechar busca
  if (btnClose && searchBar && btnOpen) {
    btnClose.addEventListener("click", () => {
      searchBar.classList.remove("open");
      btnOpen.classList.remove("invisible");
    });
  }

  // ESC fecha
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && searchBar.classList.contains("open")) {
      searchBar.classList.remove("open");
      btnOpen.classList.remove("invisible");
    }
  });
});
