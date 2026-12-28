import { PORTAL_DESCRIPTIONS } from "../scripts/demo-data.js";

export function initSidebar({ onSelectSection, onLogout }) {
  const saSidebar = document.getElementById("saSidebar");
  const saBackdrop = document.getElementById("saBackdrop");
  const saMenuBtn = document.getElementById("saMenuBtn");
  const saLogoutBtn = document.getElementById("saLogoutBtn");
  const saPortalDesc = document.getElementById("saPortalDesc");
  const saNavItems = Array.from(document.querySelectorAll(".sa-nav-item"));

  function setSidebarOpen(open) {
    saSidebar.classList.toggle("is-open", open);
    saBackdrop.hidden = !open;
  }

  function updateActiveNav(section) {
    saNavItems.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.saSection === section);
    });
    saPortalDesc.textContent = PORTAL_DESCRIPTIONS[section] || "";
  }

  saNavItems.forEach((btn) => {
    btn.addEventListener("click", () => onSelectSection(btn.dataset.saSection));
  });

  saMenuBtn.addEventListener("click", () => {
    setSidebarOpen(!saSidebar.classList.contains("is-open"));
  });

  saBackdrop.addEventListener("click", () => setSidebarOpen(false));
  saLogoutBtn.addEventListener("click", onLogout);

  return { setSidebarOpen, updateActiveNav };
}
