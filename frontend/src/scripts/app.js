import { INITIAL_CLINICS } from "./demo-data.js";
import { initSidebar } from "../components/Sidebar.js";
import { initTopbar } from "../components/Topbar.js";
import { initLoginPage } from "../pages/Login.js";
import { initClinicRegistration } from "../pages/ClinicRegistration.js";
import { initDashboard, renderDashboard } from "../pages/Dashboard.js";
import { initPendingRequests, renderPendingRequests } from "../pages/PendingClinicRequests.js";
import { initExistingClinics, renderExistingClinics } from "../pages/ExistingClinics.js";
import { initSubscriptionHistory, renderSubscriptionHistory } from "../pages/SubscriptionHistory.js";
import { initClinicAdmin } from "../pages/clinic-admin/ClinicAdmin.js";
import { initReceptionistDashboard } from "../pages/receptionist/Receptionist.js";
import { initDoctorDashboard } from "../pages/doctor/Doctor.js";
import { getDoctorByMobile } from "./clinic-data.js";
const loginLayout = document.getElementById("loginLayout");
const registrationLayout = document.getElementById("registrationLayout");
const superAdminLayout = document.getElementById("superAdminLayout");
const receptionistLayout = document.getElementById("receptionistLayout");
const doctorLayout = document.getElementById("doctorLayout");

const saSections = {
  dashboard: document.getElementById("saDashboardView"),
  pending: document.getElementById("saPendingView"),
  existing: document.getElementById("saExistingView"),
  history: document.getElementById("saHistoryView")
};

const saErrorBanner = document.getElementById("saErrorBanner");
const saErrorRetryBtn = document.getElementById("saErrorRetryBtn");
const saErrorDismissBtn = document.getElementById("saErrorDismissBtn");

const saActionModal = document.getElementById("saActionModal");
const saModalTitle = document.getElementById("saModalTitle");
const saModalDesc = document.getElementById("saModalDesc");
const saModalReasonWrap = document.getElementById("saModalReasonWrap");
const saModalReason = document.getElementById("saModalReason");
const saModalCloseBtn = document.getElementById("saModalCloseBtn");
const saModalCancelBtn = document.getElementById("saModalCancelBtn");
const saModalConfirmBtn = document.getElementById("saModalConfirmBtn");
const saApplicationDetailsModal = document.getElementById("saApplicationDetailsModal");
const saApplicationDetailsCloseBtn = document.getElementById("saApplicationDetailsCloseBtn");
const saApplicationDocuments = document.getElementById("saApplicationDocuments");
const saApplicationDocumentsEmpty = document.getElementById("saApplicationDocumentsEmpty");
const saToast = document.getElementById("saToast");

const pendingSearchInput = document.getElementById("pendingSearchInput");
const historyPlanSearch = document.getElementById("historyPlanSearch");

const saState = {
  clinics: INITIAL_CLINICS.map((c) => ({
    ...c,
    currentSubscription: c.currentSubscription ? { ...c.currentSubscription } : null,
    subscriptionHistory: c.subscriptionHistory.map((h) => ({ ...h }))
  })),
  section: "dashboard",
  pendingTab: "Pending",
  pendingSearch: "",
  pendingPage: 1,
  existingSearch: "",
  existingPage: 1,
  selectedClinicId: "app-1",
  historyClinicSearch: "",
  historyFilter: "All",
  historyPlanSearch: "",
  openMenuId: null,
  modalTargetId: null,
  modalAction: null,
  applicationDetailsId: null
};

let toastTimer = null;
let applicationDetailsReturnFocus = null;

function showToast(message) {
  saToast.textContent = message;
  saToast.hidden = false;
  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  toastTimer = setTimeout(() => {
    saToast.hidden = true;
  }, 3000);
}

function openActionModal(clinicId, action) {
  const clinic = saState.clinics.find((c) => c.id === clinicId);
  if (!clinic) {
    return;
  }

  closeApplicationDetails();
  saState.modalTargetId = clinicId;
  saState.modalAction = action;
  saModalReason.value = "";

  if (action === "Approve") {
    saModalTitle.textContent = "Approve Clinic Request";
    saModalDesc.textContent = `Approve ${clinic.clinicName} (${clinic.ownerName}) and add it to Existing Clinics? Its subscription status will remain separate as Inactive until a plan is activated.`;
    saModalReasonWrap.hidden = true;
    saModalConfirmBtn.textContent = "Approve Clinic";
  } else if (action === "Hold") {
    saModalTitle.textContent = "Put Request On Hold";
    saModalDesc.textContent = `Move ${clinic.clinicName} to the Hold queue while verification or documents are pending?`;
    saModalReasonWrap.hidden = false;
    saModalConfirmBtn.textContent = "Put On Hold";
  } else {
    saModalTitle.textContent = "Decline Clinic Request";
    saModalDesc.textContent = `Decline registration request for ${clinic.clinicName} (${clinic.ownerName})?`;
    saModalReasonWrap.hidden = false;
    saModalConfirmBtn.textContent = "Decline Request";
  }

  saActionModal.hidden = false;
}

