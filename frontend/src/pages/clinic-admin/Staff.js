
export function initStaffPage(
  container,
  { onDataChange = () => {}, getBranches = () => [] } = {}
) {
  let staff = [
    {
      id: 1,
      name: "Dr. Rahul Sharma",
      role: "Doctor",
      department: "Cardiology",
      phone: "9876543210",
      email: "rahul@clinicx.com",
      branch: "Main Branch",
      status: "Active",
      certificate: null
    },
    {
      id: 2,
      name: "Priya Nair",
      role: "Receptionist",
      department: "Front Office",
      phone: "9876543211",
      email: "priya@clinicx.com",
      branch: "North Branch",
      status: "Active",
      certificate: null
    },
    {
      id: 3,
      name: "Dr. Amit Kumar",
      role: "Doctor",
      department: "General Medicine",
      phone: "9876543212",
      email: "amit@clinicx.com",
      branch: "South Branch",
      status: "Inactive",
      certificate: null
    }
  ];

  let editingId = null;
  let selectedDetailsId = null;
  let detailCertificateUrl = null;

  container.innerHTML = `
    <div class="ca-page">
      <div class="ca-page-header">
        <div>
          <h1>Manage Staff</h1>
          <p>Manage your clinic staff members and their details.</p>
        </div>
        <button class="ca-primary-btn" id="caAddStaff">
          + Add Staff Member
        </button>
      </div>

      <div class="ca-stats-grid">
        <div class="ca-stat-card">
          <span>Total Staff</span>
          <h2 id="caTotalStaff">0</h2>
        </div>
        <div class="ca-stat-card">
          <span>Active Staff</span>
          <h2 id="caActiveStaff">0</h2>
        </div>
        <div class="ca-stat-card">
          <span>Inactive Staff</span>
          <h2 id="caInactiveStaff">0</h2>
        </div>
      </div>

      <div class="ca-table-card">
        <div class="ca-table-toolbar">
          <input
            type="search"
            id="caStaffSearch"
            placeholder="Search staff members..."
          >

          <select id="caRoleFilter">
            <option value="">All Roles</option>
            <option value="Doctor">Doctor</option>
            <option value="Receptionist">Receptionist</option>
            <option value="Nurse">Nurse</option>
            <option value="Admin">Admin</option>
          </select>

          <select id="caStaffStatusFilter">
            <option value="">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <div class="ca-table-wrapper">
          <table class="ca-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Designation</th>
                <th>View Info</th>
                <th>Assign Branch</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody id="caStaffTableBody"></tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Add / Edit Staff Modal -->
    <div class="ca-modal-overlay" id="caStaffModal" hidden>
      <div class="ca-modal">
        <div class="ca-modal-header">
          <div>
            <h2 id="caStaffModalTitle">Add Staff Member</h2>
            <p>Enter the staff member details below.</p>
          </div>
          <button type="button" class="ca-modal-close"
            id="caCloseStaffModal">×</button>
        </div>

        <form id="caStaffForm">
          <div class="ca-form-grid">

            <label>
              Full Name *
              <input name="name" required
                placeholder="Enter full name">
            </label>

            <label>
              Role *
              <select name="role" required>
                <option value="">Select role</option>
                <option>Doctor</option>
                <option>Receptionist</option>
                <option>Nurse</option>
                <option>Admin</option>
              </select>
            </label>

            <label>
              Department *
              <input name="department" required
                placeholder="Enter department">
            </label>

            <label>
              Contact Number *
              <input name="phone" required maxlength="10"
                pattern="[0-9]{10}"
                placeholder="Enter 10-digit number">
            </label>

            <label>
              Email Address *
              <input name="email" type="email" required
                placeholder="Enter email address">
            </label>

            <label>
              Branch Name *
              <select name="branch" required></select>
            </label>

            <label>
              Status
              <select name="status">
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </label>

            <label class="ca-certificate-field">
              Upload Certificate
              <input
                type="file"
                name="certificate"
                accept=".pdf,.jpg,.jpeg,.png"
              >
              <small>Accepted formats: PDF, JPG, JPEG, PNG</small>
              <small id="caExistingCertificate"></small>
            </label>

          </div>

          <div class="ca-modal-actions">
            <button type="button" class="ca-secondary-btn"
              id="caCancelStaff">Cancel</button>

            <button type="submit" class="ca-primary-btn"
              id="caSaveStaff">Save Staff Member</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Staff Details -->
    <div class="ca-modal-overlay" id="caStaffDetailOverlay" hidden>
      <div class="ca-modal ca-staff-detail-modal"
        role="dialog" aria-modal="true" aria-labelledby="caStaffDetailTitle">
        <div class="ca-modal-header">
          <div>
            <h2 id="caStaffDetailTitle">Staff Details</h2>
            <p>Current staff information and assignment.</p>
          </div>
          <button type="button" class="ca-modal-close"
            id="caCloseStaffDetail" aria-label="Close staff details">×</button>
        </div>
        <div id="caStaffDetailContent"></div>
      </div>
    </div>
  `;

  const $ = (selector) => container.querySelector(selector);

  function getBranchNames() {
    return [...new Set(
      getBranches()
        .map(branch => String(branch.name ?? "").trim())
        .filter(Boolean)
    )];
  }

  function getBranchOptions(currentBranch = "", includePlaceholder = false) {
    const branchNames = getBranchNames();
    const current = String(currentBranch ?? "").trim();
    const options = [];

    if (includePlaceholder) {
      options.push('<option value="">Select branch</option>');
    }

    if (current && !branchNames.includes(current)) {
      options.push(
        `<option value="${escapeHTML(current)}" selected>${escapeHTML(current)} (current assignment)</option>`
      );
    }

    branchNames.forEach(branchName => {
      options.push(
        `<option value="${escapeHTML(branchName)}"${branchName === current ? " selected" : ""}>${escapeHTML(branchName)}</option>`
      );
    });

    return options.join("");
  }

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function renderStaff() {
    $("#caTotalStaff").textContent = staff.length;

    $("#caActiveStaff").textContent =
      staff.filter(person => person.status === "Active").length;

    $("#caInactiveStaff").textContent =
      staff.filter(person => person.status === "Inactive").length;

    const search = $("#caStaffSearch").value.toLowerCase();
    const role = $("#caRoleFilter").value;
    const status = $("#caStaffStatusFilter").value;

    const filtered = staff.filter(person => {
      const matchesSearch =
        `${person.name} ${person.role} ${person.email} ${person.phone} ${person.department} ${person.branch}`
          .toLowerCase().includes(search);

      return matchesSearch &&
        (!role || person.role === role) &&
        (!status || person.status === status);
    });

    $("#caStaffTableBody").innerHTML = filtered.length
      ? filtered.map(person => `
        <tr>
          <td>
            <strong>${escapeHTML(person.name)}</strong>
          </td>

          <td>${escapeHTML(person.role)}</td>

          <td>
            <button type="button" class="ca-view-info-btn"
              data-view="${person.id}">View Info</button>
          </td>

          <td>
            <select class="ca-branch-select" data-branch-id="${person.id}"
              aria-label="Assign branch to ${escapeHTML(person.name)}">
              ${getBranchOptions(person.branch)}
            </select>
          </td>

          <td>
            <button type="button"
              class="ca-status-toggle ${person.status === "Active" ? "is-active" : "is-inactive"}"
              role="switch"
              aria-checked="${person.status === "Active"}"
              aria-label="Update status for ${escapeHTML(person.name)}"
              data-status-id="${person.id}">
              <span class="ca-status-toggle-track" aria-hidden="true">
                <span></span>
              </span>
              <span>${escapeHTML(person.status)}</span>
            </button>
          </td>
        </tr>
      `).join("")
      : `<tr>
          <td colspan="5" class="ca-empty-state">
            No staff members found.
          </td>
        </tr>`;
  }

  function openModal(person = null) {
    editingId = person ? person.id : null;

    $("#caStaffModalTitle").textContent =
      person ? "Edit Staff Member" : "Add Staff Member";

    $("#caSaveStaff").textContent =
      person ? "Update Staff Member" : "Save Staff Member";

    const form = $("#caStaffForm");
    form.reset();
    form.elements.branch.innerHTML =
      getBranchOptions(person?.branch || "", true);

    if (person) {
      Object.keys(person).forEach(key => {
        if (key !== "certificate" && form.elements[key]) {
          form.elements[key].value = person[key];
        }
      });
    }

    $("#caExistingCertificate").textContent =
      person?.certificate
        ? `Current certificate: ${person.certificate.name}`
        : "";

    $("#caStaffModal").hidden = false;
  }

  function closeModal() {
    $("#caStaffModal").hidden = true;
    $("#caStaffForm").reset();
    $("#caExistingCertificate").textContent = "";
    editingId = null;
  }

  function closeDetails() {
    $("#caStaffDetailOverlay").hidden = true;
    selectedDetailsId = null;

    if (detailCertificateUrl) {
      URL.revokeObjectURL(detailCertificateUrl);
      detailCertificateUrl = null;
    }
  }

  function showDetails(person) {
    closeDetails();
    selectedDetailsId = person.id;

    let certificateHTML = "<strong>No certificate uploaded</strong>";
    if (
      person.certificate &&
      typeof Blob !== "undefined" &&
      person.certificate instanceof Blob &&
      typeof URL.createObjectURL === "function"
    ) {
      detailCertificateUrl = URL.createObjectURL(person.certificate);
      certificateHTML = `
        <strong>${escapeHTML(person.certificate.name || "Certificate")}</strong>
        <a href="${detailCertificateUrl}" target="_blank" rel="noopener noreferrer">
          View certificate
        </a>
      `;
    }

    const detailValue = value =>
      escapeHTML(value || "Not provided");

    $("#caStaffDetailContent").innerHTML = `
      <div class="ca-staff-detail-summary">
        <div class="ca-staff-detail-avatar">
          ${escapeHTML(person.name.charAt(0).toUpperCase())}
        </div>
        <div class="ca-staff-detail-identity">
          <h3>${escapeHTML(person.name)}</h3>
          <p>${detailValue(person.role)}</p>
        </div>
        <span class="ca-status ${person.status === "Active" ? "active" : "inactive"}">
          ${escapeHTML(person.status)}
        </span>
      </div>

      <div class="ca-staff-detail-grid">
        <div class="ca-staff-detail-item">
          <span>Specialization</span>
          <strong>${detailValue(person.specialization || person.department)}</strong>
        </div>
        <div class="ca-staff-detail-item">
          <span>Phone number</span>
          <strong>${detailValue(person.phone)}</strong>
        </div>
        <div class="ca-staff-detail-item">
          <span>Email</span>
          <strong>${detailValue(person.email)}</strong>
        </div>
        <div class="ca-staff-detail-item">
          <span>Qualification</span>
          <strong>${detailValue(person.qualification)}</strong>
        </div>
        <div class="ca-staff-detail-item">
          <span>Assigned branch</span>
          <strong>${detailValue(person.branch)}</strong>
        </div>
        <div class="ca-staff-detail-item">
          <span>Employment status</span>
          <strong>${detailValue(person.status)}</strong>
        </div>
        <div class="ca-staff-detail-item ca-staff-detail-wide">
          <span>Certificate</span>
          ${certificateHTML}
        </div>
      </div>

      <div class="ca-modal-actions ca-staff-detail-actions">
        <button type="button" class="ca-secondary-btn"
          data-detail-action="edit">Edit Staff</button>
        <button type="button" class="ca-detail-delete-btn"
          data-detail-action="delete">Delete Staff</button>
      </div>
    `;

    $("#caStaffDetailOverlay").hidden = false;
  }

  $("#caAddStaff").addEventListener("click", () => openModal());

  $("#caCloseStaffModal").addEventListener("click", closeModal);
  $("#caCancelStaff").addEventListener("click", closeModal);

  $("#caCloseStaffDetail").addEventListener("click", closeDetails);
  $("#caStaffDetailOverlay").addEventListener("click", event => {
    if (event.target === $("#caStaffDetailOverlay")) closeDetails();
  });

  $("#caStaffSearch").addEventListener("input", renderStaff);
  $("#caRoleFilter").addEventListener("change", renderStaff);
  $("#caStaffStatusFilter").addEventListener("change", renderStaff);

  $("#caStaffForm").addEventListener("submit", event => {
    event.preventDefault();

    const action = editingId === null ? "Added" : "Updated";
    const formData = new FormData(event.currentTarget);

    const existingPerson = editingId
      ? staff.find(item => item.id === editingId)
      : null;

    const selectedFile = formData.get("certificate");

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png"
    ];

    if (selectedFile && selectedFile.size > 0) {
      if (!allowedTypes.includes(selectedFile.type)) {
        alert("Please upload a PDF, JPG, JPEG or PNG certificate.");
        return;
      }
    }

    const person = {
      name: formData.get("name"),
      role: formData.get("role"),
      department: formData.get("department"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      branch: formData.get("branch"),
      status: formData.get("status"),
      certificate:
        selectedFile && selectedFile.size > 0
          ? selectedFile
          : existingPerson?.certificate || null
    };

    if (editingId) {
      staff = staff.map(item =>
        item.id === editingId
          ? { ...item, ...person }
          : item
      );
    } else {
      staff.push({
        id: Date.now(),
        ...person
      });
    }

    closeModal();
    renderStaff();
    onDataChange({
      action,
      entity: "staff member",
      name: person.name
    });
  });

  $("#caStaffTableBody").addEventListener("change", event => {
    const select = event.target.closest("select[data-branch-id]");
    if (!select) return;

    const person = staff.find(item => item.id === Number(select.dataset.branchId));
    if (!person || select.value === person.branch) return;

    person.branch = select.value;
    renderStaff();
    onDataChange({
      action: "Assigned branch to",
      entity: "staff member",
      name: `${person.name} (${person.branch})`
    });
  });

  $("#caStaffTableBody").addEventListener("click", event => {
    const statusButton = event.target.closest("button[data-status-id]");
    if (statusButton) {
      const person = staff.find(
        item => item.id === Number(statusButton.dataset.statusId)
      );
      if (!person) return;

      person.status = person.status === "Active" ? "Inactive" : "Active";
      renderStaff();
      onDataChange({
        action: "Updated status for",
        entity: "staff member",
        name: `${person.name} to ${person.status}`
      });
      return;
    }

    const viewButton = event.target.closest("button[data-view]");
    if (!viewButton) return;

    const person = staff.find(item => item.id === Number(viewButton.dataset.view));
    if (person) showDetails(person);
  });

  $("#caStaffDetailContent").addEventListener("click", event => {
    const button = event.target.closest("[data-detail-action]");
    if (!button || selectedDetailsId === null) return;

    const person = staff.find(item => item.id === selectedDetailsId);
    if (!person) return;

    if (button.dataset.detailAction === "edit") {
      closeDetails();
      openModal(person);
      return;
    }

    if (button.dataset.detailAction === "delete") {
      const confirmed = window.confirm(
        "Are you sure you want to delete this staff member?"
      );
      if (!confirmed) return;

      staff = staff.filter(item => item.id !== person.id);
      closeDetails();
      renderStaff();
      onDataChange({
        action: "Deleted",
        entity: "staff member",
        name: person.name
      });
    }
  });

  renderStaff();

  return {
    getStaff: () => staff.map(person => ({ ...person })),
    openAddStaff: () => openModal(),
    refresh: renderStaff
  };
}
