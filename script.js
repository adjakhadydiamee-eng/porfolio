import { creativeWorks, journey, projects } from "./portfolio-data.js";

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".navigation");
const navigationLinks = [...document.querySelectorAll(".navigation a")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let revealObserver;

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Ouvrir le menu");
  navigation.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
  navigation.classList.toggle("is-open", !isOpen);
});

navigationLinks.forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion) {
  revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const activeLink = navigationLinks.find((link) => link.hash === `#${entry.target.id}`);
      navigationLinks.forEach((link) => {
        if (link === activeLink) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-30% 0px -60% 0px" });
  document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));
}

const timeline = document.querySelector("#timeline");
journey.forEach((step, index) => {
  const item = document.createElement("details");
  item.className = `timeline-event${step.current ? " is-current" : ""}`;
  item.style.setProperty("--step-index", index);

  const summary = document.createElement("summary");
  const date = document.createElement("span");
  date.className = "timeline-date";
  date.textContent = step.date;

  const heading = document.createElement("span");
  heading.className = "timeline-title";
  const type = document.createElement("span");
  type.className = "timeline-kicker";
  type.textContent = step.type;
  const title = document.createElement("strong");
  title.textContent = step.title;
  heading.append(type, title);

  const indicator = document.createElement("span");
  indicator.className = "timeline-indicator";
  indicator.setAttribute("aria-hidden", "true");
  indicator.textContent = "+";
  summary.append(date, heading, indicator);
  item.append(summary);

  const content = document.createElement("div");
  content.className = "timeline-copy";
  const description = document.createElement("p");
  description.textContent = step.description;
  content.append(description);
  if (step.note) {
    const note = document.createElement("p");
    note.className = "timeline-note";
    note.textContent = step.note;
    content.append(note);
  }
  item.append(content);
  timeline.append(item);
});

const projectGrid = document.querySelector(".project-grid");
const filterLabels = new Map([
  ["design", "Design graphique"],
  ["identite", "Identité visuelle"],
  ["ux-ui", "UX/UI Design"],
  ["communication", "Communication digitale"],
  ["community", "Community management"],
  ["web", "Développement web"],
  ["audiovisuel", "Audiovisuel"],
  ["entrepreneuriat", "Entrepreneuriat"],
  ["innovation", "Innovation"]
]);

projects.forEach((project) => {
  const card = document.createElement("article");
  card.className = "project-card reveal";
  card.dataset.categories = project.categories.join(" ");

  const button = document.createElement("button");
  button.className = "project-open";
  button.type = "button";
  button.dataset.project = project.id;
  button.setAttribute("aria-label", `Découvrir le projet ${project.title}`);

  const cover = document.createElement("span");
  cover.className = "project-cover";
  if (project.cover) {
    cover.classList.add("has-image");
    const coverImage = document.createElement("img");
    coverImage.src = project.cover;
    coverImage.alt = `${project.title} — visuel de couverture`;
    coverImage.loading = "lazy";
    cover.append(coverImage);
  }
  const coverTitle = document.createElement("span");
  coverTitle.className = "cover-title";
  coverTitle.textContent = project.title;
  const coverCategory = document.createElement("span");
  coverCategory.className = "cover-category";
  coverCategory.textContent = project.category;
  const coverPrompt = document.createElement("span");
  coverPrompt.className = "cover-prompt";
  coverPrompt.textContent = project.cover ? "Visuel du projet" : "Visuel réel à ajouter";
  cover.append(coverTitle, coverCategory, coverPrompt);

  const info = document.createElement("span");
  info.className = "project-info";
  const text = document.createElement("span");
  const category = document.createElement("span");
  category.className = "project-type";
  category.textContent = project.category;
  const title = document.createElement("strong");
  title.textContent = project.title;
  text.append(category, title);
  const arrow = document.createElement("span");
  arrow.className = "project-arrow";
  arrow.setAttribute("aria-hidden", "true");
  arrow.textContent = "↗";
  info.append(text, arrow);

  const description = document.createElement("span");
  description.className = "project-description";
  description.textContent = project.description;
  button.append(cover, info, description);
  if (project.relationshipLabel) {
    const relationship = document.createElement("span");
    relationship.className = "project-relationship-label";
    relationship.textContent = project.relationshipLabel;
    button.append(relationship);
  }
  if (project.status) {
    const status = document.createElement("span");
    status.className = "project-status-label";
    status.textContent = project.status;
    button.append(status);
  }
  if (project.categories.length) {
    const tags = document.createElement("span");
    tags.className = "tag-row";
    project.categories.forEach((key) => {
      const tag = document.createElement("span");
      tag.textContent = filterLabels.get(key) ?? key;
      tags.append(tag);
    });
    button.append(tags);
  }

  card.append(button);
  projectGrid.append(card);
  if (revealObserver) revealObserver.observe(card);
  else card.classList.add("is-visible");
});

