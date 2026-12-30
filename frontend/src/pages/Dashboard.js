import { escapeHtml, getStatusBadgeHtml } from "../components/StatusBadge.js";
import { setSummaryValue } from "../components/StatCard.js";
import { renderTableBody } from "../components/DataTable.js";

function isValidCalendarDate(year, month, day) {
  if (month < 1 || month > 12 || day < 1) {
    return false;
  }

  const isLeapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
  const daysInMonth = [31, isLeapYear ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return day <= daysInMonth[month - 1];
}

function getSubmittedAtTimestamp(value) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? null : value.getTime();
  }
  if (typeof value !== "string" || !value.trim()) {
    return null;
  }

  const submittedAt = value.trim();
  const isoDate = submittedAt.match(/^(\d{4})-(\d{2})-(\d{2})(?:T|$)/i);
  if (isoDate && !isValidCalendarDate(Number(isoDate[1]), Number(isoDate[2]), Number(isoDate[3]))) {
    return null;
  }

  const namedDate = submittedAt.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})(?:\s|$)/);
  if (namedDate) {
    const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
    const month = months.indexOf(namedDate[2].slice(0, 3).toLowerCase()) + 1;
    if (!isValidCalendarDate(Number(namedDate[3]), month, Number(namedDate[1]))) {
      return null;
    }
  }

  const timestamp = Date.parse(submittedAt);
  return Number.isNaN(timestamp) ? null : timestamp;
}

export function getMostRecentApplications(clinics) {
  return clinics
    .filter((clinic) => clinic.registrationStatus !== "Approved")
    .map((clinic, index) => ({
      clinic,
      index,
      timestamp: getSubmittedAtTimestamp(clinic.submittedAt)
    }))
    .sort((a, b) => {
      if (a.timestamp === null) {
        return b.timestamp === null ? a.index - b.index : 1;
      }
      if (b.timestamp === null) {
        return -1;
      }
      return b.timestamp - a.timestamp || a.index - b.index;
    })
    .slice(0, 6)
    .map(({ clinic }) => clinic);
}

export function renderDashboard(saState) {
  const all = saState.clinics;
  const pending = all.filter((c) => c.registrationStatus === "Pending");
  const hold = all.filter((c) => c.registrationStatus === "Hold");
  const declined = all.filter((c) => c.registrationStatus === "Declined");
  const approved = all.filter((c) => c.registrationStatus === "Approved");
  const activeSubs = approved.filter((c) => c.subscriptionStatus === "Active");
  const inactiveSubs = approved.filter((c) => c.subscriptionStatus === "Inactive");

  setSummaryValue("dashTotalClinics", all.length, "dashTotalClinicsNote", `${approved.length} approved \u00B7 ${all.length - approved.length} applications`);
  setSummaryValue("dashPendingCount", pending.length);
  setSummaryValue("dashHoldCount", hold.length);
  setSummaryValue("dashApprovedCount", approved.length);
  setSummaryValue("dashActiveSubs", activeSubs.length);
  setSummaryValue("dashInactiveSubs", inactiveSubs.length);
  setSummaryValue("dashDeclinedCount", declined.length);

  const recent = getMostRecentApplications(all);
  const tbody = document.getElementById("dashRecentBody");
  tbody.closest(".sa-card").querySelector(".sa-card-sub").textContent =
    "The six newest non-approved clinic applications.";
  const rowsHtml = recent.map((c) => `
    <tr>
      <td><button type="button" class="sa-clinic-link" data-recent-clinic-id="${escapeHtml(c.id)}">${escapeHtml(c.clinicName)}</button></td>
      <td>${escapeHtml(c.ownerName)}</td>
      <td>${escapeHtml(c.city)}</td>
      <td>${getStatusBadgeHtml(c.registrationStatus)}</td>
      <td>${escapeHtml(c.submittedAt)}</td>
    </tr>
  `).join("");
  renderTableBody(tbody, rowsHtml, 5, "All clinic registration requests have been reviewed.");

  const totalApproved = approved.length || 1;
  const activePct = Math.round((activeSubs.length / totalApproved) * 100);
  const inactivePct = Math.round((inactiveSubs.length / totalApproved) * 100);
  const pendingPct = Math.round((pending.length / (all.length || 1)) * 100);

  const subOverview = document.getElementById("dashSubOverview");
  subOverview.closest(".sa-card").querySelector(".sa-card-sub").textContent =
    "Subscriptions and the pending approval queue.";
  subOverview.innerHTML = `
    <div class="sa-sub-bar-block">
      <div class="sa-sub-bar-top">
        <span>Active Subscriptions</span>
        <strong>${activeSubs.length} of ${approved.length} approved clinics (${activePct}%)</strong>
      </div>
      <div class="sa-progress-track">
        <div class="sa-progress-fill is-green" style="width:${activePct}%"></div>
      </div>
    </div>
    <div class="sa-sub-bar-block">
      <div class="sa-sub-bar-top">
        <span>Inactive Subscriptions</span>
        <strong>${inactiveSubs.length} of ${approved.length} approved clinics (${inactivePct}%)</strong>
      </div>
      <div class="sa-progress-track">
        <div class="sa-progress-fill is-red" style="width:${inactivePct}%"></div>
      </div>
    </div>
    <div class="sa-sub-bar-block">
      <div class="sa-sub-bar-top">
        <span>Pending Approval Queue</span>
        <strong>${pending.length} of ${all.length} clinic records (${pendingPct}%)</strong>
      </div>
      <div class="sa-progress-track">
        <div class="sa-progress-fill is-amber" style="width:${pendingPct}%"></div>
      </div>
    </div>
  `;
}

export function initDashboard({ onSwitchSection, onOpenDetails }) {
  document.getElementById("dashRecentBody").addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-recent-clinic-id]");
    if (trigger) {
      onOpenDetails(trigger.dataset.recentClinicId, trigger);
    }
  });

  document.getElementById("dashGoPendingBtn").addEventListener("click", () => onSwitchSection("pending"));
  document.getElementById("dashViewAllPendingBtn").addEventListener("click", () => onSwitchSection("pending"));
  document.getElementById("dashViewHistoryBtn").addEventListener("click", () => onSwitchSection("history"));
}