function getApplicationField(clinic, ...keys) {
  for (const key of keys) {
    const value = clinic[key];
    if (typeof value === "string" && value.trim()) {
      return value;
    }
    if (typeof value === "number") {
      return String(value);
    }
    if (value instanceof Date && !Number.isNaN(value.getTime())) {
      return value.toLocaleDateString();
    }
    if ((key === "id" || key === "_id") && value && typeof value.toString === "function") {
      return value.toString();
    }
  }
  return "Not provided";
}

function renderApplicationDocuments(clinic) {
  const documents = Array.isArray(clinic.registrationDocuments) && clinic.registrationDocuments.length
    ? clinic.registrationDocuments
    : Array.isArray(clinic.documents)
      ? clinic.documents
      : [];

  saApplicationDocuments.replaceChildren();
  saApplicationDocumentsEmpty.hidden = documents.length > 0;
  saApplicationDocuments.hidden = documents.length === 0;

  documents.forEach((documentRecord) => {
    const item = document.createElement("li");
    const name = typeof documentRecord === "string"
      ? documentRecord
      : documentRecord?.name || documentRecord?.originalName || documentRecord?.fileName || documentRecord?.filename;
    item.textContent = typeof name === "string" && name.trim() ? name : "Not provided";
    saApplicationDocuments.appendChild(item);
  });
}

function openApplicationDetails(clinicId, trigger) {
  const clinic = saState.clinics.find((item) => item.id === clinicId);
  if (!clinic) {
    return;
  }

  saState.applicationDetailsId = clinicId;
  applicationDetailsReturnFocus = trigger;
  document.getElementById("saApplicationId").textContent = getApplicationField(clinic, "id", "_id");
  document.getElementById("saApplicationClinicName").textContent = getApplicationField(clinic, "clinicName");
  document.getElementById("saApplicationCity").textContent = getApplicationField(clinic, "city");
  document.getElementById("saApplicationArea").textContent = getApplicationField(clinic, "area");
  document.getElementById("saApplicationAddress").textContent = getApplicationField(clinic, "address", "streetAddress");
  document.getElementById("saApplicationOwnerName").textContent = getApplicationField(clinic, "ownerName");
  document.getElementById("saApplicationOwnerMobile").textContent = getApplicationField(clinic, "phone", "mobileNumber", "ownerMobile");
  document.getElementById("saApplicationOwnerEmail").textContent = getApplicationField(clinic, "ownerEmail", "email");
  document.getElementById("saApplicationSubmittedAt").textContent = getApplicationField(clinic, "submittedAt", "submissionDate");
  document.getElementById("saApplicationRegistrationNumber").textContent = getApplicationField(clinic, "registrationNumber");

  const status = getApplicationField(clinic, "registrationStatus");
  const statusBadge = document.getElementById("saApplicationRegistrationStatus");
  const statusClasses = {
    Pending: "is-pending",
    Hold: "is-hold",
    Declined: "is-declined",
    Approved: "is-approved"
  };
  statusBadge.className = `sa-badge ${statusClasses[status] || "is-inactive"}`;
  statusBadge.textContent = status;
  renderApplicationDocuments(clinic);

  saApplicationDetailsModal.hidden = false;
  saApplicationDetailsCloseBtn.focus();
}

function closeApplicationDetails() {
  if (saApplicationDetailsModal.hidden) {
    return;
  }
  saApplicationDetailsModal.hidden = true;
  saState.applicationDetailsId = null;
  if (applicationDetailsReturnFocus?.isConnected) {
    applicationDetailsReturnFocus.focus();
  }
  applicationDetailsReturnFocus = null;
}

function closeActionModal() {
  saActionModal.hidden = true;
  saState.modalTargetId = null;
  saState.modalAction = null;
}

function applyModalAction() {
  const clinic = saState.clinics.find((c) => c.id === saState.modalTargetId);
  const action = saState.modalAction;
  if (!clinic || !action) {
    closeActionModal();
    return;
  }

  if (action === "Approve") {
    clinic.registrationStatus = "Approved";
    showToast(`${clinic.clinicName} approved and added to Existing Clinics.`);
  } else if (action === "Hold") {
    clinic.registrationStatus = "Hold";
    showToast(`${clinic.clinicName} moved to On Hold.`);
  } else if (action === "Decline") {
    clinic.registrationStatus = "Declined";
    showToast(`${clinic.clinicName} moved to Declined.`);
  }

  closeActionModal();
  renderAllSaViews();
}

function openApprovedClinic(clinicId) {
  saState.selectedClinicId = clinicId;
  saState.historyFilter = "All";
  saState.historyPlanSearch = "";
  historyPlanSearch.value = "";
  switchSaSection("history");
}

function openRequestClinic(clinic) {
  saState.pendingTab = clinic.registrationStatus;
  saState.pendingSearch = clinic.clinicName;
  saState.pendingPage = 1;
  pendingSearchInput.value = clinic.clinicName;
  switchSaSection("pending");
}

const sidebar = initSidebar({
  onSelectSection: switchSaSection,
  onLogout: logoutSuperAdmin
});

