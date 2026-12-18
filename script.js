const form = document.getElementById("search-form");
const input = document.getElementById("query");
const clear = document.getElementById("clear");
const filters = [...document.querySelectorAll(".filter")];
let mode = "web";

const searchTargets = {
  web: "https://www.google.com/search?q=",
  images: "https://www.google.com/search?tbm=isch&q=",
  news: "https://www.google.com/search?tbm=nws&q=",
  videos: "https://www.google.com/search?tbm=vid&q="
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = input.value.trim();
  if (!query) {
    input.focus();
    return;
  }
  const url = searchTargets[mode] + encodeURIComponent(query);
  window.location.assign(url);
});

filters.forEach((button) => {
  button.addEventListener("click", () => {
    mode = button.dataset.mode;
    filters.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    document.getElementById("hint").innerHTML =
      `Press <kbd>Enter ↵</kbd> to search Google ${mode === "web" ? "Web" : mode}`;
    input.focus();
  });
});

input.addEventListener("input", () => {
  clear.hidden = input.value.length === 0;
});
clear.addEventListener("click", () => {
  input.value = "";
  clear.hidden = true;
  input.focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== input) {
    event.preventDefault();
    input.focus();
  }
});
