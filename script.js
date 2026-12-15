const searchOverlay = document.getElementById("searchOverlay");
const searchInput = document.getElementById("searchInput");
const searchStatus = document.getElementById("searchStatus");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

document.getElementById("searchToggle").addEventListener("click", () => {
  searchOverlay.classList.add("open");
  searchOverlay.setAttribute("aria-hidden", "false");
  window.setTimeout(() => searchInput.focus(), 100);
});

function closeSearch() {
  searchOverlay.classList.remove("open");
  searchOverlay.setAttribute("aria-hidden", "true");
  searchInput.value = "";
  searchStatus.textContent = "Start typing to discover";
}

document.getElementById("closeSearch").addEventListener("click", closeSearch);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeSearch();
});

searchInput.addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  if (!query) {
    searchStatus.textContent = "Start typing to discover";
    return;
  }
  const matches = [...document.querySelectorAll(".movie-card")]
    .filter((card) => card.dataset.title.toLowerCase().includes(query))
    .map((card) => card.dataset.title);
  searchStatus.textContent = matches.length
    ? `Found ${matches.length}: ${matches.join(", ")}`
    : `No matches for "${event.target.value}"`;
});

document.getElementById("listButton").addEventListener("click", (event) => {
  const button = event.currentTarget;
  const inList = button.classList.toggle("added");
  button.querySelector("span").textContent = inList ? "Added" : "My List";
  showToast(inList ? "Added to My List" : "Removed from My List");
});

document.getElementById("playButton").addEventListener("click", () => {
  showToast("Now playing — Avengers: Endgame");
});

document.querySelectorAll(".card-play").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.stopPropagation();
    showToast(`Now playing — ${button.closest(".movie-card").dataset.title}`);
  });
});
