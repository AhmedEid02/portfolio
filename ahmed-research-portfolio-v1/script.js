const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

const savedTheme = localStorage.getItem("ahi-theme");
if (savedTheme) root.dataset.theme = savedTheme;

themeToggle?.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("ahi-theme", next);
});

menuToggle?.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mobileNav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mobileNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.10 });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, c => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
}[c]));

const statusClass = status => {
  if (status === "published") return "status-published";
  if (status === "review") return "status-review";
  return "status-neutral";
};

async function loadPortfolioData() {
  try {
    const response = await fetch("/portfolio-data.json", { cache: "no-store" });
    if (!response.ok) throw new Error("portfolio-data.json not available");
    return await response.json();
  } catch (_) {
    try {
      const response = await fetch("../../portfolio-data.json", { cache: "no-store" });
      if (!response.ok) throw new Error("fallback data not available");
      return await response.json();
    } catch (_) {
      return null;
    }
  }
}

function renderPublications(data) {
  const container = document.querySelector("[data-publications]");
  if (!container || !data?.publications?.length) return;
  const [featured, ...pipeline] = data.publications;
  container.innerHTML = `
    <article class="featured-publication reveal visible">
      <div class="publication-meta">
        <span class="status-badge ${statusClass(featured.status)}">${escapeHtml(featured.status_label)}</span>
        <span>${escapeHtml(featured.journal)}${featured.publisher ? ` · ${escapeHtml(featured.publisher)}` : ""}</span>
      </div>
      <h3>${escapeHtml(featured.title)}</h3>
      <p class="authors">${escapeHtml(featured.authors)}</p>
      <p>${escapeHtml(featured.summary)}</p>
      <div class="publication-actions">
        ${featured.url ? `<a class="btn btn-primary btn-small" href="${featured.url}" target="_blank" rel="noreferrer">Read article ↗</a>` : ""}
        ${featured.doi ? `<span class="doi">DOI: ${escapeHtml(featured.doi)}</span>` : ""}
      </div>
    </article>
    <div class="pipeline">
      ${pipeline.map(p => `
        <article class="pipeline-item reveal visible">
          <span class="status-badge ${statusClass(p.status)}">${escapeHtml(p.status_label)}</span>
          <div>
            <h3>${escapeHtml(p.title)}</h3>
            <p class="journal-line">${escapeHtml(p.journal)}</p>
            <p>${escapeHtml(p.summary)}</p>
          </div>
        </article>`).join("")}
    </div>`;
}

function renderProjects(data) {
  const container = document.querySelector("[data-projects]");
  if (!container || !data?.projects?.length) return;
  container.innerHTML = data.projects.map((p, i) => `
    <article class="project-card reveal visible ${i < 2 ? "project-card-featured" : ""}">
      <div class="project-card-head">
        <div>
          <span class="project-type">${escapeHtml(p.type)}</span>
          <h3>${escapeHtml(p.name)}</h3>
          ${p.event ? `<small class="project-event">${escapeHtml(p.event)}</small>` : ""}
        </div>
        <span class="maturity">${escapeHtml(p.status)}</span>
      </div>
      <p>${escapeHtml(p.summary)}</p>
      ${(p.live || p.repo) ? `<div class="project-links">
        ${p.live ? `<a href="${p.live}" target="_blank" rel="noreferrer">Live ↗</a>` : ""}
        ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noreferrer">GitHub ↗</a>` : ""}
      </div>` : ""}
    </article>`).join("");
}

function renderSkills(data) {
  const container = document.querySelector("[data-skills]");
  if (!container || !data?.skills) return;
  container.innerHTML = Object.entries(data.skills).map(([group, skills]) => `
    <article class="skill-group reveal visible">
      <span>${escapeHtml(group)}</span>
      <div class="skill-cloud">${skills.map(skill => `<strong>${escapeHtml(skill)}</strong>`).join("")}</div>
    </article>`).join("");
}

function renderContacts(data) {
  const container = document.querySelector("[data-contacts]");
  if (!container || !data?.profile) return;
  const p = data.profile;
  container.innerHTML = `
    ${p.emails.map((email, idx) => `
      <a class="contact-link ${idx === 0 ? "primary-contact" : ""}" href="mailto:${escapeHtml(email.value)}">
        <span>${escapeHtml(email.label)}</span>
        <strong>${escapeHtml(email.value)}</strong><i>↗</i>
      </a>`).join("")}
    <a class="contact-link" href="https://www.linkedin.com/in/${escapeHtml(p.linkedin)}" target="_blank" rel="noreferrer">
      <span>LinkedIn</span><strong>/in/${escapeHtml(p.linkedin)}</strong><i>↗</i>
    </a>
    <a class="contact-link" href="https://github.com/${escapeHtml(p.github)}" target="_blank" rel="noreferrer">
      <span>GitHub</span><strong>@${escapeHtml(p.github)}</strong><i>↗</i>
    </a>
    <a class="contact-link" href="https://orcid.org/${escapeHtml(p.orcid)}" target="_blank" rel="noreferrer">
      <span>ORCID</span><strong>${escapeHtml(p.orcid)}</strong><i>↗</i>
    </a>`;
}

loadPortfolioData().then(data => {
  if (!data) return;
  renderPublications(data);
  renderProjects(data);
  renderSkills(data);
  renderContacts(data);
});
