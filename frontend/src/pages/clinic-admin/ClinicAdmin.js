
import { initBranchesPage } from "./Branches.js";
import { initStaffPage } from "./Staff.js";

export function initClinicAdmin() {
  const layout = document.getElementById("clinicAdminLayout");

  layout.innerHTML = `
    <div class="ca-layout">
      <aside class="ca-sidebar">
        <div class="ca-brand">
          <div class="ca-brand-icon">C</div>
          <div>
            <h2>ClinicX</h2>
            <span>Clinic Admin</span>
          </div>
        </div>

        <nav class="ca-navigation">
          <button class="ca-nav-item active" data-section="dashboard">
            <i data-lucide="layout-dashboard"></i>
            <span>Dashboard</span>
          </button>

          <button class="ca-nav-item" data-section="staff">
            <i data-lucide="users"></i>
            <span>Manage Staff</span>
          </button>

          <button class="ca-nav-item" data-section="branches">
            <i data-lucide="building-2"></i>
            <span>Manage Branches</span>
          </button>

          <button class="ca-nav-item" data-section="settings">
            <i data-lucide="settings"></i>
            <span>Clinic Settings</span>
          </button>
        </nav>

        <button class="ca-logout-btn" id="caLogoutBtn">
          <i data-lucide="log-out"></i>
          <span>Logout</span>
        </button>
      </aside>

      <main class="ca-main">
        <header class="ca-topbar">
          <div>
            <h3>Clinic Administration</h3>
            <p>Manage your clinic operations</p>
          </div>

          <div class="ca-user">
            <div class="ca-avatar">CA</div>
            <div>
              <strong>Clinic Admin</strong>
              <span>Administrator</span>
            </div>
          </div>
        </header>

        <!-- DASHBOARD -->
        <section id="caDashboardSection">
          <div class="ca-page">
            <div class="ca-page-header">
              <div>
                <h2>Dashboard</h2>
                <p>Welcome to your ClinicX administration dashboard.</p>
              </div>
            </div>

            <div class="ca-stats-grid">
              <div class="ca-stat-card">
                <div class="ca-stat-icon">
                  <i data-lucide="users"></i>
                </div>
                <h3>Total Staff</h3>
                <h2 id="caDashboardStaff">0</h2>
                <p>Registered staff members</p>
              </div>

              <div class="ca-stat-card">
                <div class="ca-stat-icon">
                  <i data-lucide="building-2"></i>
                </div>
                <h3>Total Branches</h3>
                <h2 id="caDashboardBranches">0</h2>
                <p>Registered clinic branches</p>
              </div>

              <div class="ca-stat-card">
                <div class="ca-stat-icon">
                  <i data-lucide="user-check"></i>
                </div>
                <h3>Active Staff</h3>
                <h2 id="caDashboardActive">0</h2>
                <p>Currently active members</p>
              </div>
            </div>

            <div class="ca-content-card">
              <div class="ca-table-header">
                <div>
                  <h3>Clinic Overview</h3>
                  <p>Manage your clinic from one place.</p>
                </div>
              </div>

              <p>
                Use the sidebar to manage your staff, branches and
                clinic information.
              </p>
            </div>
          </div>
        </section>

        <!-- BRANCHES -->
        <div id="caBranchesSection" hidden></div>

        <!-- STAFF -->
        <div id="caStaffSection" hidden></div>

        <!-- CLINIC SETTINGS -->
        <section id="caSettingsSection" hidden>
          <div class="ca-page">
            <div class="ca-page-header">
              <div>
                <h2>Clinic Settings</h2>
                <p>Update your clinic information and operating details.</p>
              </div>
            </div>

            <div class="ca-content-card">
              <form id="caSettingsForm">
                <div class="ca-form-grid">

                  <div class="ca-form-group">
                    <label for="caClinicName">Clinic Name</label>
                    <input type="text" id="caClinicName"
                      placeholder="Enter clinic name" required>
                  </div>

                  <div class="ca-form-group">
                    <label for="caRegistration">Registration Number</label>
                    <input type="text" id="caRegistration"
                      placeholder="Enter registration number">
                  </div>

                  <div class="ca-form-group">
                    <label for="caClinicEmail">Email Address</label>
                    <input type="email" id="caClinicEmail"
                      placeholder="Enter clinic email">
                  </div>

                  <div class="ca-form-group">
                    <label for="caClinicPhone">Contact Number</label>
                    <input type="tel" id="caClinicPhone"
                      placeholder="Enter contact number">
                  </div>

                  <div class="ca-form-group">
                    <label for="caClinicAddress">Clinic Address</label>
                    <input type="text" id="caClinicAddress"
                      placeholder="Enter clinic address">
                  </div>

                  <div class="ca-form-group">
                    <label for="caClinicCity">City</label>
                    <input type="text" id="caClinicCity"
                      placeholder="Enter city">
                  </div>

                  <div class="ca-form-group">
                    <label for="caOpeningTime">Opening Time</label>
                    <input type="time" id="caOpeningTime">
                  </div>

                  <div class="ca-form-group">
                    <label for="caClosingTime">Closing Time</label>
                    <input type="time" id="caClosingTime">
                  </div>

                  <div class="ca-form-group">
                    <label for="caWorkingDays">Working Days</label>
                    <input type="text" id="caWorkingDays"
                      placeholder="Monday - Saturday">
                  </div>

                </div>

                <div class="ca-modal-actions">
                  <button type="submit" class="ca-primary-btn">
                    <i data-lucide="save"></i>
                    Save Changes
                  </button>
                </div>

                <p id="caSettingsMessage"></p>
              </form>
            </div>
          </div>
        </section>
      </main>
    </div>
  `;

  const branchesContainer = layout.querySelector("#caBranchesSection");
  const staffContainer = layout.querySelector("#caStaffSection");
  const dashboardContainer = layout.querySelector("#caDashboardSection");
  const settingsContainer = layout.querySelector("#caSettingsSection");

  initBranchesPage(branchesContainer);
  initStaffPage(staffContainer);

  // Dashboard counts
  function updateDashboard() {
    const staffRows = staffContainer.querySelectorAll("tbody tr");
    const branchRows = branchesContainer.querySelectorAll("tbody tr");

    const staffCount = [...staffRows].filter(row =>
      row.querySelectorAll("td").length > 1
    ).length;

    const branchCount = [...branchRows].filter(row =>
      row.querySelectorAll("td").length > 1
    ).length;

    const activeCount = [...staffRows].filter(row =>
      row.textContent.toLowerCase().includes("active") &&
      !row.textContent.toLowerCase().includes("inactive")
    ).length;

    layout.querySelector("#caDashboardStaff").textContent = staffCount;
    layout.querySelector("#caDashboardBranches").textContent = branchCount;
    layout.querySelector("#caDashboardActive").textContent = activeCount;
  }

  updateDashboard();

  // Navigation
  const sections = {
    dashboard: dashboardContainer,
    staff: staffContainer,
    branches: branchesContainer,
    settings: settingsContainer
  };

  layout.querySelectorAll(".ca-nav-item").forEach(button => {
    button.addEventListener("click", () => {
      layout.querySelectorAll(".ca-nav-item").forEach(item => {
        item.classList.remove("active");
      });

      button.classList.add("active");

      Object.entries(sections).forEach(([name, section]) => {
        section.hidden = name !== button.dataset.section;
      });

      if (button.dataset.section === "dashboard") {
        updateDashboard();
      }
    });
  });

  // Clinic settings
  const settingsForm = layout.querySelector("#caSettingsForm");
  const settingsMessage = layout.querySelector("#caSettingsMessage");

  const settingFields = [
    "caClinicName",
    "caRegistration",
    "caClinicEmail",
    "caClinicPhone",
    "caClinicAddress",
    "caClinicCity",
    "caOpeningTime",
    "caClosingTime",
    "caWorkingDays"
  ];

  const savedSettings = JSON.parse(
    localStorage.getItem("clinicXSettings") || "{}"
  );

  settingFields.forEach(id => {
    layout.querySelector(`#${id}`).value = savedSettings[id] || "";
  });

  settingsForm.addEventListener("submit", event => {
    event.preventDefault();

    const settings = {};

    settingFields.forEach(id => {
      settings[id] = layout.querySelector(`#${id}`).value.trim();
    });

    localStorage.setItem("clinicXSettings", JSON.stringify(settings));

    settingsMessage.textContent = "Clinic settings saved successfully.";
    settingsMessage.style.color = "#16834a";
  });

  // Logout
  layout.querySelector("#caLogoutBtn").addEventListener("click", () => {
    layout.hidden = true;
    document.getElementById("loginLayout").hidden = false;
  });

  // Initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  layout.hidden = false;
}