const creativeGrid = document.querySelector(".creative-gallery-grid");
creativeWorks.forEach((work) => {
  const card = document.createElement("article");
  card.className = "creative-card reveal";

  const visual = document.createElement("div");
  visual.className = "creative-visual";
  if (work.cover) {
    visual.classList.add("has-image");
    const image = document.createElement("img");
    image.src = work.cover;
    image.alt = work.alt ?? work.title;
    image.loading = "lazy";
    visual.append(image);
  } else {
    const placeholder = document.createElement("span");
    placeholder.textContent = "Création à ajouter";
    visual.append(placeholder);
  }

  const title = document.createElement("h3");
  title.textContent = work.title;
  const description = document.createElement("p");
  description.textContent = work.description;
  const location = document.createElement("span");
  location.className = "creative-location";
  location.textContent = work.cover ? "" : `Visuels à ajouter dans ${work.assetsDirectory}`;
  card.append(visual, title, description, location);
  creativeGrid.append(card);
  if (revealObserver) revealObserver.observe(card);
  else card.classList.add("is-visible");
});

const filterButtons = document.querySelectorAll(".filter-chip");
const projectCards = [...projectGrid.querySelectorAll(".project-card")];
const filterTimers = new WeakMap();
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => {
      const selected = item === button;
      item.classList.toggle("is-active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    projectCards.forEach((card) => {
      window.clearTimeout(filterTimers.get(card));
      const matches = filter === "all" || card.dataset.categories.split(" ").includes(filter);
      if (!matches) {
        card.classList.add("is-hiding");
        const timer = window.setTimeout(() => {
          card.hidden = true;
          card.classList.remove("is-hiding");
        }, reducedMotion ? 0 : 250);
        filterTimers.set(card, timer);
      } else {
        card.hidden = false;
        requestAnimationFrame(() => card.classList.remove("is-hiding"));
      }
    });
  });
});

const projectDialog = document.querySelector(".project-dialog");
const dialogTitle = document.querySelector("#dialog-title");
const dialogKicker = document.querySelector(".dialog-kicker");
const dialogSummary = document.querySelector(".dialog-summary");
const dialogDetails = document.querySelector(".dialog-details");
const dialogGallery = document.querySelector(".dialog-gallery");
const lightbox = document.querySelector(".lightbox-dialog");
const lightboxImage = lightbox.querySelector("img");
const lightboxVideo = lightbox.querySelector("video");
const lightboxCaption = lightbox.querySelector("figcaption");
const lightboxPrevious = lightbox.querySelector(".lightbox-previous");
const lightboxNext = lightbox.querySelector(".lightbox-next");
let activeGallery = [];
let activeImage = 0;
let projectTrigger;
let lightboxTrigger;

function appendDetail(heading, value) {
  if (!value || (Array.isArray(value) && value.length === 0)) return;
  const section = document.createElement("section");
  const title = document.createElement("h3");
  title.textContent = heading;
  const text = document.createElement("p");
  text.textContent = Array.isArray(value) ? value.join(" · ") : value;
  section.append(title, text);
  dialogDetails.append(section);
}

