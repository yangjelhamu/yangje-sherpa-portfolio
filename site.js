const $ = (selector) => document.querySelector(selector);
const fullName = portfolio.firstName + " " + portfolio.lastName;
document.title = fullName + " — Digital Marketing Portfolio";
$("#brand-name").textContent = fullName;
$("#footer-name").textContent = fullName;
$("#headline-first").textContent = portfolio.headline[0];
$("#headline-second").textContent = portfolio.headline[1];
$("#role-label").textContent = portfolio.role;
$("#intro").textContent = portfolio.intro;
portfolio.about.forEach((paragraph) => {
  const p = document.createElement("p");
  p.textContent = paragraph;
  $("#about-text").append(p);
});
$("#email-link").href = "mailto:" + portfolio.email;
function addTags(target, tags) {
  target.replaceChildren();
  tags.forEach((tag) => {
    const el = document.createElement("span");
    el.className = "skill";
    el.textContent = tag;
    target.append(el);
  });
}
function statElement(item) {
  const el = document.createElement("div");
  el.className = "stat";
  const value = document.createElement("strong");
  value.textContent = item.value;
  const label = document.createElement("span");
  label.textContent = item.label;
  el.append(value, label);
  return el;
}
portfolio.highlights.forEach((item) => $("#highlights").append(statElement(item)));
addTags($("#skills"), portfolio.skills);
portfolio.expertise.forEach((item, index) => {
  const article = document.createElement("article");
  article.className = "expertise-card";
  const number = document.createElement("span");
  number.className = "expertise-number";
  number.textContent = String(index + 1).padStart(2, "0");
  const title = document.createElement("h3");
  title.textContent = item.title;
  const description = document.createElement("p");
  description.textContent = item.description;
  article.append(number, title, description);
  $("#expertise-grid").append(article);
});
portfolio.socialAccounts.forEach((account) => {
  const article = document.createElement("article");
  article.className = "social-account";
  const role = document.createElement("div");
  role.className = "eyebrow small";
  role.textContent = account.role;
  const title = document.createElement("h3");
  title.textContent = account.name;
  const description = document.createElement("p");
  description.textContent = account.description;
  const link = document.createElement("a");
  link.className = "text-link";
  link.href = account.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Instagram " + account.handle + " ↗";
  article.append(role, title, description, link);
  if (account.posts?.length) {
    const list = document.createElement("ul");
    account.posts.forEach((post) => {
      const item = document.createElement("li");
      const postLink = document.createElement("a");
      postLink.href = post.url;
      postLink.target = "_blank";
      postLink.rel = "noopener noreferrer";
      postLink.textContent = post.title + " ↗";
      item.append(postLink);
      list.append(item);
    });
    article.append(list);
  }
  $("#social-accounts").append(article);
});
portfolio.process.forEach((item, index) => {
  const step = document.createElement("article");
  const number = document.createElement("span");
  number.className = "expertise-number";
  number.textContent = String(index + 1).padStart(2, "0");
  const title = document.createElement("h3");
  title.textContent = item.title;
  const description = document.createElement("p");
  description.textContent = item.description;
  step.append(number, title, description);
  $("#process-grid").append(step);
});
portfolio.tools.forEach((item) => {
  const el = document.createElement("div");
  el.className = "tool-item";
  const title = document.createElement("strong");
  title.textContent = item.title;
  const list = document.createElement("span");
  list.textContent = item.items;
  el.append(title, list);
  $("#tools").append(el);
});
const dialog = $("#project-dialog");
let lastCard;
function openDetail(item, card) {
  lastCard = card;
  $("#dialog-image").src = item.image;
  $("#dialog-image").alt = item.title;
  $("#dialog-title").textContent = item.title;
  $("#dialog-category").textContent = item.category || "Photography";
  $("#dialog-description").textContent = item.description || "";
  addTags($("#dialog-tags"), item.tags || []);
  const results = $("#dialog-results");
  results.replaceChildren();
  (item.results || []).forEach((stat) => results.append(statElement(stat)));
  $("#dialog-note").textContent = item.note || "";
  $("#dialog-note").hidden = !item.note;
  dialog.showModal();
}
portfolio.projects.filter((project) => project.featured).forEach((project) => {
  const card = document.createElement("button");
  card.type = "button";
  card.className = "project-card";
  card.setAttribute("aria-label", "View " + project.title + " project");
  const imageWrap = document.createElement("span");
  imageWrap.className = "project-image";
  const img = document.createElement("img");
  img.src = project.image;
  img.alt = "";
  img.loading = "lazy";
  imageWrap.append(img);
  const meta = document.createElement("span");
  meta.className = "project-meta";
  const labels = document.createElement("span");
  const name = document.createElement("span");
  name.className = "project-name";
  name.textContent = project.title;
  const category = document.createElement("span");
  category.className = "project-category";
  category.textContent = project.category;
  labels.append(name, category);
  const arrow = document.createElement("span");
  arrow.className = "project-arrow";
  arrow.textContent = "↗";
  arrow.setAttribute("aria-hidden", "true");
  meta.append(labels, arrow);
  card.append(imageWrap, meta);
  card.addEventListener("click", () => openDetail(project, card));
  $("#project-grid").append(card);
});
// A small selection links to the full photography page.
portfolio.photography.slice(0, 3).forEach((photo, index) => {
  const link = document.createElement("a");
  link.className = "photo-card";
  link.href = "photography.html?photo=" + (index + 1);
  const img = document.createElement("img");
  img.src = photo.image;
  img.alt = photo.title;
  img.loading = "lazy";
  const caption = document.createElement("span");
  caption.className = "photo-caption";
  caption.textContent = photo.title + " ↗";
  link.append(img, caption);
  $("#photo-grid").append(link);
});
// Videos with a source play inline. Campaign-only entries open their case study.
portfolio.videos.forEach((video) => {
  const card = document.createElement("article");
  card.className = "video-card";
  if (video.src) {
    const player = document.createElement("video");
    player.controls = true;
    player.preload = "metadata";
    player.playsInline = true;
    player.src = video.src;
    if (video.poster) player.poster = video.poster;
    if (video.captions) {
      const track = document.createElement("track");
      track.kind = "captions";
      track.src = video.captions;
      track.srclang = video.captionLanguage || "en";
      track.label = video.captionLabel || "English";
      player.append(track);
    }
    player.setAttribute("aria-label", video.title);
    card.append(player);
  } else if (video.poster) {
    const image = document.createElement("img");
    image.src = video.poster;
    image.alt = "";
    image.loading = "lazy";
    card.append(image);
  }
  const title = document.createElement("h4");
  title.textContent = video.title;
  card.append(title);
  if (video.description) {
    const description = document.createElement("p");
    description.textContent = video.description;
    card.append(description);
  }
  const project = portfolio.projects.find((item) => item.title === video.projectTitle);
  if (project) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "text-link";
    button.textContent = "View campaign case study ↗";
    button.addEventListener("click", () => openDetail(project, button));
    card.append(button);
  }
  $("#video-grid").append(card);
});
if (!portfolio.videos.length) {
  $("#video-grid").textContent = "Videos will be added here.";
}

$(".close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
dialog.addEventListener("close", () => lastCard?.focus());
$("#copy-email").addEventListener("click", async () => {
  const status = $("#copy-status");
  try {
    if (!navigator.clipboard) throw new Error("Clipboard unavailable");
    await navigator.clipboard.writeText(portfolio.email);
    status.textContent = "Email copied.";
  } catch {
    status.textContent = "Email address: " + portfolio.email;
  }
});
