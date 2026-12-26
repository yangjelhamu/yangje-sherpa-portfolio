const find = (selector) => document.querySelector(selector);
const dialog = find(".studio-dialog");
let trigger;
function showDetail(item, button, category) {
  trigger = button;
  dialog.classList.toggle("photo-detail", category === "Photography");
  find("#studio-dialog-image").src = item.image;
  find("#studio-dialog-image").alt = item.alt || item.title;
  find("#studio-dialog-title").textContent = item.title;
  find("#studio-dialog-category").textContent = category || item.category || "Photography";
  find("#studio-dialog-description").textContent = item.description || "";
  const results = find("#studio-dialog-results");
  results.replaceChildren();
  (item.results || []).forEach((result) => {
    const el = document.createElement("span");
    el.textContent = result.value + " " + result.label;
    results.append(el);
  });
  dialog.showModal();
}
find(".studio-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("close", () => trigger?.focus());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  }
});
find("#studio-name").textContent = portfolio.firstName + " " + portfolio.lastName;
find("#studio-role").textContent = portfolio.role;
find(".studio-footer span").textContent = portfolio.firstName + " " + portfolio.lastName;
find("#studio-email").href = "mailto:" + portfolio.email;
find("#studio-email").textContent = portfolio.email + " ↗";
portfolio.highlights.forEach((item) => {
  const el = document.createElement("div");
  const value = document.createElement("strong");
  value.textContent = item.value;
  const label = document.createElement("span");
  label.textContent = item.label;
  el.append(value, label);
  find("#studio-results").append(el);
});
portfolio.about.forEach((text) => {
  const p = document.createElement("p");
  p.textContent = text;
  find("#studio-about-text").append(p);
});
portfolio.expertise.forEach((item, index) => {
  const article = document.createElement("article");
  const title = document.createElement("h3");
  title.textContent = String(index + 1).padStart(2, "0") + ". " + item.title;
  const p = document.createElement("p");
  p.textContent = item.description;
  article.append(title, p);
  find("#studio-expertise").append(article);
});
function framedImage(item, alt) {
  const frame = document.createElement("picture");
  frame.className = "photo-frame";
  frame.append(imageFor(item, alt));
  return frame;
}
function imageFor(item, alt) {
  const img = document.createElement("img");
  img.src = item.image;
  img.alt = alt || item.alt || item.title;
  img.loading = "lazy";
  return img;
}
portfolio.skills.forEach((skill) => {
  const item = document.createElement("li");
  item.textContent = skill;
  find("#studio-skills-list").append(item);
});
portfolio.tools.forEach((group) => {
  group.items.split(" · ").forEach((tool) => {
    const item = document.createElement("div");
    item.className = "tool-tile";
    const name = document.createElement("strong");
    name.textContent = tool;
    const category = document.createElement("span");
    category.textContent = group.title;
    item.append(name, category);
    find("#studio-tools-list").append(item);
  });
});
portfolio.projects.forEach((project) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "studio-project";
  if (project.title === "DubSea") button.classList.add("dubsea-project");
  const title = document.createElement("strong");
  title.textContent = project.title + " ↗";
  const category = document.createElement("small");
  category.textContent = project.category;
  button.append(framedImage(project, ""), title, category);
  button.addEventListener("click", () => showDetail(project, button));
  find("#studio-projects").append(button);
});
portfolio.studioPhotography.forEach((photo) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "studio-photo";
  const title = document.createElement("span");
  title.textContent = photo.title;
  button.append(framedImage(photo), title);
  button.addEventListener("click", () => showDetail(photo, button, "Photography"));
  find("#studio-photos").append(button);
});
portfolio.videos.filter((video) => video.projectTitle !== "Kenny G at Jazz Alley").forEach((video) => {
  const article = document.createElement("article");
  if (video.src) {
    const player = document.createElement("video");
    player.src = video.src;
    player.controls = true;
    player.playsInline = true;
    player.preload = "metadata";
    if (video.poster) player.poster = video.poster;
    if (video.captions) {
      const track = document.createElement("track");
      track.kind = "captions";
      track.src = video.captions;
      track.srclang = video.captionLanguage || "en";
      track.label = video.captionLabel || "English";
      player.append(track);
    }
    article.append(player);
  } else if (video.poster) {
    const img = document.createElement("img");
    img.src = video.poster;
    img.alt = "";
    img.loading = "lazy";
    article.append(img);
  }
  const title = document.createElement("h3");
  title.textContent = video.title;
  const p = document.createElement("p");
  p.textContent = video.description || "";
  article.append(title, p);
  const project = portfolio.projects.find((item) => item.title === video.projectTitle);
  if (project) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "studio-inline";
    button.textContent = "View campaign case study ↗";
    button.addEventListener("click", () => showDetail(project, button));
    article.append(button);
  }
  find("#studio-videos").append(article);
});
const menu = find(".studio-menu");
const nav = find("#studio-nav");
function closeMenu() {
  menu.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
}
menu.addEventListener("click", () => {
  const open = menu.getAttribute("aria-expanded") !== "true";
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
});
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    closeMenu();
    menu.focus();
  }
});

/* Background slideshow */
const slideshow = find(".hero-slideshow");
const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
let slide = 0;
let timer;
let queue = [];
const slides = portfolio.studioPhotography.map((photo, index) => {
  const img = document.createElement("img");
  img.src = photo.image;
  img.alt = "";
  img.className = index === 0 ? "active" : "";
  img.decoding = "async";
  slideshow.append(img);
  return img;
});
function shuffleQueue() {
  queue = slides.map((_, index) => index).filter((index) => index !== slide);
  for (let i = queue.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [queue[i], queue[j]] = [queue[j], queue[i]];
  }
}
function advanceSlide() {
  if (slides.length < 2) return;
  if (!queue.length) shuffleQueue();
  const next = queue[0];
  if (!slides[next].complete || !slides[next].naturalWidth) {
    if (slides[next].complete) queue.shift();
    return;
  }
  queue.shift();
  slides[slide].classList.remove("active");
  slide = next;
  slides[slide].classList.add("active");
}
function updateSlideshow() {
  window.clearInterval(timer);
  if (!motion.matches && !document.hidden && slides.length > 1) {
    timer = window.setInterval(advanceSlide, 5500);
  }
}
shuffleQueue();
document.addEventListener("visibilitychange", updateSlideshow);
motion.addEventListener("change", updateSlideshow);
updateSlideshow();
