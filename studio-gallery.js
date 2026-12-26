const select = (selector) => document.querySelector(selector);
const fullName = portfolio.firstName + " " + portfolio.lastName;
document.title = "Photography — " + fullName;
select("#brand-name").textContent = fullName;
select("#footer-name").textContent = fullName;
const photos = portfolio.studioPhotography;
const grid = select("#gallery-grid");
const dialog = select("#photo-dialog");
let current = 0;
let trigger;
select("#gallery-count").textContent = photos.length + (photos.length === 1 ? " photograph" : " photographs");
function showPhoto(index) {
  if (!photos.length) return;
  current = (index + photos.length) % photos.length;
  const photo = photos[current];
  select("#photo-large").src = photo.image;
  select("#photo-large").alt = photo.alt || photo.title;
  select("#photo-title").textContent = photo.title;
  select("#photo-count").textContent = (current + 1) + " / " + photos.length;
}
function openPhoto(index, button) {
  trigger = button;
  showPhoto(index);
  dialog.showModal();
}
photos.forEach((photo, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "gallery-item";
  button.setAttribute("aria-label", "Enlarge " + photo.title);
  const img = document.createElement("img");
  img.src = photo.image;
  img.alt = photo.alt || photo.title;
  img.loading = index < 3 ? "eager" : "lazy";
  img.decoding = "async";
  const caption = document.createElement("span");
  caption.className = "gallery-caption";
  const title = document.createElement("strong");
  title.textContent = photo.title;
  const number = document.createElement("span");
  number.textContent = String(index + 1).padStart(2, "0");
  caption.append(title, number);
  const frame = document.createElement("picture");
  frame.className = "photo-frame";
  frame.append(img);
  button.append(frame, caption);
  button.addEventListener("click", () => openPhoto(index, button));
  grid.append(button);
});
select(".photo-close").addEventListener("click", () => dialog.close());
select("#photo-prev").addEventListener("click", () => showPhoto(current - 1));
select("#photo-next").addEventListener("click", () => showPhoto(current + 1));
dialog.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showPhoto(current + (event.key === "ArrowRight" ? 1 : -1));
  }
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
dialog.addEventListener("close", () => trigger?.focus());
// Homepage thumbnails can link directly to an image using ?photo=1.
const requested = Number(new URLSearchParams(location.search).get("photo"));
if (Number.isInteger(requested) && requested > 0 && requested <= photos.length) {
  openPhoto(requested - 1, grid.children[requested - 1]);
}
