import { escapeHtml } from "../../components/StatusBadge.js";
import { bindSearchBar } from "../../components/SearchBar.js";

export function initReceptionistDashboard({ container, onLogout }) {
  container.innerHTML = `
    <div class="rx-layout">
      <aside class="rx-sidebar" aria-label="Receptionist navigation">
        <div>
          <div class="rx-brand">
            <div class="rx-brand-mark" aria-hidden="true">+</div>
            <div class="rx-brand-copy">
              <span class="rx-brand-name">ClinicX</span>
              <span class="rx-brand-subtitle">Receptionist Portal</span>
            </div>
          </div>

          <nav class="rx-navigation" aria-label="Dashboard sections">
            <button type="button" class="rx-nav-item is-active" data-rx-section="appointments" aria-label="Today Appointment" aria-current="page">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3.5" y="5" width="17" height="15.5" rx="2" stroke="currentColor" stroke-width="1.8"/>
                <path d="M7.5 3.5V6.5M16.5 3.5V6.5M3.5 9.5H20.5M8 13H11M8 16.5H15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
              <span>Today Appointment</span>
            </button>
            <button type="button" class="rx-nav-item" data-rx-section="patients" aria-label="Add Patient">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="9" cy="8" r="3.5" stroke="currentColor" stroke-width="1.8"/>
                <path d="M2.8 20C2.8 16.575 5.575 13.8 9 13.8C12.425 13.8 15.2 16.575 15.2 20M18 8V14M15 11H21" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
              <span>Add Patient</span>
            </button>
          </nav>
        </div>

        <div class="rx-sidebar-note">
          <span class="rx-sidebar-note-mark" aria-hidden="true">+</span>
          <span>ClinicX Reception</span>
        </div>
      </aside>

      <main class="rx-main">
        <header class="rx-topbar">
          <div class="rx-welcome">
            <h1>Welcome, Receptionist!</h1>
            <p>Manage your clinic's front desk</p>
          </div>
          <button type="button" class="rx-logout-button" id="rxLogoutButton">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M10 4H6C4.9 4 4 4.9 4 6V18C4 19.1 4.9 20 6 20H10M15 8L19 12L15 16M9 12H19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Logout</span>
          </button>
        </header>

        <div class="rx-content">
          <section class="rx-section" data-rx-view="appointments">
            <div class="rx-page-heading">
              <span class="rx-eyebrow">Receptionist dashboard</span>
              <h2>Today's Appointments</h2>
              <p>Search and manage appointments scheduled for today.</p>
              <p class="rx-appointment-notice" id="rxAppointmentNotice" role="status" aria-live="polite" hidden></p>
            </div>
            <div class="rx-appointments-card">
              <div class="rx-appointments-toolbar">
                <div class="rx-appointment-search">
                  <label for="rxAppointmentSearch">Search appointments</label>
                  <input
                    id="rxAppointmentSearch"
                    class="rx-search-input"
                    type="search"
                    placeholder="Search by patient name or token ID"
                    autocomplete="off"
                  >
                </div>
                <div class="rx-doctor-filter">
                  <label for="rxDoctorFilter">Select Doctor</label>
                  <select id="rxDoctorFilter" class="rx-select-input">
                    <option value="">All Doctors</option>
                  </select>
                </div>
              </div>
              <div class="rx-table-wrap">
                <table class="rx-appointment-table">
                  <thead>
                    <tr>
                      <th scope="col">Name</th>
                      <th scope="col">Token ID</th>
                      <th scope="col">Doctor Name</th>
                      <th scope="col">Status</th>
                      <th scope="col">Cancel Appointment</th>
                    </tr>
                  </thead>
                  <tbody id="rxAppointmentTableBody"></tbody>
                </table>
              </div>
            </div>
          </section>

          <section class="rx-section" data-rx-view="patients" hidden>
            <div class="rx-page-heading">
              <span class="rx-eyebrow">Receptionist dashboard</span>
              <h2>Add Patient</h2>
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
                    <p>Select the patient for today's appointment.</p>
                  </div>
                  <span class="rx-result-count" id="rxPatientResultCount"></span>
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
                  <h3>Register New Patient</h3>
                  <p>Enter the patient details and choose a doctor for today's visit.</p>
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
                  <button type="submit" class="rx-primary-button">Register &amp; Create Appointment</button>
                </div>
              </form>
            </div>
          </section>
        </div>
      </main>
    </div>
  `;

  const views = Array.from(container.querySelectorAll("[data-rx-view]"));
  const navItems = Array.from(container.querySelectorAll("[data-rx-section]"));
  const appointmentTableBody = container.querySelector("#rxAppointmentTableBody");
  const doctorFilter = container.querySelector("#rxDoctorFilter");
  const appointmentSearch = container.querySelector("#rxAppointmentSearch");
  const appointmentNotice = container.querySelector("#rxAppointmentNotice");
  const patientLookupForm = container.querySelector("#rxPatientLookupForm");
  const patientMobileInput = container.querySelector("#rxPatientMobile");
  const patientLookupMessage = container.querySelector("#rxPatientLookupMessage");
  const existingPatientsPanel = container.querySelector("#rxExistingPatientsPanel");
  const patientResultsBody = container.querySelector("#rxPatientResultsBody");
  const existingBookingForm = container.querySelector("#rxExistingBookingPanel");
  const existingDoctorSelect = container.querySelector("#rxExistingDoctor");
  const newPatientForm = container.querySelector("#rxNewPatientForm");
  const newPatientMobileInput = container.querySelector("#rxNewPatientMobile");
  const newPatientDoctorSelect = container.querySelector("#rxNewPatientDoctor");
  function getLocalDateString() {
    const currentDate = new Date();
    return `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(currentDate.getDate()).padStart(2, "0")}`;
  }

  const todayDate = getLocalDateString();
  const doctors = ["Dr. Ananya Rao", "Dr. Vikram Shah"];
  const patients = [
    { id: "patient-manu", name: "Manu", age: 34, gender: "Male", mobileNumber: "9876543210", doctorName: "Dr. Ananya Rao" },
    { id: "patient-sandhya", name: "Sandhya", age: 29, gender: "Female", mobileNumber: "9876543210", doctorName: "Dr. Vikram Shah" },
    { id: "patient-naveen", name: "Naveen", age: 42, gender: "Male", mobileNumber: "9876543211", doctorName: "Dr. Ananya Rao" },
    { id: "patient-gagan", name: "Gagan", age: 37, gender: "Male", mobileNumber: "9876543212", doctorName: "Dr. Vikram Shah" }
  ];
  const appointments = [
    { id: "appointment-1", patientId: "patient-manu", patientName: "Manu", tokenId: 1, doctorName: "Dr. Ananya Rao", status: "In Progress", appointmentDate: todayDate },
    { id: "appointment-2", patientId: "patient-sandhya", patientName: "Sandhya", tokenId: 2, doctorName: "Dr. Vikram Shah", status: "In Queue", appointmentDate: todayDate },
    { id: "appointment-3", patientId: "patient-naveen", patientName: "Naveen", tokenId: 3, doctorName: "Dr. Ananya Rao", status: "Completed", appointmentDate: todayDate },
    { id: "appointment-4", patientId: "patient-gagan", patientName: "Gagan", tokenId: 4, doctorName: "Dr. Vikram Shah", status: "Cancelled", appointmentDate: todayDate }
  ];
  const statusClasses = {
    "In Queue": "is-queue",
    "In Progress": "is-progress",
    Completed: "is-completed",
    Cancelled: "is-cancelled"
  };
  let selectedPatientId = null;
  let matchingPatients = [];
  let nextPatientNumber = 1;
  let nextAppointmentNumber = appointments.length + 1;

  doctors.forEach((doctorName) => {
    [doctorFilter, existingDoctorSelect, newPatientDoctorSelect].forEach((select) => {
      const option = document.createElement("option");
      option.value = doctorName;
      option.textContent = doctorName;
      select.appendChild(option);
    });
  });

  function renderAppointments(searchValue = appointmentSearch.value) {
    const query = searchValue.trim().toLowerCase();
    const selectedDoctor = doctorFilter.value;
    const filteredAppointments = appointments.filter((appointment) => {
      const searchableText = `${appointment.patientName} ${appointment.tokenId} token ${appointment.tokenId}`.toLowerCase();
      return searchableText.includes(query) &&
        (!selectedDoctor || appointment.doctorName === selectedDoctor);
    });

    if (!filteredAppointments.length) {
      appointmentTableBody.innerHTML = `
        <tr>
          <td class="rx-empty-state" colspan="5">No appointments match your search.</td>
        </tr>
      `;
      return;
    }

    appointmentTableBody.innerHTML = filteredAppointments.map((appointment) => {
      const canCancel = appointment.status === "In Queue";
      return `
        <tr>
          <td class="rx-patient-name">${escapeHtml(appointment.patientName)}</td>
          <td><span class="rx-token-id">Token ${appointment.tokenId}</span></td>
          <td>${escapeHtml(appointment.doctorName)}</td>
          <td>
            <span class="rx-status ${statusClasses[appointment.status]}">
              <span class="rx-status-dot" aria-hidden="true"></span>
              ${escapeHtml(appointment.status)}
            </span>
          </td>
          <td>
            <button
              type="button"
              class="rx-cancel-button"
              data-rx-cancel-id="${escapeHtml(appointment.id)}"
              aria-label="Cancel appointment for ${escapeHtml(appointment.patientName)}"
              ${canCancel ? "" : "disabled"}
            >Cancel</button>
          </td>
        </tr>
      `;
    }).join("");
  }

  function setPatientLookupMessage(message, type = "") {
    patientLookupMessage.textContent = message;
    patientLookupMessage.hidden = !message;
    patientLookupMessage.classList.toggle("is-error", type === "error");
    patientLookupMessage.classList.toggle("is-success", type === "success");
  }

  function resetPatientLookupResults() {
    matchingPatients = [];
    selectedPatientId = null;
    existingPatientsPanel.hidden = true;
    existingBookingForm.hidden = true;
    newPatientForm.hidden = true;
    patientResultsBody.innerHTML = "";
  }

  function renderMatchingPatients() {
    container.querySelector("#rxPatientResultCount").textContent =
      `${matchingPatients.length} ${matchingPatients.length === 1 ? "patient" : "patients"}`;

    patientResultsBody.innerHTML = matchingPatients.map((patient) => {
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

    const selectedPatient = patients.find((patient) => patient.id === selectedPatientId);
    existingBookingForm.hidden = !selectedPatient;
    if (selectedPatient) {
      container.querySelector("#rxSelectedPatientName").textContent =
        `Selected patient: ${selectedPatient.name}`;
    }
  }

  function searchPatientByMobile(mobileNumber) {
    matchingPatients = patients.filter((patient) => patient.mobileNumber === mobileNumber);
    selectedPatientId = null;

    if (matchingPatients.length) {
      existingPatientsPanel.hidden = false;
      newPatientForm.hidden = true;
      renderMatchingPatients();
      setPatientLookupMessage(
        `Found ${matchingPatients.length} patient${matchingPatients.length === 1 ? "" : "s"} with this mobile number.`,
        "success"
      );
      return;
    }

    existingPatientsPanel.hidden = true;
    newPatientForm.reset();
    newPatientForm.hidden = false;
    newPatientMobileInput.value = mobileNumber;
    setPatientLookupMessage("No patient was found with this mobile number. Register a new patient below.");
  }

  function createAppointment(patient, doctorName) {
    const appointmentDate = getLocalDateString();
    const nextTokenId = appointments
      .filter((appointment) =>
        appointment.doctorName === doctorName && appointment.appointmentDate === appointmentDate
      )
      .reduce((highestToken, appointment) => Math.max(highestToken, appointment.tokenId), 0) + 1;

    const appointment = {
      id: `appointment-${nextAppointmentNumber}`,
      patientId: patient.id,
      patientName: patient.name,
      tokenId: nextTokenId,
      doctorName,
      status: "In Queue",
      appointmentDate
    };

    nextAppointmentNumber += 1;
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

  bindSearchBar("rxAppointmentSearch", renderAppointments);
  doctorFilter.addEventListener("change", () => renderAppointments());

  appointmentTableBody.addEventListener("click", (event) => {
    const button = event.target.closest("[data-rx-cancel-id]");
    if (!button || button.disabled) {
      return;
    }

    const appointment = appointments.find((item) => item.id === button.dataset.rxCancelId);
    if (!appointment || appointment.status !== "In Queue") {
      return;
    }

    appointment.status = "Cancelled";
    renderAppointments();
  });

  patientMobileInput.addEventListener("input", () => {
    patientMobileInput.value = patientMobileInput.value.replace(/\D/g, "").slice(0, 10);
    resetPatientLookupResults();
    setPatientLookupMessage("");
  });

  patientLookupForm.addEventListener("submit", (event) => {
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

  patientResultsBody.addEventListener("click", (event) => {
    const button = event.target.closest("[data-rx-select-patient]");
    if (!button) {
      return;
    }

    selectedPatientId = button.dataset.rxSelectPatient;
    renderMatchingPatients();
  });

  existingBookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!existingBookingForm.reportValidity()) {
      return;
    }

    const patient = patients.find((item) => item.id === selectedPatientId);
    if (!patient) {
      return;
    }

    const appointment = createAppointment(patient, existingDoctorSelect.value);
    completeAppointmentBooking(appointment, patient, false);
  });

  newPatientForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const patientNameInput = container.querySelector("#rxNewPatientName");
    patientNameInput.setCustomValidity(
      patientNameInput.value.trim() ? "" : "Enter the patient's name."
    );
    if (!newPatientForm.reportValidity()) {
      patientNameInput.setCustomValidity("");
      return;
    }
    patientNameInput.setCustomValidity("");

    const patient = {
      id: `patient-new-${nextPatientNumber}`,
      name: patientNameInput.value.trim(),
      age: Number(container.querySelector("#rxNewPatientAge").value),
      gender: container.querySelector("#rxNewPatientGender").value,
      mobileNumber: newPatientMobileInput.value,
      doctorName: newPatientDoctorSelect.value
    };
    nextPatientNumber += 1;
    patients.push(patient);

    const appointment = createAppointment(patient, patient.doctorName);
    completeAppointmentBooking(appointment, patient, true);
  });

  renderAppointments("");

  function switchSection(section) {
    navItems.forEach((navItem) => {
      const isActive = navItem.dataset.rxSection === section;
      navItem.classList.toggle("is-active", isActive);
      if (isActive) {
        navItem.setAttribute("aria-current", "page");
      } else {
        navItem.removeAttribute("aria-current");
      }
    });

    views.forEach((view) => {
      view.hidden = view.dataset.rxView !== section;
    });

    if (section === "appointments") {
      renderAppointments();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      switchSection(item.dataset.rxSection);
    });
  });

  container.querySelector("#rxLogoutButton").addEventListener("click", onLogout);
}
