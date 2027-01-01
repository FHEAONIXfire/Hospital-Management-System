import { escapeHtml } from "../../components/StatusBadge.js";
import {
  createInitialAppointments,
  createInitialPatients,
  RECEPTIONIST_CLINIC_NAME,
  RECEPTIONIST_DOCTORS,
  RECEPTIONIST_PROFILE
} from "./data/appointmentData.js";

const STATUS_CLASSES = {
  "In Queue": "is-queue",
  "In Progress": "is-progress",
  Completed: "is-completed",
  Cancelled: "is-cancelled"
};

export function initReceptionistDashboard({ container, onLogout }) {
  let appointments = createInitialAppointments();
  let patients = createInitialPatients();
  let nextPatientNum = 5;
  let nextAppointmentNum = 5;
  let pendingCancelId = null;
  let selectedPatientId = null;
  let matchingPatients = [];
  let currentSearchedMobile = "";
  let isAddingToExistingMobile = false;
  let isSubmittingNewPatient = false;

  container.innerHTML = `
    <div class="rx-layout">
      <div class="rx-sidebar-backdrop" id="rxSidebarBackdrop" hidden></div>

      <aside class="rx-sidebar" id="rxSidebar" aria-label="Receptionist navigation">
        <div class="rx-sidebar-top">
          <div class="rx-brand">
            <div class="rx-brand-mark" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M12 5V19M5 12H19" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
              </svg>
            </div>
            <div class="rx-brand-copy">
              <span class="rx-brand-name">ClinicX</span>
              <span class="rx-brand-subtitle">Hospital Management System</span>
            </div>
          </div>

          <nav class="rx-navigation" aria-label="Dashboard sections">
            <button type="button" class="rx-nav-item is-active" data-rx-section="appointments" aria-label="Today Appointment" aria-current="page">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <span>Today Appointment</span>
            </button>

            <button type="button" class="rx-nav-item" data-rx-section="patients" aria-label="Add Patient">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                <circle cx="8.5" cy="7" r="4"/>
                <line x1="20" y1="8" x2="20" y2="14"/>
                <line x1="23" y1="11" x2="17" y2="11"/>
              </svg>
              <span>Add Patient</span>
            </button>
          </nav>
        </div>

        <div class="rx-sidebar-footer">
          <button type="button" class="rx-logout-button" id="rxLogoutButton">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main class="rx-main">
        <header class="rx-topbar">
          <div class="rx-topbar-left">
            <button type="button" class="rx-menu-toggle" id="rxMenuToggle" aria-label="Toggle navigation" aria-expanded="false">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
              </svg>
            </button>
            <span class="rx-welcome-text">Welcome, ${escapeHtml(RECEPTIONIST_PROFILE.name)}</span>
            <span class="rx-clinic-badge">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="4" y="2" width="16" height="20" rx="2"/>
                <path d="M9 22v-4h6v4"/>
                <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>
              </svg>
              <span>${escapeHtml(RECEPTIONIST_CLINIC_NAME)}</span>
            </span>
          </div>

          <div class="rx-topbar-right">
            <button type="button" class="rx-notif-button" id="rxNotifButton" aria-label="Notifications">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
            </button>

            <div class="rx-profile-pill">
              <span class="rx-profile-avatar">${escapeHtml(RECEPTIONIST_PROFILE.initial)}</span>
              <span class="rx-profile-role">${escapeHtml(RECEPTIONIST_PROFILE.role)}</span>
            </div>
          </div>
        </header>

        <div class="rx-content">
          <section class="rx-section" data-rx-view="appointments">
            <div class="rx-page-heading">
              <h1>Today&#39;s Appointments</h1>
              <p>View and manage patient appointments scheduled for today.</p>
              <p class="rx-appointment-notice" id="rxAppointmentNotice" role="status" aria-live="polite" hidden></p>
            </div>

            <div class="rx-filter-bar">
              <div class="rx-search-wrap">
                <svg class="rx-search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <circle cx="11" cy="11" r="8"/>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                </svg>
                <input
                  id="rxAppointmentSearch"
                  class="rx-search-input"
                  type="search"
                  placeholder="Search by Token ID or Name"
                  aria-label="Search by Token ID or Name"
                  autocomplete="off"
                >
              </div>

              <div class="rx-doctor-select-wrap">
                <svg class="rx-doctor-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/>
                  <path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4"/>
                  <circle cx="20" cy="10" r="2"/>
                </svg>
                <select id="rxDoctorFilter" class="rx-doctor-select" aria-label="Filter by doctor">
                  <option value="">All Doctors</option>
                </select>
                <svg class="rx-select-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </div>
            </div>

            <div class="rx-appointments-card">
              <div class="rx-table-wrap">
                <table class="rx-appointment-table">
                  <thead>
                    <tr>
                      <th scope="col">NAME</th>
                      <th scope="col">TOKEN ID</th>
                      <th scope="col">DOCTOR NAME</th>
                      <th scope="col">STATUS</th>
                      <th scope="col" class="rx-col-cancel">CANCEL APPOINTMENT</th>
                    </tr>
                  </thead>
                  <tbody id="rxAppointmentTableBody"></tbody>
                </table>
              </div>
            </div>

            <p class="rx-demo-note">
              Demonstration data shown in frontend state. Token ID is scoped per individual appointment within its clinic and doctor context&#8212;not as a permanent patient ID.
            </p>
          </section>

          <section class="rx-section" data-rx-view="patients" hidden>
            <div class="rx-page-heading">
              <h1>Add Patient</h1>
              <p>Search by mobile number to find an existing patient or register a new one for today.</p>
            </div>

            <div class="rx-patient-workspace">
              <form class="rx-lookup-form" id="rxPatientLookupForm" novalidate>
                <div class="rx-subsection-heading">
                  <h3>Find a Patient</h3>
                  <p>Search by mobile number to find a patient or register a new one.</p>
                </div>
                <div class="rx-lookup-controls">
                  <div class="rx-form-field rx-lookup-field">
                    <label for="rxPatientMobile">Mobile Number</label>
                    <input
                      id="rxPatientMobile"
                      type="tel"
                      inputmode="numeric"
                      maxlength="10"
                      pattern="[0-9]{10}"
                      autocomplete="tel-national"
                      placeholder="Enter 10-digit mobile number"
                      required
                    >
                  </div>
                  <button type="submit" class="rx-primary-button">Search</button>
                </div>
                <p class="rx-feedback" id="rxPatientLookupMessage" role="status" aria-live="polite" hidden></p>
              </form>

              <section class="rx-patient-results" id="rxExistingPatientsPanel" hidden>
                <div class="rx-subsection-heading rx-results-heading">
                  <div>
                    <h3>Existing Patients</h3>
                    <p>Select the patient for today&#39;s appointment.</p>
                  </div>
                  <div class="rx-results-actions">
                    <span class="rx-result-count" id="rxPatientResultCount"></span>
                    <button
                      type="button"
                      class="rx-add-family-button"
                      id="rxRegisterAnotherPatientBtn"
                      hidden
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                        <circle cx="8.5" cy="7" r="4"/>
                        <line x1="20" y1="8" x2="20" y2="14"/>
                        <line x1="23" y1="11" x2="17" y2="11"/>
                      </svg>
                      <span>Register Another Patient With This Number</span>
                    </button>
                  </div>
                </div>
                <div class="rx-table-wrap">
                  <table class="rx-patient-table">
                    <thead>
                      <tr>
                        <th scope="col">Name</th>
                        <th scope="col">Age</th>
                        <th scope="col">Doctor Name</th>
                        <th scope="col">Select</th>
                      </tr>
                    </thead>
                    <tbody id="rxPatientResultsBody"></tbody>
                  </table>
                </div>
                <form class="rx-booking-form" id="rxExistingBookingPanel" hidden>
                  <div class="rx-subsection-heading">
                    <h3>Book Appointment</h3>
                    <p id="rxSelectedPatientName"></p>
                  </div>
                  <div class="rx-booking-controls">
                    <div class="rx-form-field">
                      <label for="rxExistingDoctor">Select Doctor</label>
                      <select id="rxExistingDoctor" class="rx-select-input" required>
                        <option value="">Select a doctor</option>
                      </select>
                    </div>
                    <button type="submit" class="rx-primary-button">Create Appointment</button>
                  </div>
                </form>
              </section>

              <form class="rx-registration-form" id="rxNewPatientForm" hidden>
                <div class="rx-subsection-heading">
                  <h3 id="rxNewPatientHeading">Register New Patient</h3>
                  <p id="rxNewPatientSubtitle">Enter the patient details and choose a doctor for today&#39;s visit.</p>
                </div>
                <div class="rx-registration-grid">
                  <div class="rx-form-field">
                    <label for="rxNewPatientName">Patient Name</label>
                    <input id="rxNewPatientName" name="patientName" type="text" autocomplete="name" required>
                  </div>
                  <div class="rx-form-field">
                    <label for="rxNewPatientAge">Age</label>
                    <input id="rxNewPatientAge" name="age" type="number" min="0" max="120" step="1" required>
                  </div>
                  <div class="rx-form-field">
                    <label for="rxNewPatientGender">Gender</label>
                    <select id="rxNewPatientGender" name="gender" required>
                      <option value="">Select gender</option>
                      <option value="Female">Female</option>
                      <option value="Male">Male</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div class="rx-form-field">
                    <label for="rxNewPatientMobile">Mobile Number</label>
                    <input id="rxNewPatientMobile" name="mobileNumber" type="tel" inputmode="numeric" readonly required>
                  </div>
                  <div class="rx-form-field">
                    <label for="rxNewPatientDoctor">Select Doctor</label>
                    <select id="rxNewPatientDoctor" name="doctorName" required>
                      <option value="">Select a doctor</option>
                    </select>
                  </div>
                </div>
                <div class="rx-form-actions">
                  <button type="button" class="rx-secondary-button" id="rxCancelNewPatientBtn" hidden>Cancel</button>
                  <button type="submit" class="rx-primary-button" id="rxSubmitNewPatientBtn">Register &amp; Create Appointment</button>
                </div>
              </form>
            </div>
          </section>
        </div>
      </main>

      <div class="rx-modal-overlay" id="rxCancelModal" hidden>
        <div class="rx-modal" role="dialog" aria-modal="true" aria-labelledby="rxCancelModalTitle">
          <div class="rx-modal-header">
            <div>
              <h3 id="rxCancelModalTitle">Cancel Appointment</h3>
              <p>Please confirm this cancellation.</p>
            </div>
            <button type="button" class="rx-modal-close" id="rxCancelModalClose" aria-label="Close dialog">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>
          <p class="rx-modal-message" id="rxCancelModalMessage"></p>
          <div class="rx-modal-actions">
            <button type="button" class="rx-modal-keep-btn" id="rxCancelModalKeep">Keep Appointment</button>
            <button type="button" class="rx-modal-confirm-btn" id="rxCancelModalConfirm">Cancel Appointment</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const sidebarEl = container.querySelector("#rxSidebar");
  const sidebarBackdrop = container.querySelector("#rxSidebarBackdrop");
  const menuToggle = container.querySelector("#rxMenuToggle");
  const views = Array.from(container.querySelectorAll("[data-rx-view]"));
  const navItems = Array.from(container.querySelectorAll("[data-rx-section]"));
  const appointmentTableBody = container.querySelector("#rxAppointmentTableBody");
  const doctorFilter = container.querySelector("#rxDoctorFilter");
  const appointmentSearch = container.querySelector("#rxAppointmentSearch");
  const appointmentNotice = container.querySelector("#rxAppointmentNotice");
  const cancelModal = container.querySelector("#rxCancelModal");
  const cancelModalCard = cancelModal.querySelector(".rx-modal");
  const cancelModalMessage = container.querySelector("#rxCancelModalMessage");
  const patientLookupForm = container.querySelector("#rxPatientLookupForm");
  const patientMobileInput = container.querySelector("#rxPatientMobile");
  const patientLookupMessage = container.querySelector("#rxPatientLookupMessage");
  const existingPatientsPanel = container.querySelector("#rxExistingPatientsPanel");
  const patientResultsBody = container.querySelector("#rxPatientResultsBody");
  const existingBookingForm = container.querySelector("#rxExistingBookingPanel");
  const existingDoctorSelect = container.querySelector("#rxExistingDoctor");
  const newPatientForm = container.querySelector("#rxNewPatientForm");
  const newPatientHeading = container.querySelector("#rxNewPatientHeading");
  const newPatientSubtitle = container.querySelector("#rxNewPatientSubtitle");
  const newPatientMobileInput = container.querySelector("#rxNewPatientMobile");
  const newPatientDoctorSelect = container.querySelector("#rxNewPatientDoctor");
  const registerAnotherBtn = container.querySelector("#rxRegisterAnotherPatientBtn");
  const cancelNewPatientBtn = container.querySelector("#rxCancelNewPatientBtn");
  const submitNewPatientBtn = container.querySelector("#rxSubmitNewPatientBtn");

  RECEPTIONIST_DOCTORS.forEach(doctorName => {
    [doctorFilter, existingDoctorSelect, newPatientDoctorSelect].forEach(select => {
      const option = document.createElement("option");
      option.value = doctorName;
      option.textContent = doctorName;
      select.appendChild(option);
    });
  });

  function setMobileSidebarOpen(isOpen) {
    sidebarEl.classList.toggle("is-open", isOpen);
    sidebarBackdrop.hidden = !isOpen;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  }

  function renderAppointments() {
    const query = appointmentSearch.value.trim().toLowerCase();
    const selectedDoctor = doctorFilter.value;

    const filteredAppointments = appointments.filter(appointment => {
      const matchesName = String(appointment.patientName ?? "").toLowerCase().includes(query);
      const matchesToken = String(appointment.tokenId ?? "").toLowerCase().includes(query);
      const matchesSearch = !query || matchesName || matchesToken;
      const matchesDoctor = !selectedDoctor || appointment.doctorName === selectedDoctor;
      return matchesSearch && matchesDoctor;
    });

    if (!filteredAppointments.length) {
      appointmentTableBody.innerHTML = `
        <tr>
          <td class="rx-empty-state" colspan="5">No appointments found</td>
        </tr>
      `;
      return;
    }

    appointmentTableBody.innerHTML = filteredAppointments.map(appointment => {
      const canCancel = appointment.status === "In Queue";
      const statusClass = STATUS_CLASSES[appointment.status] || "";
      return `
        <tr>
          <td class="rx-patient-name">${escapeHtml(appointment.patientName)}</td>
          <td>
            <span class="rx-token-badge">${escapeHtml(appointment.tokenId)}</span>
          </td>
          <td class="rx-doctor-name">${escapeHtml(appointment.doctorName)}</td>
          <td>
            <span class="rx-status ${statusClass}">
              <span class="rx-status-dot" aria-hidden="true"></span>
              <span>${escapeHtml(appointment.status)}</span>
            </span>
          </td>
          <td class="rx-col-cancel">
            <button
              type="button"
              class="rx-cancel-button${canCancel ? " is-enabled" : ""}"
              data-rx-cancel-id="${escapeHtml(appointment.id)}"
              aria-label="Cancel appointment for ${escapeHtml(appointment.patientName)}"
              ${canCancel ? "" : "disabled"}
            >Cancel</button>
          </td>
        </tr>
      `;
    }).join("");
  }

  function openCancelDialog(appointment) {
    pendingCancelId = appointment.id;
    cancelModalMessage.textContent =
      `Are you sure you want to cancel ${appointment.patientName}'s appointment (Token ${appointment.tokenId}) with ${appointment.doctorName}?`;
    cancelModal.hidden = false;
    container.querySelector("#rxCancelModalKeep").focus();
  }

  function closeCancelDialog() {
    cancelModal.hidden = true;
    pendingCancelId = null;
  }

  function setPatientLookupMessage(message, type = "") {
    patientLookupMessage.textContent = message;
    patientLookupMessage.hidden = !message;
    patientLookupMessage.classList.toggle("is-error", type === "error");
    patientLookupMessage.classList.toggle("is-success", type === "success");
  }

  function configureNewPatientForm(addToExisting) {
    isAddingToExistingMobile = addToExisting;
    if (addToExisting) {
      newPatientHeading.textContent = "Register Another Patient";
      newPatientSubtitle.textContent =
        `Add a family member using mobile number ${currentSearchedMobile}.`;
      submitNewPatientBtn.textContent = "Register Patient";
      cancelNewPatientBtn.hidden = false;
    } else {
      newPatientHeading.textContent = "Register New Patient";
      newPatientSubtitle.textContent =
        "Enter the patient details and choose a doctor for today's visit.";
      submitNewPatientBtn.textContent = "Register & Create Appointment";
      cancelNewPatientBtn.hidden = true;
    }
  }

  function resetPatientLookupResults() {
    matchingPatients = [];
    selectedPatientId = null;
    currentSearchedMobile = "";
    isAddingToExistingMobile = false;
    existingPatientsPanel.hidden = true;
    existingBookingForm.hidden = true;
    registerAnotherBtn.hidden = true;
    newPatientForm.hidden = true;
    patientResultsBody.innerHTML = "";
    configureNewPatientForm(false);
  }

  function renderMatchingPatients() {
    container.querySelector("#rxPatientResultCount").textContent =
      `${matchingPatients.length} ${matchingPatients.length === 1 ? "patient" : "patients"}`;

    patientResultsBody.innerHTML = matchingPatients.map(patient => {
      const selected = patient.id === selectedPatientId;
      return `
        <tr class="${selected ? "is-selected" : ""}">
          <td class="rx-patient-name">${escapeHtml(patient.name)}</td>
          <td>${escapeHtml(patient.age)}</td>
          <td>${escapeHtml(patient.doctorName)}</td>
          <td>
            <button
              type="button"
              class="rx-select-patient-button${selected ? " is-selected" : ""}"
              data-rx-select-patient="${escapeHtml(patient.id)}"
              aria-pressed="${selected}"
            >${selected ? "Selected" : "Select"}</button>
          </td>
        </tr>
      `;
    }).join("");

    const selectedPatient = patients.find(patient => patient.id === selectedPatientId);
    existingBookingForm.hidden = !selectedPatient;
    if (selectedPatient) {
      container.querySelector("#rxSelectedPatientName").textContent =
        `Selected patient: ${selectedPatient.name}`;
    }
  }

  function searchPatientByMobile(mobileNumber) {
    currentSearchedMobile = mobileNumber;
    matchingPatients = patients.filter(patient => patient.mobileNumber === mobileNumber);
    selectedPatientId = null;

    if (matchingPatients.length) {
      existingPatientsPanel.hidden = false;
      registerAnotherBtn.hidden = false;
      newPatientForm.hidden = true;
      configureNewPatientForm(false);
      renderMatchingPatients();
      setPatientLookupMessage(
        `Found ${matchingPatients.length} patient${matchingPatients.length === 1 ? "" : "s"} with this mobile number.`,
        "success"
      );
      return;
    }

    existingPatientsPanel.hidden = true;
    registerAnotherBtn.hidden = true;
    newPatientForm.reset();
    configureNewPatientForm(false);
    newPatientForm.hidden = false;
    newPatientMobileInput.value = mobileNumber;
    setPatientLookupMessage("No patient was found with this mobile number. Register a new patient below.");
  }

  function createAppointment(patient, doctorName) {
    const nextTokenId = appointments.reduce(
      (highest, record) => Math.max(highest, Number(record.tokenId) || 0),
      0
    ) + 1;
    const appointment = {
      id: `rx-appointment-${nextAppointmentNum}`,
      patientId: patient.id,
      patientName: patient.name,
      tokenId: nextTokenId,
      doctorName,
      status: "In Queue"
    };
    nextAppointmentNum += 1;
    appointments.push(appointment);
    return appointment;
  }

  function completeAppointmentBooking(appointment, patient, isNewPatient) {
    appointmentSearch.value = "";
    doctorFilter.value = "";
    appointmentNotice.textContent =
      `${isNewPatient ? "Patient registered and appointment created." : "Appointment created."} ${patient.name} is booked with ${appointment.doctorName}. Token ${appointment.tokenId}.`;
    appointmentNotice.hidden = false;
    patientLookupForm.reset();
    newPatientForm.reset();
    resetPatientLookupResults();
    setPatientLookupMessage("");
    switchSection("appointments");
  }

  function switchSection(section) {
    navItems.forEach(navItem => {
      const isActive = navItem.dataset.rxSection === section;
      navItem.classList.toggle("is-active", isActive);
      if (isActive) {
        navItem.setAttribute("aria-current", "page");
      } else {
        navItem.removeAttribute("aria-current");
      }
    });

    views.forEach(view => {
      view.hidden = view.dataset.rxView !== section;
    });

    setMobileSidebarOpen(false);
    if (section === "appointments") {
      renderAppointments();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  menuToggle.addEventListener("click", () => {
    setMobileSidebarOpen(!sidebarEl.classList.contains("is-open"));
  });
  sidebarBackdrop.addEventListener("click", () => setMobileSidebarOpen(false));

  appointmentSearch.addEventListener("input", renderAppointments);
  doctorFilter.addEventListener("change", renderAppointments);

  appointmentTableBody.addEventListener("click", event => {
    const button = event.target.closest("[data-rx-cancel-id]");
    if (!button || button.disabled) return;

    const appointment = appointments.find(item => item.id === button.dataset.rxCancelId);
    if (!appointment || appointment.status !== "In Queue") return;

    openCancelDialog(appointment);
  });

  container.querySelector("#rxCancelModalClose").addEventListener("click", closeCancelDialog);
  container.querySelector("#rxCancelModalKeep").addEventListener("click", closeCancelDialog);
  container.querySelector("#rxCancelModalConfirm").addEventListener("click", () => {
    if (!pendingCancelId) {
      closeCancelDialog();
      return;
    }

    const target = appointments.find(item => item.id === pendingCancelId);
    if (target && target.status === "In Queue") {
      target.status = "Cancelled";
    }

    closeCancelDialog();
    renderAppointments();
  });

  cancelModal.addEventListener("click", event => {
    if (event.target === cancelModal) closeCancelDialog();
  });
  cancelModalCard.addEventListener("click", event => event.stopPropagation());

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !cancelModal.hidden) {
      closeCancelDialog();
    }
  });

  patientMobileInput.addEventListener("input", () => {
    patientMobileInput.value = patientMobileInput.value.replace(/\D/g, "").slice(0, 10);
    resetPatientLookupResults();
    setPatientLookupMessage("");
  });

  patientLookupForm.addEventListener("submit", event => {
    event.preventDefault();
    const mobileNumber = patientMobileInput.value.replace(/\D/g, "");
    resetPatientLookupResults();

    if (mobileNumber.length !== 10) {
      setPatientLookupMessage("Enter a valid 10-digit mobile number.", "error");
      patientMobileInput.focus();
      return;
    }

    patientMobileInput.value = mobileNumber;
    searchPatientByMobile(mobileNumber);
  });

  patientResultsBody.addEventListener("click", event => {
    const button = event.target.closest("[data-rx-select-patient]");
    if (!button) return;
    selectedPatientId = button.dataset.rxSelectPatient;
    renderMatchingPatients();
  });

  existingBookingForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!existingBookingForm.reportValidity()) return;

    const patient = patients.find(item => item.id === selectedPatientId);
    if (!patient) return;

    const appointment = createAppointment(patient, existingDoctorSelect.value);
    completeAppointmentBooking(appointment, patient, false);
  });

  registerAnotherBtn.addEventListener("click", () => {
    if (!currentSearchedMobile || !matchingPatients.length) return;
    newPatientForm.reset();
    configureNewPatientForm(true);
    newPatientMobileInput.value = currentSearchedMobile;
    newPatientForm.hidden = false;
    existingBookingForm.hidden = true;
    setPatientLookupMessage("");
    container.querySelector("#rxNewPatientName").focus();
    newPatientForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });

  cancelNewPatientBtn.addEventListener("click", () => {
    newPatientForm.reset();
    newPatientForm.hidden = true;
    configureNewPatientForm(false);
    renderMatchingPatients();
    setPatientLookupMessage("");
  });

  newPatientForm.addEventListener("submit", event => {
    event.preventDefault();
    if (isSubmittingNewPatient) return;

    const patientNameInput = container.querySelector("#rxNewPatientName");
    const patientAgeInput = container.querySelector("#rxNewPatientAge");
    const patientGenderInput = container.querySelector("#rxNewPatientGender");
    const patientName = patientNameInput.value.trim();

    patientNameInput.setCustomValidity(
      patientName ? "" : "Enter the patient's name."
    );
    if (!newPatientForm.reportValidity()) {
      patientNameInput.setCustomValidity("");
      return;
    }
    patientNameInput.setCustomValidity("");

    const mobileNumber = newPatientMobileInput.value.replace(/\D/g, "");
    if (mobileNumber.length !== 10) {
      setPatientLookupMessage("Enter a valid 10-digit mobile number.", "error");
      return;
    }

    const age = Number(patientAgeInput.value);
    const duplicate = patients.find(
      item =>
        item.mobileNumber === mobileNumber &&
        item.name.trim().toLowerCase() === patientName.toLowerCase() &&
        Number(item.age) === age
    );

    if (duplicate) {
      setPatientLookupMessage(
        `${patientName} (age ${age}) is already registered under this mobile number.`,
        "error"
      );
      return;
    }

    isSubmittingNewPatient = true;
    submitNewPatientBtn.disabled = true;

    try {
      const patient = {
        id: `rx-patient-${nextPatientNum}`,
        name: patientName,
        age,
        gender: patientGenderInput.value,
        mobileNumber,
        doctorName: newPatientDoctorSelect.value
      };
      nextPatientNum += 1;
      patients.push(patient);

      if (isAddingToExistingMobile) {
        newPatientForm.reset();
        newPatientForm.hidden = true;
        configureNewPatientForm(false);
        matchingPatients = patients.filter(item => item.mobileNumber === mobileNumber);
        selectedPatientId = null;
        existingPatientsPanel.hidden = false;
        registerAnotherBtn.hidden = false;
        renderMatchingPatients();
        setPatientLookupMessage(
          `Registered ${patient.name}. Showing ${matchingPatients.length} patients for ${mobileNumber}. Select a patient to book an appointment.`,
          "success"
        );
        return;
      }

      const appointment = createAppointment(patient, patient.doctorName);
      completeAppointmentBooking(appointment, patient, true);
    } finally {
      isSubmittingNewPatient = false;
      submitNewPatientBtn.disabled = false;
    }
  });

  navItems.forEach(item => {
    item.addEventListener("click", () => {
      switchSection(item.dataset.rxSection);
    });
  });

  container.querySelector("#rxLogoutButton").addEventListener("click", onLogout);

  renderAppointments();
}
