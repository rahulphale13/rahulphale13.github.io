/* =====================================================
   PORTFOLIO SCRIPT
   Ram Prakash Phale

   This file has two parts:
   PART 1 - DATA you can edit (photo path, resume path,
            skills, projects, learning topics).
   PART 2 - BEHAVIOR code that runs the page (menu,
            smooth scrolling, animations, rendering).

   You normally only ever need to touch PART 1.
   ===================================================== */

/* ================= PART 1: EDITABLE DATA ================= */

const CONFIG = {
  // Your real photo. Drop a square photo at assets/images/profile.jpg
  // and it is used automatically; otherwise the placeholder stays.
  photoPath: "assets/images/profilepic.jpeg",

  // Your resume. Drop your PDF at assets/resume/resume.pdf and the
  // footer button automatically becomes a working download.
  resumePath: "assets/resume/resume.pdf",
};

/* Skills grouped by category.
   To add a technology, just add a line like "C++," inside a list below.
   The page updates itself - no HTML editing needed. */
const SKILLS = {
  Programming: ["Java", "Python", "JavaScript"],
  Frontend: ["HTML", "CSS"],
  Tools: ["Git", "GitHub"],
  Database: ["SQLite"],
};

/* Projects. Field guide:
   - name:        project title shown on the card
   - description: short summary (keep it one or two sentences)
   - stack:       technology names shown as badges; use ["To be added"]
                  until the final stack is decided
   - status:      "In Progress" or "Completed" - shown as a pill on the card
   - repoUrl:     GitHub repository link; use "#" until the repo is public
   - liveUrl:     live demo link; use "#" until the demo is hosted
*/
const PROJECTS = [
  {
    name: "Drushtant",
    description: "A web application project.",
    stack: ["Stack to be added"],
    status: "In Progress",
    repoUrl: "#",
    liveUrl: "#",
  },
  {
    name: "QuickDrop",
    description: "A local-network file-sharing application project.",
    stack: ["Stack to be added"],
    status: "In Progress",
    repoUrl: "#",
    liveUrl: "#",
  },
  {
    name: "LifeOS",
    description: "A personal life management and productivity application project.",
    stack: ["Stack to be added"],
    status: "In Progress",
    repoUrl: "#",
    liveUrl: "#",
  },
];

/* Topics for the "Currently Exploring" section.
   Presented as learning interests, never as completed qualifications. */
const LEARNING = [
  "Python development",
  "NumPy",
  "Data structures and algorithms",
  "Artificial intelligence",
  "Machine learning",
  "Software development",
];

/* ================= PART 2: PAGE BEHAVIOR ================= */

/* ---- Render skills ----
   Builds one card per category and one badge per technology. */
function renderSkills() {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;

  Object.keys(SKILLS).forEach((category) => {
    const card = document.createElement("article");
    card.className = "skill-category reveal";

    const title = document.createElement("h3");
    title.textContent = category;
    card.appendChild(title);

    const badges = document.createElement("div");
    badges.className = "skill-badges";
    SKILLS[category].forEach((tech) => {
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = tech;
      badges.appendChild(badge);
    });
    card.appendChild(badges);
    grid.appendChild(card);
  });
}

/* ---- Render projects ----
   Builds one card per project using the fields above.
   "#" links (placeholders) are hidden until a real URL is added. */
