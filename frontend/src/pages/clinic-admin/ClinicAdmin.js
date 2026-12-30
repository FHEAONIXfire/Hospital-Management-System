
import { doctorText, escapeHtml, formatINR } from "../../components/StatusBadge.js";
import { EXTRA_DOCTOR_PRICE, PLANS } from "../../scripts/demo-data.js";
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
                  <i data-lucide="stethoscope"></i>
                </div>
                <h3>Total Doctors</h3>
                <h2 id="caDashboardDoctors">0</h2>
                <p>Registered doctors</p>
              </div>

              <div class="ca-stat-card">
                <div class="ca-stat-icon">
                  <i data-lucide="concierge-bell"></i>
                </div>
                <h3>Total Receptionists</h3>
                <h2 id="caDashboardReceptionists">0</h2>
                <p>Registered receptionists</p>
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

              <div class="ca-stat-card">
                <div class="ca-stat-icon">
                  <i data-lucide="user-minus"></i>
                </div>
                <h3>Inactive Staff</h3>
                <h2 id="caDashboardInactive">0</h2>
                <p>Currently inactive members</p>
              </div>
            </div>

            <div class="ca-dashboard-grid">
              <section class="ca-content-card">
                <div class="ca-table-header">
                  <div>
                    <h2>Clinic Overview</h2>
                    <p>Clinic profile and current staff and branch totals.</p>
                  </div>
                </div>

                <div class="ca-dashboard-overview-body">
                  <h3 id="caOverviewClinicName">Not provided</h3>
                  <div class="ca-overview-counts">
                    <div class="ca-overview-count">
                      <span>Total Branches</span>
                      <strong id="caOverviewBranches">0</strong>
                    </div>
                    <div class="ca-overview-count">
                      <span>Total Staff</span>
                      <strong id="caOverviewStaff">0</strong>
                    </div>
                  </div>
                  <div class="ca-clinic-details" id="caClinicDetails"></div>
                </div>
              </section>

              <section class="ca-content-card">
                <div class="ca-table-header">
                  <div>
                    <h2>Quick Actions</h2>
                    <p>Go directly to common clinic tasks.</p>
                  </div>
                </div>
                <div class="ca-dashboard-actions">
                  <button type="button" class="ca-quick-action-btn" data-dashboard-action="add-staff">
                    <i data-lucide="user-plus"></i>
                    <span>Add Staff</span>
                  </button>
                  <button type="button" class="ca-quick-action-btn" data-dashboard-action="staff">
                    <i data-lucide="users"></i>
                    <span>Manage Staff</span>
                  </button>
                  <button type="button" class="ca-quick-action-btn" data-dashboard-action="branches">
                    <i data-lucide="building-2"></i>
                    <span>Manage Branches</span>
                  </button>
                  <button type="button" class="ca-quick-action-btn" data-dashboard-action="settings">
                    <i data-lucide="settings"></i>
                    <span>Clinic Settings</span>
                  </button>
                </div>
              </section>
            </div>

            <section class="ca-content-card ca-dashboard-activity-card">
              <div class="ca-table-header">
                <div>
                  <h2>Recent Activity</h2>
                  <p>Recent staff and branch changes made during this session.</p>
                </div>
              </div>
              <div class="ca-activity-list" id="caDashboardActivity" aria-live="polite"></div>
            </section>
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

            <section class="ca-content-card ca-subscription-card"
              aria-labelledby="caSubscriptionHeading">
              <div class="ca-subscription-header">
                <div>
                  <h3 id="caSubscriptionHeading">Subscription Plan</h3>
                  <p>Review the subscription information available for this clinic.</p>
                </div>
                <span class="ca-subscription-demo-label">Frontend demo</span>
              </div>

              <div class="ca-subscription-body">
                <div class="ca-subscription-facts">
                  <div class="ca-subscription-fact">
                    <span>Current subscription plan</span>
                    <strong id="caSubscriptionPlanName">Not provided</strong>
                  </div>
                  <div class="ca-subscription-fact">
                    <span>Subscription status</span>
                    <strong id="caSubscriptionStatus">Not available</strong>
                  </div>
                  <div class="ca-subscription-fact">
                    <span>Billing cycle</span>
                    <strong id="caSubscriptionBillingCycle">Not provided</strong>
                  </div>
                  <div class="ca-subscription-fact">
                    <span>Renewal / expiry date</span>
                    <strong id="caSubscriptionRenewal">Not provided</strong>
                  </div>
                </div>

                <div class="ca-subscription-features">
                  <h4>Current plan features</h4>
                  <div id="caSubscriptionFeatures">
                    <p>No Clinic Admin subscription record is available in this demo.</p>
                  </div>
                </div>
              </div>

              <div class="ca-subscription-footer">
                <p>Plan selection is a frontend preview only. No payment is processed.</p>
                <button type="button" class="ca-primary-btn"
                  id="caOpenUpgradeModal">Upgrade Subscription</button>
              </div>
            </section>
          </div>
        </section>

        <div class="ca-modal-overlay ca-subscription-overlay"
          id="caUpgradeModal" hidden>
          <div class="ca-modal ca-subscription-modal"
            role="dialog" aria-modal="true"
            aria-labelledby="caUpgradeModalTitle">
            <div class="ca-modal-header">
              <div>
                <h2 id="caUpgradeModalTitle">Choose a subscription plan</h2>
                <p>Compare the available ClinicX demo plans.</p>
              </div>
              <button type="button" class="ca-modal-close"
                id="caCloseUpgradeModal" aria-label="Close upgrade plans">×</button>
            </div>

            <p class="ca-upgrade-demo-note">
              These are the existing registration demo prices. No payment or real subscription change will occur.
              <span>Current plan: <strong id="caUpgradeCurrentPlan">Not provided</strong></span>
            </p>

            <div class="ca-sub-plan-grid" id="caUpgradePlanList"></div>

            <div class="ca-upgrade-confirmation" id="caUpgradeConfirmation" hidden>
              <h3>Confirm demo plan selection</h3>
              <p id="caUpgradeConfirmationCopy"></p>
              <div class="ca-upgrade-confirmation-actions">
                <button type="button" class="ca-secondary-btn"
                  id="caBackToUpgradePlans">Back to plans</button>
                <button type="button" class="ca-primary-btn"
                  id="caConfirmUpgrade">Confirm demo selection</button>
              </div>
            </div>

            <p class="ca-upgrade-success" id="caUpgradeSuccess"
              aria-live="polite" tabindex="-1" hidden></p>

            <div class="ca-modal-actions ca-upgrade-modal-actions">
              <button type="button" class="ca-secondary-btn"
                id="caCloseUpgradeFooter">Close</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  `;

  const branchesContainer = layout.querySelector("#caBranchesSection");
  const staffContainer = layout.querySelector("#caStaffSection");
  const dashboardContainer = layout.querySelector("#caDashboardSection");
  const settingsContainer = layout.querySelector("#caSettingsSection");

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

  const recentActivities = [];
  let branchesPage;
  let staffPage;
  let demoSubscriptionPlanKey = null;
  let pendingSubscriptionPlanKey = null;

  function getUniqueValue(values) {
    const uniqueValues = [...new Set(
      values.map(value => String(value ?? "").trim()).filter(Boolean)
    )];

    return uniqueValues.length === 1 ? uniqueValues[0] : "";
  }

  function renderSubscriptionOverview() {
    const plan = demoSubscriptionPlanKey
      ? PLANS[demoSubscriptionPlanKey]
      : null;

    layout.querySelector("#caSubscriptionPlanName").textContent =
      plan ? `${plan.name} (demo selection)` : "Not provided";
    layout.querySelector("#caSubscriptionStatus").textContent =
      plan ? "Demo preview — not active" : "Not available";
    layout.querySelector("#caSubscriptionBillingCycle").textContent =
      plan ? plan.duration : "Not provided";
    layout.querySelector("#caSubscriptionRenewal").textContent =
      plan ? "Not available in demo" : "Not provided";

    const features = layout.querySelector("#caSubscriptionFeatures");
    features.replaceChildren();

    if (!plan) {
      const emptyState = document.createElement("p");
      emptyState.textContent =
        "No Clinic Admin subscription record is available in this demo.";
      features.appendChild(emptyState);
      return;
    }

    const featureList = document.createElement("ul");
    [
      `${doctorText(plan.includedDoctors)} included`,
      `Additional doctors: ${formatINR(EXTRA_DOCTOR_PRICE)} each`
    ].forEach(feature => {
      const item = document.createElement("li");
      item.textContent = feature;
      featureList.appendChild(item);
    });
    features.appendChild(featureList);
  }

  function renderUpgradePlanCards() {
    const planList = layout.querySelector("#caUpgradePlanList");
    const currentPlan = demoSubscriptionPlanKey
      ? PLANS[demoSubscriptionPlanKey]
      : null;

    layout.querySelector("#caUpgradeCurrentPlan").textContent =
      currentPlan ? `${currentPlan.name} (demo selection; not active)` : "Not provided";

    planList.innerHTML = Object.entries(PLANS).map(([key, plan]) => {
      const isCurrentDemoPlan = key === demoSubscriptionPlanKey;

      return `
        <article class="ca-sub-plan-card${isCurrentDemoPlan ? " is-current" : ""}">
          <div class="ca-sub-plan-heading">
            <h3>${escapeHtml(plan.name)}</h3>
            ${isCurrentDemoPlan
              ? '<span class="ca-sub-plan-current">Demo selection</span>'
              : ""}
          </div>
          <p class="ca-sub-plan-price">
            <strong>${escapeHtml(formatINR(plan.price))}</strong>
            <span>/ ${escapeHtml(plan.duration)}</span>
          </p>
          <ul>
            <li>${escapeHtml(doctorText(plan.includedDoctors))} included</li>
            <li>Additional doctors: ${escapeHtml(formatINR(EXTRA_DOCTOR_PRICE))} each</li>
          </ul>
          <button type="button" class="ca-sub-plan-select"
            data-upgrade-plan="${escapeHtml(key)}"
            ${isCurrentDemoPlan ? "disabled" : ""}>
            ${isCurrentDemoPlan ? "Demo selection (not active)" : "Choose plan"}
          </button>
        </article>
      `;
    }).join("");
  }

  function renderRecentActivity() {
    const activityList = layout.querySelector("#caDashboardActivity");
    activityList.replaceChildren();

    if (recentActivities.length === 0) {
      const emptyState = document.createElement("p");
      emptyState.className = "ca-empty-state";
      emptyState.textContent = "No staff or branch activity yet.";
      activityList.appendChild(emptyState);
      return;
    }

    recentActivities.forEach(activity => {
      const item = document.createElement("div");
      item.className = "ca-activity-item";

      const info = document.createElement("div");
      info.className = "ca-activity-info";

      const description = document.createElement("strong");
      description.textContent =
        `${activity.action} ${activity.entity}: ${activity.name}`;

      const timestamp = document.createElement("span");
      timestamp.textContent = activity.timestamp;

      info.append(description, timestamp);
      item.appendChild(info);
      activityList.appendChild(item);
    });
  }

  function updateDashboard() {
    if (!branchesPage || !staffPage) {
      return;
    }

    const staff = staffPage.getStaff();
    const branches = branchesPage.getBranches();
    const activeStaff = staff.filter(person => person.status === "Active").length;
    const inactiveStaff = staff.filter(person => person.status === "Inactive").length;
    const doctors = staff.filter(person => person.role === "Doctor").length;
    const receptionists = staff.filter(person => person.role === "Receptionist").length;

    layout.querySelector("#caDashboardStaff").textContent = staff.length;
    layout.querySelector("#caDashboardDoctors").textContent = doctors;
    layout.querySelector("#caDashboardReceptionists").textContent = receptionists;
    layout.querySelector("#caDashboardBranches").textContent = branches.length;
    layout.querySelector("#caDashboardActive").textContent = activeStaff;
    layout.querySelector("#caDashboardInactive").textContent = inactiveStaff;
    layout.querySelector("#caOverviewBranches").textContent = branches.length;
    layout.querySelector("#caOverviewStaff").textContent = staff.length;

    const settingValue = id =>
      layout.querySelector(`#${id}`).value.trim();
    const clinicName =
      settingValue("caClinicName") ||
      getUniqueValue(branches.map(branch => branch.clinicName));
    layout.querySelector("#caOverviewClinicName").textContent =
      clinicName || "Not provided";

    const clinicDetails = [
      {
        label: "Registration Number",
        value: settingValue("caRegistration")
      },
      {
        label: "Email Address",
        value: settingValue("caClinicEmail")
      },
      {
        label: "Contact Number",
        value: settingValue("caClinicPhone")
      },
      {
        label: "Clinic Address",
        value: settingValue("caClinicAddress")
      },
      {
        label: "City",
        value: settingValue("caClinicCity") ||
          getUniqueValue(branches.map(branch => branch.city))
      },
      {
        label: "Opening Time",
        value: settingValue("caOpeningTime")
      },
      {
        label: "Closing Time",
        value: settingValue("caClosingTime")
      },
      {
        label: "Working Days",
        value: settingValue("caWorkingDays")
      }
    ].filter(detail => detail.value);

    const detailsContainer = layout.querySelector("#caClinicDetails");
    detailsContainer.replaceChildren();

    if (clinicDetails.length === 0) {
      const emptyState = document.createElement("p");
      emptyState.className = "ca-overview-empty";
      emptyState.textContent = "No additional clinic information is available.";
      detailsContainer.appendChild(emptyState);
    } else {
      clinicDetails.forEach(detail => {
        const item = document.createElement("div");
        item.className = "ca-overview-detail";

        const label = document.createElement("span");
        label.textContent = detail.label;

        const value = document.createElement("strong");
        value.textContent = detail.value;

        item.append(label, value);
        detailsContainer.appendChild(item);
      });
    }

    renderRecentActivity();
  }

  function handleDataChange(activity) {
    if (activity) {
      recentActivities.unshift({
        ...activity,
        timestamp: new Date().toLocaleString()
      });
      recentActivities.splice(6);
    }

    updateDashboard();
  }

  branchesPage = initBranchesPage(branchesContainer, {
    onDataChange: handleDataChange
  });
  staffPage = initStaffPage(staffContainer, {
    onDataChange: handleDataChange,
    getBranches: () => branchesPage.getBranches()
  });
  updateDashboard();
  renderSubscriptionOverview();

  // Navigation
  const sections = {
    dashboard: dashboardContainer,
    staff: staffContainer,
    branches: branchesContainer,
    settings: settingsContainer
  };

  function showSection(sectionName) {
    layout.querySelectorAll(".ca-nav-item").forEach(item => {
      item.classList.toggle("active", item.dataset.section === sectionName);
    });

    Object.entries(sections).forEach(([name, section]) => {
      section.hidden = name !== sectionName;
    });

    if (sectionName === "dashboard") {
      updateDashboard();
    } else if (sectionName === "staff") {
      staffPage.refresh();
    }
  }

  layout.querySelectorAll(".ca-nav-item").forEach(button => {
    button.addEventListener("click", () => {
      showSection(button.dataset.section);
    });
  });

  layout.querySelectorAll("[data-dashboard-action]").forEach(button => {
    button.addEventListener("click", () => {
      const action = button.dataset.dashboardAction;

      if (action === "add-staff") {
        showSection("staff");
        staffPage.openAddStaff();
        return;
      }

      showSection(action);
    });
  });

  // Clinic settings
  const settingsForm = layout.querySelector("#caSettingsForm");
  const settingsMessage = layout.querySelector("#caSettingsMessage");

  settingsForm.addEventListener("submit", event => {
    event.preventDefault();

    const settings = {};

    settingFields.forEach(id => {
      settings[id] = layout.querySelector(`#${id}`).value.trim();
    });

    localStorage.setItem("clinicXSettings", JSON.stringify(settings));

    settingsMessage.textContent = "Clinic settings saved successfully.";
    settingsMessage.style.color = "#16834a";
    updateDashboard();
  });

  const upgradeModal = layout.querySelector("#caUpgradeModal");
  const upgradePlanList = layout.querySelector("#caUpgradePlanList");
  const upgradeConfirmation = layout.querySelector("#caUpgradeConfirmation");
  const upgradeSuccess = layout.querySelector("#caUpgradeSuccess");
  const upgradeOpenButton = layout.querySelector("#caOpenUpgradeModal");

  function closeUpgradeModal() {
    upgradeModal.hidden = true;
    pendingSubscriptionPlanKey = null;
    upgradeConfirmation.hidden = true;
    upgradePlanList.hidden = false;
    upgradeSuccess.hidden = true;
    upgradeOpenButton.focus();
  }

  upgradeOpenButton.addEventListener("click", () => {
    pendingSubscriptionPlanKey = null;
    upgradeConfirmation.hidden = true;
    upgradePlanList.hidden = false;
    upgradeSuccess.textContent = "";
    upgradeSuccess.hidden = true;
    renderUpgradePlanCards();
    upgradeModal.hidden = false;
    upgradePlanList.querySelector("[data-upgrade-plan]:not(:disabled)")?.focus();
  });

  layout.querySelector("#caCloseUpgradeModal")
    .addEventListener("click", closeUpgradeModal);
  layout.querySelector("#caCloseUpgradeFooter")
    .addEventListener("click", closeUpgradeModal);

  upgradeModal.addEventListener("click", event => {
    if (event.target === upgradeModal) closeUpgradeModal();
  });

  layout.addEventListener("keydown", event => {
    if (event.key === "Escape" && !upgradeModal.hidden) {
      closeUpgradeModal();
    }
  });

  upgradePlanList.addEventListener("click", event => {
    const button = event.target.closest("[data-upgrade-plan]");
    if (!button || button.disabled) return;

    pendingSubscriptionPlanKey = button.dataset.upgradePlan;
    const plan = PLANS[pendingSubscriptionPlanKey];
    layout.querySelector("#caUpgradeConfirmationCopy").textContent =
      `Select ${plan.name} at ${formatINR(plan.price)} for ${plan.duration} in this frontend demo? This will not activate a subscription or process a payment.`;
    upgradePlanList.hidden = true;
    upgradeSuccess.hidden = true;
    upgradeConfirmation.hidden = false;
    layout.querySelector("#caConfirmUpgrade").focus();
  });

  layout.querySelector("#caBackToUpgradePlans")
    .addEventListener("click", () => {
      pendingSubscriptionPlanKey = null;
      upgradeConfirmation.hidden = true;
      upgradePlanList.hidden = false;
      upgradePlanList.querySelector("[data-upgrade-plan]:not(:disabled)")?.focus();
    });

  layout.querySelector("#caConfirmUpgrade")
    .addEventListener("click", () => {
      if (!pendingSubscriptionPlanKey) return;

      const selectedPlan = PLANS[pendingSubscriptionPlanKey];
      demoSubscriptionPlanKey = pendingSubscriptionPlanKey;
      pendingSubscriptionPlanKey = null;
      upgradeConfirmation.hidden = true;
      upgradePlanList.hidden = false;
      renderSubscriptionOverview();
      renderUpgradePlanCards();

      upgradeSuccess.textContent =
        `${selectedPlan.name} is selected for this frontend demo preview. No payment or real subscription change occurred.`;
      upgradeSuccess.hidden = false;
      upgradeSuccess.focus();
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