function showLightboxImage(index) {
  activeImage = (index + activeGallery.length) % activeGallery.length;
  const image = activeGallery[activeImage];
  const isVideo = image.type === "video";
  lightboxImage.hidden = isVideo;
  lightboxVideo.hidden = !isVideo;
  lightboxVideo.pause();
  lightboxVideo.removeAttribute("src");
  lightboxVideo.replaceChildren();
  if (isVideo) {
    lightboxVideo.src = image.src;
    lightboxVideo.load();
  } else {
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
  }
  lightboxCaption.textContent = image.caption ?? "";
  lightboxPrevious.disabled = activeGallery.length < 2;
  lightboxNext.disabled = activeGallery.length < 2;
}

function closeLightbox() {
  if (lightbox.open) lightbox.close();
}

projectGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".project-open");
  if (!button) return;
  const project = projects.find((item) => item.id === button.dataset.project);
  if (!project) return;

  projectTrigger = button;
  dialogTitle.textContent = project.title;
  dialogKicker.textContent = [project.category, project.date].filter(Boolean).join(" · ");
  dialogSummary.textContent = project.description;
  dialogDetails.replaceChildren();
  appendDetail("Statut", project.status);
  appendDetail("Rattachement", project.relationship);
  appendDetail("Mon rôle", project.role);
  appendDetail("Outils", project.tools);
  appendDetail("Compétences", project.skills);
  project.details.forEach(([heading, copy]) => appendDetail(heading, copy));

  activeGallery = project.gallery.filter((image) => image.src);
  dialogGallery.replaceChildren();
  if (activeGallery.length) {
    const heading = document.createElement("h3");
    heading.textContent = "Galerie";
    const images = document.createElement("div");
    images.className = "dialog-gallery-grid";
    activeGallery.forEach((image, index) => {
      const imageButton = document.createElement("button");
      imageButton.type = "button";
      imageButton.className = "gallery-image-button";
      imageButton.setAttribute("aria-label", `Afficher l’image ${index + 1} : ${image.alt}`);
      const thumbnail = document.createElement(image.type === "video" ? "video" : "img");
      thumbnail.src = image.src;
      if (image.type === "video") {
        thumbnail.muted = true;
        thumbnail.playsInline = true;
        thumbnail.preload = "metadata";
        thumbnail.setAttribute("aria-label", image.alt);
      } else {
        thumbnail.alt = image.alt;
        thumbnail.loading = "lazy";
      }
      imageButton.append(thumbnail);
      if (image.caption) {
        const caption = document.createElement("span");
        caption.textContent = image.caption;
        imageButton.append(caption);
      }
      imageButton.addEventListener("click", () => {
        lightboxTrigger = imageButton;
        showLightboxImage(index);
        lightbox.showModal();
      });
      images.append(imageButton);
    });
    dialogGallery.append(heading, images);
  } else {
    const note = document.createElement("p");
    note.className = "gallery-placeholder";
    note.textContent = `Visuels à ajouter dans ${project.assetsDirectory}`;
    dialogGallery.append(note);
  }

  projectDialog.querySelector(".dialog-contact").href =
    `mailto:adjakhady.diamee@gmail.com?subject=${encodeURIComponent(`Parlons du projet ${project.title}`)}`;
  projectDialog.showModal();
  document.body.classList.add("dialog-open");
  projectDialog.querySelector(".dialog-close").focus();
});

projectDialog.querySelector(".dialog-close").addEventListener("click", () => projectDialog.close());
projectDialog.addEventListener("click", (event) => {
  if (event.target === projectDialog) projectDialog.close();
});
projectDialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
  projectTrigger?.focus();
});

lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
lightboxPrevious.addEventListener("click", () => showLightboxImage(activeImage - 1));
lightboxNext.addEventListener("click", () => showLightboxImage(activeImage + 1));
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showLightboxImage(activeImage - 1);
  if (event.key === "ArrowRight") showLightboxImage(activeImage + 1);
});
lightbox.addEventListener("close", () => {
  lightboxTrigger?.focus();
});

const toTop = document.querySelector(".to-top");
function updateToTopVisibility() {
  toTop.classList.toggle("is-visible", window.scrollY > 560);
}
window.addEventListener("scroll", updateToTopVisibility, { passive: true });
updateToTopVisibility();
toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
});