function renderProjects() {
  const grid = document.getElementById("projects-grid");
  if (!grid) return;

  PROJECTS.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card reveal";

    // Top row: name + status pill
    const top = document.createElement("div");
    top.className = "project-top";

    const name = document.createElement("h3");
    name.className = "project-name";
    name.textContent = project.name;

    const status = document.createElement("span");
    status.className =
      "status " + (project.status === "Completed" ? "done" : "progress");
    status.textContent = project.status;

    top.append(name, status);
    card.appendChild(top);

    // Description
    const desc = document.createElement("p");
    desc.className = "project-desc";
    desc.textContent = project.description;
    card.appendChild(desc);

    // Technology stack badges
    const stack = document.createElement("div");
    stack.className = "project-stack";
    project.stack.forEach((tech) => {
      const badge = document.createElement("span");
      badge.className = "badge";
      badge.textContent = tech;
      stack.appendChild(badge);
    });
    card.appendChild(stack);

    // Links. A placeholder "#" link is skipped so the card never
    // shows a dead button.
    const links = document.createElement("div");
    links.className = "project-links";
    if (project.repoUrl && project.repoUrl !== "#") {
      const a = document.createElement("a");
      a.className = "btn btn-small btn-ghost";
      a.href = project.repoUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "GitHub Repo";
      links.appendChild(a);
    }
    if (project.liveUrl && project.liveUrl !== "#") {
      const a = document.createElement("a");
      a.className = "btn btn-small btn-primary";
      a.href = project.liveUrl;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = "Live Demo";
      links.appendChild(a);
    }
    if (links.childElementCount > 0) card.appendChild(links);

    grid.appendChild(card);
  });
}

/* ---- Render learning topics ---- */
function renderLearning() {
  const list = document.getElementById("learning-list");
  if (!list) return;

  LEARNING.forEach((topic) => {
    const item = document.createElement("li");
    item.textContent = topic;
    list.appendChild(item);
  });
}

/* ---- Mobile menu ----
   Opens/closes the dropdown and updates the hamburger icon state. */
function setupNavToggle() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  // Choosing a link should close the menu again on phones.
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ---- Scroll animations ----
   IntersectionObserver watches every .reveal element and adds the
   class .visible once it scrolls into view (paired with style.css). */
function setupRevealAnimations() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    // Very old browsers: show everything immediately.
    items.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target); // animate once, then stop watching
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

/* ---- Active section indicator ----
   Highlights the nav link matching the section on screen. */
function setupActiveNav() {
  const sections = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll(".nav-link");
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("id");
        links.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + id
          );
        });
      });
    },
    // A tall horizontal band around the middle of the screen
    { rootMargin: "-45% 0px -45% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---- Back-to-top button ---- */
function setupBackToTop() {
  const button = document.getElementById("back-to-top");
  if (!button) return;

  window.addEventListener("scroll", () => {
    button.classList.toggle("show", window.scrollY > 500);
  }, { passive: true });

  button.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---- Profile photo swap ----
   Tries to load your real photo; if it is missing the browser fires
   an error event and the placeholder image stays in place. */
function setupProfilePhoto() {
  const img = document.getElementById("profile-photo");
  if (!img) return;

  const probe = new Image();
  probe.onload = () => {
    img.src = CONFIG.photoPath;
    img.alt = "Portrait of Ram Prakash Phale";
  };
  probe.src = CONFIG.photoPath;
}

/* ---- Resume button ----
   Checks whether the resume file exists. Until it does, the button
   stays disabled and clearly labelled "coming soon". */
function setupResumeButton() {
  const btn = document.getElementById("resume-btn");
  if (!btn) return;

  fetch(CONFIG.resumePath, { method: "HEAD" })
    .then((response) => {
      if (response.ok) {
        btn.removeAttribute("aria-disabled");
        btn.textContent = "Download Resume";
        btn.title = "Download my resume (PDF)";
      }
    })
    .catch(() => {
      /* File missing: keep the placeholder state. */
    });
}

/* ---- Footer year ----
   Always shows the current calendar year, with 2026 as fallback. */
function setupYear() {
  const el = document.getElementById("year");
  if (el) el.textContent = String(new Date().getFullYear());
}

/* ---- Start everything once the page has loaded ---- */
document.addEventListener("DOMContentLoaded", () => {
  renderSkills();
  renderProjects();
  renderLearning();
  setupNavToggle();
  setupRevealAnimations(); // runs after rendering so new cards animate too
  setupActiveNav();
  setupBackToTop();
  setupProfilePhoto();
  setupResumeButton();
  setupYear();
});