const topbar = initTopbar({
  saState,
  onOpenApproved: openApprovedClinic,
  onOpenRequest: openRequestClinic,
  onSwitchSection: switchSaSection
});

function renderAllSaViews() {
  renderDashboard(saState);
  renderPendingRequests(saState, openActionModal, openApplicationDetails);
  renderExistingClinics(saState, openApprovedClinic);
  renderSubscriptionHistory(saState);
  topbar.renderNotifications();
}

function switchSaSection(section) {
  saState.section = section;
  saState.openMenuId = null;
  topbar.closePopovers();
  sidebar.setSidebarOpen(false);

  Object.keys(saSections).forEach((key) => {
    saSections[key].hidden = key !== section;
  });

  sidebar.updateActiveNav(section);
  renderAllSaViews();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openSuperAdminDashboard() {
  loginLayout.hidden = true;
  registrationLayout.hidden = true;
  superAdminLayout.hidden = false;
  saErrorBanner.hidden = true;
  switchSaSection("dashboard");
}

function returnToLogin() {
  registrationLayout.hidden = true;
  superAdminLayout.hidden = true;
  receptionistLayout.hidden = true;
  doctorLayout.hidden = true;
  loginLayout.hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openReceptionistDashboard() {
  loginLayout.hidden = true;
  registrationLayout.hidden = true;
  superAdminLayout.hidden = true;
  receptionistLayout.hidden = false;
  initReceptionistDashboard({
    container: receptionistLayout,
    onLogout: () => {
      loginPage.resetToLoginCard();
      returnToLogin();
    }
  });
}

function openDoctorDashboard({ mobileNumber, countryCode }) {
  const doctor = getDoctorByMobile(mobileNumber, countryCode);
  if (!doctor) {
    return false;
  }

  loginLayout.hidden = true;
  registrationLayout.hidden = true;
  superAdminLayout.hidden = true;
  receptionistLayout.hidden = true;
  doctorLayout.hidden = false;
  initDoctorDashboard({
    container: doctorLayout,
    doctorId: doctor.id,
    clinicId: doctor.clinicId,
    onLogout: () => {
      loginPage.resetToLoginCard();
      returnToLogin();
    }
  });
  return true;
}

const loginPage = initLoginPage({
  onOpenRegistration: () => {
    clinicReg.open();
    loginLayout.hidden = true;
    superAdminLayout.hidden = true;
    registrationLayout.hidden = false;
  },
  onSuperAdminLogin: openSuperAdminDashboard,
  onClinicAdminLogin: () => {
    loginLayout.hidden = true;
    registrationLayout.hidden = true;
    superAdminLayout.hidden = true;

    initClinicAdmin();
  },
  onReceptionistLogin: openReceptionistDashboard,
  onDoctorLogin: openDoctorDashboard
});
const clinicReg = initClinicRegistration({
  onReturnToLogin: returnToLogin
});

function logoutSuperAdmin() {
  topbar.closePopovers();
  topbar.clearSearch();
  sidebar.setSidebarOpen(false);
  loginPage.resetToLoginCard();
  returnToLogin();
}

initDashboard({
  onSwitchSection: switchSaSection,
  onOpenDetails: openApplicationDetails
});
initPendingRequests({
  saState,
  onOpenActionModal: openActionModal,
  onOpenDetails: openApplicationDetails
});
initExistingClinics({
  saState,
  onOpenClinic: openApprovedClinic,
  onRefresh: () => {
    saErrorBanner.hidden = true;
    renderAllSaViews();
    showToast("Demonstration clinic data refreshed.");
  },
  onShowError: () => {
    saErrorBanner.hidden = false;
    showToast("Showing simulated error state.");
  }
});
initSubscriptionHistory({
  saState,
  onRefresh: () => {
    saErrorBanner.hidden = true;
    renderSubscriptionHistory(saState);
    showToast("Subscription history refreshed.");
  },
  onShowError: () => {
    saErrorBanner.hidden = false;
    showToast("Showing simulated error state.");
  }
});

saErrorRetryBtn.addEventListener("click", () => {
  saErrorBanner.hidden = true;
  renderAllSaViews();
  showToast("Clinic records reloaded.");
});

saErrorDismissBtn.addEventListener("click", () => {
  saErrorBanner.hidden = true;
});

saModalCloseBtn.addEventListener("click", closeActionModal);
saModalCancelBtn.addEventListener("click", closeActionModal);
saModalConfirmBtn.addEventListener("click", applyModalAction);
saActionModal.addEventListener("click", (event) => {
  if (event.target === saActionModal) {
    closeActionModal();
  }
});

saApplicationDetailsCloseBtn.addEventListener("click", closeApplicationDetails);
saApplicationDetailsModal.addEventListener("click", (event) => {
  if (event.target === saApplicationDetailsModal) {
    closeApplicationDetails();
  }
});
saApplicationDetailsModal.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeApplicationDetails();
  }
});
saApplicationDetailsModal.querySelectorAll("[data-application-action]").forEach((button) => {
  button.addEventListener("click", () => {
    if (saState.applicationDetailsId) {
      openActionModal(saState.applicationDetailsId, button.dataset.applicationAction);
    }
  });
});

renderAllSaViews();
