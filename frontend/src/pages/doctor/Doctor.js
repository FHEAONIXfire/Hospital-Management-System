import { escapeHtml } from "../../components/StatusBadge.js";
import {
  getDoctorByMobile,
  getAppointments,
  getDoctorById,
  updateAppointment,
  updateDoctor
} from "../../scripts/clinic-data.js";

const statusClasses = {
  "In Queue": "is-queue",
  "In Progress": "is-progress",
  Completed: "is-completed",
  Cancelled: "is-cancelled"
};

function getLocalDateString() {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function initDoctorDashboard({ container, doctorId, clinicId, onLogout }) {
  let doctor = getDoctorById(doctorId, clinicId);
  if (!doctor) {
    throw new Error("Unable to load the Doctor profile for this clinic.");
  }

  container.innerHTML = `
    <div class="doc-layout">
      <aside class="doc-sidebar" aria-label="Doctor navigation">
        <div>
          <div class="doc-brand">
            <span class="doc-brand-mark" aria-hidden="true">+</span>
            <span class="doc-brand-copy">
              <span class="doc-brand-name">ClinicX</span>
              <span class="doc-brand-subtitle">Doctor Portal</span>
            </span>
          </div>
          <nav class="doc-navigation" aria-label="Dashboard sections">
            <button type="button" class="doc-nav-item is-active" data-doc-section="appointments" aria-current="page">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect x="3.5" y="5" width="17" height="15.5" rx="2" stroke="currentColor" stroke-width="1.8"/>
                <path d="M7.5 3.5V6.5M16.5 3.5V6.5M3.5 9.5H20.5M8 13H11M8 16.5H15" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
              <span>Today Appointments</span>
            </button>
            <button type="button" class="doc-nav-item" data-doc-section="settings">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="8" r="3.5" stroke="currentColor" stroke-width="1.8"/>
                <path d="M4.5 20C4.5 15.9 7.9 12.5 12 12.5S19.5 15.9 19.5 20" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
              <span>Settings</span>
            </button>
          </nav>
        </div>
        <div class="doc-sidebar-note"><span class="doc-sidebar-note-mark" aria-hidden="true">+</span><span>ClinicX Doctor</span></div>
      </aside>

      <main class="doc-main">
        <header class="doc-topbar">
          <div class="doc-welcome">
            <h1 id="docWelcomeHeading">Welcome, ${escapeHtml(doctor.name)}!</h1>
            <p>Manage your consultations and patient queue</p>
          </div>
          <button type="button" class="doc-logout-button" id="docLogoutButton">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M10 4H6C4.9 4 4 4.9 4 6V18C4 19.1 4.9 20 6 20H10M15 8L19 12L15 16M9 12H19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span>Logout</span>
          </button>
        </header>

        <div class="doc-content">
          <section class="doc-section" data-doc-view="appointments">
            <div class="doc-page-heading">
              <span class="doc-eyebrow">Doctor dashboard</span>
              <h2>Today's Appointments</h2>
              <p id="docTodayDate"></p>
              <p class="doc-message" id="docMessage" role="status" aria-live="polite" hidden></p>
            </div>

            <div class="doc-queue-toolbar">
              <div>
                <h3>Patient Queue</h3>
                <p>Appointments assigned to you for today.</p>
              </div>
              <button type="button" class="doc-primary-button" id="docNextButton">Next</button>
            </div>

            <div class="doc-appointments-card">
              <div class="doc-table-wrap">
                <table class="doc-appointment-table">
                  <thead>
                    <tr>
                      <th scope="col">Patient Name</th>
                      <th scope="col">Token Number</th>
                      <th scope="col">Status</th>
                      <th scope="col">Update</th>
                      <th scope="col">Prescription</th>
                      <th scope="col">Notes</th>
                    </tr>
                  </thead>
                  <tbody id="docAppointmentTableBody"></tbody>
                </table>
              </div>
            </div>

            <section class="doc-editor-panel" id="docEditorPanel" aria-live="polite" hidden></section>
          </section>

          <section class="doc-section" data-doc-view="settings" hidden>
            <div class="doc-page-heading">
              <span class="doc-eyebrow">Doctor dashboard</span>
              <h2>Doctor Settings</h2>
              <p>Manage your profile details.</p>
            </div>
            <form class="doc-settings-card" id="docSettingsForm" novalidate>
              <div class="doc-settings-heading">
                <h3>Profile Details</h3>
                <p>Your profile is used for ClinicX demo login and appointments.</p>
              </div>
              <div class="doc-form-grid">
                <div class="doc-form-field">
                  <label for="docProfileName">Doctor Name</label>
                  <input id="docProfileName" name="name" type="text" autocomplete="name" required>
                </div>
                <div class="doc-form-field">
                  <label for="docProfileSpecialization">Specialization</label>
                  <input id="docProfileSpecialization" name="specialization" type="text" required>
                </div>
                <div class="doc-form-field">
                  <label for="docProfileMobile">Mobile Number</label>
                  <input id="docProfileMobile" name="mobileNumber" type="tel" inputmode="numeric" maxlength="10" pattern="[0-9]{10}" autocomplete="tel-national" required>
                </div>
              </div>
              <p class="doc-form-feedback" id="docSettingsMessage" role="status" aria-live="polite" hidden></p>
              <div class="doc-form-actions">
                <button type="submit" class="doc-primary-button">Submit</button>
              </div>
            </form>
          </section>
        </div>
      </main>
    </div>
  `;

  const navItems = Array.from(container.querySelectorAll("[data-doc-section]"));
  const views = Array.from(container.querySelectorAll("[data-doc-view]"));
  const appointmentTableBody = container.querySelector("#docAppointmentTableBody");
  const editorPanel = container.querySelector("#docEditorPanel");
  const message = container.querySelector("#docMessage");
  const settingsForm = container.querySelector("#docSettingsForm");
  const settingsMessage = container.querySelector("#docSettingsMessage");
  const profileNameInput = container.querySelector("#docProfileName");
  const profileSpecializationInput = container.querySelector("#docProfileSpecialization");
  const profileMobileInput = container.querySelector("#docProfileMobile");

  function getDoctorAppointments() {
    return getAppointments().filter((appointment) =>
      appointment.doctorId === doctorId &&
      appointment.clinicId === clinicId &&
      appointment.appointmentDate === getLocalDateString()
    ).sort((first, second) => first.tokenId - second.tokenId);
  }

  function setMessage(target, text, isError = false) {
    target.textContent = text;
    target.hidden = !text;
    target.classList.toggle("is-error", isError);
  }

  function renderAppointments() {
    const appointments = getDoctorAppointments();
    container.querySelector("#docTodayDate").textContent =
      new Intl.DateTimeFormat("en", { dateStyle: "full" }).format(new Date());

    if (!appointments.length) {
      appointmentTableBody.innerHTML = `
        <tr><td class="doc-empty-state" colspan="6">No appointments are assigned to you today.</td></tr>
      `;
      return;
    }

    appointmentTableBody.innerHTML = appointments.map((appointment) => {
      const canUpdate = appointment.status === "In Queue" || appointment.status === "In Progress";
      const updateLabel = appointment.status === "In Queue"
        ? "Start"
        : appointment.status === "In Progress" ? "Complete" : "Update";
      return `
        <tr>
          <td class="doc-patient-name">${escapeHtml(appointment.patientName)}</td>
          <td><span class="doc-token">Token ${escapeHtml(appointment.tokenId)}</span></td>
          <td>
            <span class="doc-status ${statusClasses[appointment.status] || ""}">
              <span class="doc-status-dot" aria-hidden="true"></span>
              ${escapeHtml(appointment.status)}
            </span>
          </td>
          <td>
            <button type="button" class="doc-table-button" data-doc-action="update" data-doc-appointment-id="${escapeHtml(appointment.id)}" ${canUpdate ? "" : "disabled"}>
              ${updateLabel}
            </button>
          </td>
          <td>
            <button type="button" class="doc-table-button" data-doc-action="prescription" data-doc-appointment-id="${escapeHtml(appointment.id)}">
              ${appointment.prescription ? "View / Edit" : "Add"}
            </button>
          </td>
          <td>
            <button type="button" class="doc-table-button" data-doc-action="notes" data-doc-appointment-id="${escapeHtml(appointment.id)}">
              ${appointment.notes ? "View / Edit" : "Add"}
            </button>
          </td>
        </tr>
      `;
    }).join("");
  }

  function findDoctorAppointment(appointmentId) {
    return getAppointments().find((appointment) =>
      appointment.id === appointmentId &&
      appointment.doctorId === doctorId &&
      appointment.clinicId === clinicId
    );
  }

  function closeCurrentQueueItems() {
    getAppointments()
      .filter((appointment) =>
        appointment.doctorId === doctorId &&
        appointment.clinicId === clinicId &&
        appointment.status === "In Progress"
      )
      .forEach((appointment) => {
        updateAppointment(appointment.id, { status: "Completed" });
      });
  }

  function startAppointment(appointment) {
    if (!appointment || appointment.status !== "In Queue" ||
        appointment.appointmentDate !== getLocalDateString()) {
      return false;
    }

    closeCurrentQueueItems();
    updateAppointment(appointment.id, { status: "In Progress" });
    return true;
  }

  function advanceQueue() {
    const queuedAppointments = getDoctorAppointments()
      .filter((appointment) => appointment.status === "In Queue");
    const nextAppointment = queuedAppointments[0];
    closeCurrentQueueItems();

    if (nextAppointment) {
      updateAppointment(nextAppointment.id, { status: "In Progress" });
      setMessage(message, `${nextAppointment.patientName} is now in progress.`);
    } else {
      setMessage(message, queuedAppointments.length
        ? "No queued appointment is available."
        : "No more queued appointments for today.");
    }

    renderAppointments();
  }

  function renderEditor(type, appointment) {
    const isPrescription = type === "prescription";
    const saved = appointment[type] || {};
    const title = isPrescription ? "Prescription" : "Consultation Notes";
    const fields = isPrescription
      ? `
        <div class="doc-form-field"><label for="docMedicineName">Medicine Name</label><input id="docMedicineName" name="medicineName" value="${escapeHtml(saved.medicineName || "")}" required></div>
        <div class="doc-form-field"><label for="docDosage">Dosage</label><input id="docDosage" name="dosage" value="${escapeHtml(saved.dosage || "")}" placeholder="e.g. 1 tablet" required></div>
        <div class="doc-form-field"><label for="docFrequency">Frequency</label><input id="docFrequency" name="frequency" value="${escapeHtml(saved.frequency || "")}" placeholder="e.g. Twice daily" required></div>
        <div class="doc-form-field"><label for="docDuration">Duration</label><input id="docDuration" name="duration" value="${escapeHtml(saved.duration || "")}" placeholder="e.g. 5 days" required></div>
      `
      : `
        <div class="doc-form-field doc-form-field-wide"><label for="docConsultationNotes">Consultation Notes</label><textarea id="docConsultationNotes" name="consultationNotes" rows="3" required>${escapeHtml(saved.consultationNotes || "")}</textarea></div>
        <div class="doc-form-field doc-form-field-wide"><label for="docFollowUpInstructions">Follow-up Instructions</label><textarea id="docFollowUpInstructions" name="followUpInstructions" rows="3">${escapeHtml(saved.followUpInstructions || "")}</textarea></div>
        <div class="doc-form-field"><label for="docFollowUpDate">Follow-up Date</label><input id="docFollowUpDate" name="followUpDate" type="date" value="${escapeHtml(saved.followUpDate || "")}"></div>
      `;

    editorPanel.innerHTML = `
      <div class="doc-editor-heading">
        <div>
          <h3>${title} for ${escapeHtml(appointment.patientName)}</h3>
          <p>Token ${escapeHtml(appointment.tokenId)} · ${escapeHtml(appointment.appointmentDate)}</p>
        </div>
        <button type="button" class="doc-secondary-button" data-doc-close-editor>Close</button>
      </div>
      <form class="doc-editor-form" data-doc-editor-form="${type}" data-doc-appointment-id="${escapeHtml(appointment.id)}">
        <div class="doc-form-grid">${fields}</div>
        <p class="doc-form-feedback" data-doc-editor-message role="status" aria-live="polite" hidden></p>
        <div class="doc-form-actions">
          <button type="submit" class="doc-primary-button">Save ${isPrescription ? "Prescription" : "Notes"}</button>
        </div>
      </form>
    `;
    editorPanel.hidden = false;
    editorPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function renderSettings() {
    profileNameInput.value = doctor.name;
    profileSpecializationInput.value = doctor.specialization;
    profileMobileInput.value = doctor.mobileNumber;
  }

  function switchSection(section) {
    navItems.forEach((item) => {
      const active = item.dataset.docSection === section;
      item.classList.toggle("is-active", active);
      if (active) {
        item.setAttribute("aria-current", "page");
      } else {
        item.removeAttribute("aria-current");
      }
    });
    views.forEach((view) => {
      view.hidden = view.dataset.docView !== section;
    });
    if (section === "appointments") {
      renderAppointments();
    } else {
      renderSettings();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  container.querySelector("#docLogoutButton").addEventListener("click", onLogout);
  container.querySelector("#docNextButton").addEventListener("click", advanceQueue);

  container.querySelector(".doc-navigation").addEventListener("click", (event) => {
    const button = event.target.closest("[data-doc-section]");
    if (button) {
      switchSection(button.dataset.docSection);
    }
  });

  appointmentTableBody.addEventListener("click", (event) => {
    const button = event.target.closest("[data-doc-action]");
    if (!button) {
      return;
    }

    const appointment = findDoctorAppointment(button.dataset.docAppointmentId);
    if (!appointment) {
      return;
    }

    if (button.dataset.docAction === "prescription" || button.dataset.docAction === "notes") {
      renderEditor(button.dataset.docAction, appointment);
      return;
    }

    if (appointment.status === "In Queue") {
      if (startAppointment(appointment)) {
        setMessage(message, `${appointment.patientName} is now in progress.`);
      }
    } else if (appointment.status === "In Progress") {
      updateAppointment(appointment.id, { status: "Completed" });
      setMessage(message, `${appointment.patientName}'s consultation is complete.`);
    }
    renderAppointments();
  });

  editorPanel.addEventListener("click", (event) => {
    if (event.target.closest("[data-doc-close-editor]")) {
      editorPanel.hidden = true;
      editorPanel.innerHTML = "";
    }
  });

  editorPanel.addEventListener("submit", (event) => {
    const form = event.target.closest("[data-doc-editor-form]");
    if (!form) {
      return;
    }
    event.preventDefault();
    if (!form.reportValidity()) {
      return;
    }

    const appointment = findDoctorAppointment(form.dataset.docAppointmentId);
    if (!appointment) {
      setMessage(message, "This appointment is no longer available.", true);
      return;
    }

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const property = form.dataset.docEditorForm;
    updateAppointment(appointment.id, { [property]: data });
    editorPanel.hidden = true;
    editorPanel.innerHTML = "";
    setMessage(message, `${property === "prescription" ? "Prescription" : "Consultation notes"} saved for ${appointment.patientName}.`);
    renderAppointments();
  });

  profileMobileInput.addEventListener("input", () => {
    profileMobileInput.value = profileMobileInput.value.replace(/\D/g, "").slice(0, 10);
    setMessage(settingsMessage, "");
  });

  settingsForm.addEventListener("submit", (event) => {
    event.preventDefault();
    profileNameInput.setCustomValidity(
      profileNameInput.value.trim() ? "" : "Enter the doctor's name."
    );
    profileSpecializationInput.setCustomValidity(
      profileSpecializationInput.value.trim() ? "" : "Enter a specialization."
    );
    if (!settingsForm.reportValidity()) {
      profileNameInput.setCustomValidity("");
      profileSpecializationInput.setCustomValidity("");
      return;
    }
    profileNameInput.setCustomValidity("");
    profileSpecializationInput.setCustomValidity("");

    const mobileNumber = profileMobileInput.value.trim();
    if (mobileNumber.length !== 10) {
      setMessage(settingsMessage, "Enter a valid 10-digit mobile number.", true);
      return;
    }

    const registeredDoctor = getDoctorByMobile(mobileNumber, doctor.countryCode);
    if (registeredDoctor && registeredDoctor.id !== doctorId) {
      setMessage(settingsMessage, "That mobile number is already registered to another Doctor.", true);
      return;
    }

    const updatedDoctor = updateDoctor(doctorId, clinicId, {
      name: profileNameInput.value.trim(),
      specialization: profileSpecializationInput.value.trim(),
      mobileNumber
    });
    if (!updatedDoctor) {
      setMessage(settingsMessage, "Unable to update this Doctor profile.", true);
      return;
    }

    doctor = updatedDoctor;
    container.querySelector("#docWelcomeHeading").textContent = `Welcome, ${doctor.name}!`;
    setMessage(settingsMessage, "Profile updated successfully.");
  });

  renderAppointments();
}
