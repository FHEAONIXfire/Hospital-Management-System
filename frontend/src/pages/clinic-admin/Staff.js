
export function initStaffPage(container) {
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
                <th>STAFF MEMBER</th>
                <th>ROLE</th>
                <th>DEPARTMENT</th>
                <th>BRANCH</th>
                <th>CONTACT</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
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
              <input name="branch" required
                placeholder="Enter branch name">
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
    <div class="ca-detail-overlay" id="caStaffDetailOverlay" hidden>
      <aside class="ca-detail-panel">
        <button type="button" class="ca-modal-close"
          id="caCloseStaffDetail">×</button>
        <div id="caStaffDetailContent"></div>
      </aside>
    </div>
  `;

  const $ = (selector) => container.querySelector(selector);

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
        `${person.name} ${person.email} ${person.phone} ${person.department} ${person.branch}`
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
            <small>${escapeHTML(person.email)}</small>
          </td>

          <td>${escapeHTML(person.role)}</td>
          <td>${escapeHTML(person.department)}</td>
          <td>${escapeHTML(person.branch)}</td>
          <td>${escapeHTML(person.phone)}</td>

          <td>
            <span class="ca-status ${person.status === "Active" ? "active" : "inactive"}">
              ${escapeHTML(person.status)}
            </span>
          </td>

          <td>
            <div class="ca-action-group">
              <button class="ca-action-btn"
                data-view="${person.id}">View</button>

              <button class="ca-action-btn"
                data-edit="${person.id}">Edit</button>

              <button class="ca-action-btn delete"
                data-delete="${person.id}">Delete</button>
            </div>
          </td>
        </tr>
      `).join("")
      : `<tr>
          <td colspan="7" class="ca-empty-state">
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

  function showDetails(person) {
    const certificateHTML = person.certificate
      ? `<p><strong>Certificate:</strong>
           ${escapeHTML(person.certificate.name)}</p>`
      : `<p><strong>Certificate:</strong> Not uploaded</p>`;

    $("#caStaffDetailContent").innerHTML = `
      <div class="ca-detail-avatar">
        ${escapeHTML(person.name.charAt(0).toUpperCase())}
      </div>

      <h2>${escapeHTML(person.name)}</h2>
      <p>${escapeHTML(person.role)}</p>

      <span class="ca-status ${person.status === "Active" ? "active" : "inactive"}">
        ${escapeHTML(person.status)}
      </span>

      <div class="ca-detail-information">
        <h3>Personal Information</h3>

        <p><strong>Email:</strong>
          ${escapeHTML(person.email)}</p>

        <p><strong>Phone:</strong>
          ${escapeHTML(person.phone)}</p>

        <h3>Work Information</h3>

        <p><strong>Department:</strong>
          ${escapeHTML(person.department)}</p>

        <p><strong>Branch:</strong>
          ${escapeHTML(person.branch)}</p>

        <p><strong>Role:</strong>
          ${escapeHTML(person.role)}</p>

        ${certificateHTML}
      </div>
    `;

    $("#caStaffDetailOverlay").hidden = false;
  }

  $("#caAddStaff").addEventListener("click", () => openModal());

  $("#caCloseStaffModal").addEventListener("click", closeModal);
  $("#caCancelStaff").addEventListener("click", closeModal);

  $("#caCloseStaffDetail").addEventListener("click", () => {
    $("#caStaffDetailOverlay").hidden = true;
  });

  $("#caStaffSearch").addEventListener("input", renderStaff);
  $("#caRoleFilter").addEventListener("change", renderStaff);
  $("#caStaffStatusFilter").addEventListener("change", renderStaff);

  $("#caStaffForm").addEventListener("submit", event => {
    event.preventDefault();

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
  });

  $("#caStaffTableBody").addEventListener("click", event => {
    const button = event.target.closest("button");

    if (!button) return;

    const viewId = button.dataset.view;
    const editId = button.dataset.edit;
    const deleteId = button.dataset.delete;

    if (viewId) {
      const person = staff.find(item => item.id === Number(viewId));
      if (person) showDetails(person);
    }

    if (editId) {
      const person = staff.find(item => item.id === Number(editId));
      if (person) openModal(person);
    }

    if (deleteId) {
      const confirmed = window.confirm(
        "Are you sure you want to delete this staff member?"
      );

      if (confirmed) {
        staff = staff.filter(item => item.id !== Number(deleteId));
        renderStaff();
      }
    }
  });

  renderStaff();
}
