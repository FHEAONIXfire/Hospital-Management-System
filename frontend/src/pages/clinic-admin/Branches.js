
export function initBranchesPage(container, { onDataChange = () => {} } = {}) {
  let branches = [
    {
      id: 1,
      clinicName: "ClinicX Healthcare",
      name: "Main Branch",
      city: "Bangalore",
      timings: "9:00 AM - 6:00 PM"
    },
    {
      id: 2,
      clinicName: "ClinicX Healthcare",
      name: "Yelahanka Branch",
      city: "Bangalore",
      timings: "10:00 AM - 7:00 PM"
    },
    {
      id: 3,
      clinicName: "ClinicX Healthcare",
      name: "Jayanagar Branch",
      city: "Bangalore",
      timings: "9:00 AM - 5:00 PM"
    }
  ];

  container.innerHTML = `
    <div class="ca-page">

      <div class="ca-page-header">
        <div>
          <h1>Manage Branches</h1>
          <p>Manage and monitor your clinic branches.</p>
        </div>

        <button class="ca-primary-btn" id="caAddBranchBtn">
          + Add New Branch
        </button>
      </div>

      <div class="ca-stats-grid">
        <div class="ca-stat-card">
          <span>Total Branches</span>
          <h2 id="caTotalBranches">0</h2>
        </div>

        <div class="ca-stat-card">
          <span>Total Clinics</span>
          <h2 id="caTotalClinics">0</h2>
        </div>

        <div class="ca-stat-card">
          <span>Cities Covered</span>
          <h2 id="caTotalCities">0</h2>
        </div>
      </div>

      <div class="ca-content-card">

        <div class="ca-table-header">
          <div>
            <h2>Branch List</h2>
            <p>View and manage all your clinic branches.</p>
          </div>

          <input
            type="search"
            id="caBranchSearch"
            class="ca-search-input"
            placeholder="Search branches..."
          >
        </div>

        <div class="ca-table-wrapper">
          <table class="ca-table">
            <thead>
              <tr>
                <th>CLINIC NAME</th>
                <th>BRANCH NAME</th>
                <th>CITY</th>
                <th>BRANCH TIMINGS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody id="caBranchesTableBody"></tbody>
          </table>
        </div>

      </div>
    </div>

    <!-- Add / Edit Branch Modal -->
    <div class="ca-modal-overlay" id="caBranchModal" hidden>

      <div class="ca-modal" role="dialog" aria-modal="true">

        <div class="ca-modal-header">
          <div>
            <h2 id="caBranchModalTitle">Add New Branch</h2>
            <p>Enter the clinic branch details below.</p>
          </div>

          <button
            type="button"
            class="ca-modal-close"
            id="caCloseBranchModal"
          >
            &times;
          </button>
        </div>

        <form id="caBranchForm">

          <div class="ca-form-grid">

            <div class="ca-form-group">
              <label for="caClinicName">Clinic Name *</label>
              <input
                id="caClinicName"
                required
                placeholder="Enter clinic name"
              >
            </div>

            <div class="ca-form-group">
              <label for="caBranchName">Branch Name *</label>
              <input
                id="caBranchName"
                required
                placeholder="Enter branch name"
              >
            </div>

            <div class="ca-form-group">
              <label for="caBranchCity">City Name *</label>
              <input
                id="caBranchCity"
                required
                placeholder="Enter city name"
              >
            </div>

            <div class="ca-form-group">
              <label for="caBranchTimings">Branch Timings *</label>
              <input
                id="caBranchTimings"
                required
                placeholder="Example: 9:00 AM - 6:00 PM"
              >
            </div>

          </div>

          <div class="ca-modal-actions">

            <button
              type="button"
              class="ca-secondary-btn"
              id="caCancelBranch"
            >
              Cancel
            </button>

            <button
              type="submit"
              class="ca-primary-btn"
              id="caSaveBranch"
            >
              Save Branch
            </button>

          </div>

        </form>
      </div>
    </div>
  `;

  const tableBody = container.querySelector("#caBranchesTableBody");
  const modal = container.querySelector("#caBranchModal");
  const form = container.querySelector("#caBranchForm");
  const search = container.querySelector("#caBranchSearch");

  let editingId = null;

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function updateStats() {
    container.querySelector("#caTotalBranches").textContent =
      branches.length;

    container.querySelector("#caTotalClinics").textContent =
      new Set(branches.map(branch => branch.clinicName.toLowerCase())).size;

    container.querySelector("#caTotalCities").textContent =
      new Set(branches.map(branch => branch.city.toLowerCase())).size;
  }

  function renderBranches(searchTerm = "") {
    const filtered = branches.filter(branch =>
      Object.values(branch).some(value =>
        String(value).toLowerCase().includes(searchTerm.toLowerCase())
      )
    );

    tableBody.innerHTML = filtered.length
      ? filtered.map(branch => `
        <tr>
          <td>
            <strong>${escapeHTML(branch.clinicName)}</strong>
          </td>

          <td>${escapeHTML(branch.name)}</td>

          <td>${escapeHTML(branch.city)}</td>

          <td>${escapeHTML(branch.timings)}</td>

          <td>
            <div class="ca-action-buttons">

              <button
                type="button"
                data-action="edit"
                data-id="${branch.id}"
              >
                Edit
              </button>

              <button
                type="button"
                data-action="delete"
                data-id="${branch.id}"
              >
                Delete
              </button>

            </div>
          </td>
        </tr>
      `).join("")
      : `
        <tr>
          <td colspan="5" class="ca-empty-state">
            No branches found.
          </td>
        </tr>
      `;

    updateStats();
  }

  function openModal(branch = null) {
    form.reset();

    editingId = branch ? branch.id : null;

    container.querySelector("#caBranchModalTitle").textContent =
      branch ? "Edit Branch" : "Add New Branch";

    container.querySelector("#caSaveBranch").textContent =
      branch ? "Update Branch" : "Save Branch";

    if (branch) {
      container.querySelector("#caClinicName").value =
        branch.clinicName;

      container.querySelector("#caBranchName").value =
        branch.name;

      container.querySelector("#caBranchCity").value =
        branch.city;

      container.querySelector("#caBranchTimings").value =
        branch.timings;
    }

    modal.hidden = false;
  }

  function closeModal() {
    modal.hidden = true;
    form.reset();
    editingId = null;
  }

  container.querySelector("#caAddBranchBtn")
    .addEventListener("click", () => openModal());

  container.querySelector("#caCloseBranchModal")
    .addEventListener("click", closeModal);

  container.querySelector("#caCancelBranch")
    .addEventListener("click", closeModal);

  search.addEventListener("input", () => {
    renderBranches(search.value);
  });

  form.addEventListener("submit", event => {
    event.preventDefault();

    const action = editingId === null ? "Added" : "Updated";
    const branchData = {
      clinicName: container.querySelector("#caClinicName").value.trim(),
      name: container.querySelector("#caBranchName").value.trim(),
      city: container.querySelector("#caBranchCity").value.trim(),
      timings: container.querySelector("#caBranchTimings").value.trim()
    };

    if (editingId !== null) {
      branches = branches.map(branch =>
        branch.id === editingId
          ? { ...branch, ...branchData }
          : branch
      );
    } else {
      branches.push({
        id: Date.now(),
        ...branchData
      });
    }

    closeModal();
    renderBranches(search.value);
    onDataChange({
      action,
      entity: "branch",
      name: branchData.name
    });
  });

  tableBody.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);
    const branch = branches.find(item => item.id === id);

    if (!branch) return;

    if (button.dataset.action === "edit") {
      openModal(branch);
    }

    if (button.dataset.action === "delete") {
      if (confirm(`Delete ${branch.name}?`)) {
        branches = branches.filter(item => item.id !== id);
        renderBranches(search.value);
        onDataChange({
          action: "Deleted",
          entity: "branch",
          name: branch.name
        });
      }
    }
  });

  renderBranches();

  return {
    getBranches: () => branches.map(branch => ({ ...branch }))
  };
}
