import "./style.css";

const menuButton = document.getElementById("mobile-menu-btn");
const menu = document.getElementById("mobile-menu");
const navbar = document.getElementById("navbar");

function setMenu(open: boolean): void {
  if (!menu || !menuButton) return;
  menu.classList.toggle("hidden", !open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
}

menuButton?.addEventListener("click", () => {
  setMenu(menu?.classList.contains("hidden") ?? false);
});

menu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// Reveal sections while scrolling.
const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    }
  },
  { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
);

document.querySelectorAll(".scroll-reveal").forEach((element) => {
  revealObserver.observe(element);
});

// Mark the current section in the navigation.
const navLinks = Array.from(document.querySelectorAll<HTMLAnchorElement>('nav a[href^="#"]'));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href") ?? ""))
  .filter((section): section is Element => section !== null);

const sectionObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const id = `#${entry.target.id}`;
      for (const link of navLinks) {
        link.setAttribute("aria-current", String(link.hash === id));
      }
    }
  },
  { rootMargin: "-45% 0px -50% 0px" },
);

sections.forEach((section) => sectionObserver.observe(section));

// Show a divider under the navbar after the first scroll.
let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    if (navbar) {
      navbar.style.borderBottom = window.scrollY > 50 ? "1px solid rgba(255,255,255,0.05)" : "none";
    }
    ticking = false;
  });
});
