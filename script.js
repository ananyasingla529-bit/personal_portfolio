/* ============================================================
   1. YOUR LINKS  (edit these; leave "" until you have them)
   ============================================================ */
const LINKS = {
  github: "https://github.com/ananyasingla529-bit",    // e.g. "https://github.com/your-username"
  linkedin: "https://www.linkedin.com/in/ananya-singla-889ba6414/",  // e.g. "https://www.linkedin.com/in/your-profile"
  email: "ananyasingla529@gmail.com"      // e.g. "ananyasingla529@gmail.com"
};

/* ============================================================
   2. SOCIAL AND PROJECT LINKS
   ============================================================ */
// Turns a link with no URL into plain text, so nothing looks clickable but broken
function markPending(link, label) {
  const note = document.createElement("span");
  note.className = "pending";
  note.textContent = "[Add " + label + "]";
  link.replaceWith(note);
}

document.querySelectorAll("[data-social]").forEach((link) => {
  const type = link.dataset.social;
  const value = LINKS[type].trim();
  if (!value) return markPending(link, link.textContent + (type === "email" ? " address" : " URL"));
  if (type === "email") {
    link.href = "mailto:" + value;
const text = link.querySelector("[data-value]");
if (text) text.textContent = value;  } else {
    link.href = value;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
});

document.querySelectorAll("[data-project-link]").forEach((link) => {
  const url = (link.getAttribute("href") || "").trim();

  if (url && url !== "#") {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  } else if (link.hasAttribute("data-optional")) {
    link.remove();
  } else {
    markPending(link, link.dataset.projectLink + " URL");
  }
});

/* ============================================================
   3. MOBILE MENU
   ============================================================ */
const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
document.documentElement.classList.add("js");

function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
}
menuButton.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});

/* ============================================================
   4. HIGHLIGHT THE CURRENT SECTION IN THE NAVIGATION
   ============================================================ */
const sections = [...document.querySelectorAll("main section[id]:not([hidden])")];
const navAnchors = navLinks.querySelectorAll("a");

function highlightSection() {
  let current = sections[0];
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= 150) current = section;
  });
  // At the very bottom, always select the last section
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
    current = sections[sections.length - 1];
  }
  navAnchors.forEach((a) => {
    a.setAttribute("aria-current", String(a.getAttribute("href") === "#" + current.id));
  });
}
window.addEventListener("scroll", highlightSection, { passive: true });
highlightSection();

/* ============================================================
   5. SUBTLE SCROLL ANIMATION (skipped for reduced motion)
   ============================================================ */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0, rootMargin: "0px 0px -40px 0px" });

  document.querySelectorAll(".reveal").forEach((element) => {
    element.classList.add("will-reveal");
    observer.observe(element);
  });
}

/* ===== DARK THEME TOGGLE ===== */
const themeToggle = document.querySelector(".theme-toggle");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute("aria-checked", String(theme === "dark"));
}

let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) {}

const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

/* ===== SHOW ICONS ONLY IF THEY LOAD ===== */
window.addEventListener("load", () => {
  Promise.all([
    document.fonts.load('900 1em "Font Awesome 6 Free"'),
    document.fonts.load('400 1em "Font Awesome 6 Brands"')
  ])
    .then((fonts) => {
      if (fonts.every((font) => font.length > 0)) {
        document.documentElement.classList.add("icons-ready");
      }
    })
    .catch(() => {}); // loading failed, so the names stay
});

/* ===== TYPING ON THE LAPTOP ===== */
(() => {
  const screen = document.querySelector(".typed");
  if (!screen) return;

  // Change the words here
  const lines = [
    "> whoami", "Ananya Singla",
    "> learning", "JavaScript",
    "> interests", "Backend + AI"
  ];
  const fullText = lines.join("\n");

  function show(count) {
    screen.textContent = "";
    fullText.slice(0, count).split("\n").forEach((line, i) => {
      const part = document.createElement("span");
      if (line.startsWith(">")) part.className = "cmd";
      part.textContent = (i ? "\n" : "") + line;
      screen.append(part);
    });
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    show(fullText.length);
    return;
  }

  let count = 0;
  (function type() {
    show(count);
    const finished = count === fullText.length;
    count = finished ? 0 : count + 1;
    setTimeout(type, finished ? 3000 : 90);
  })();
})();
