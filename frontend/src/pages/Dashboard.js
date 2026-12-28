import { escapeHtml, getStatusBadgeHtml } from "../components/StatusBadge.js";
import { setSummaryValue } from "../components/StatCard.js";
import { renderTableBody } from "../components/DataTable.js";

export function renderDashboard(saState) {
  const all = saState.clinics;
  const pending = all.filter((c) => c.registrationStatus === "Pending");
  const hold = all.filter((c) => c.registrationStatus === "Hold");
  const declined = all.filter((c) => c.registrationStatus === "Declined");
  const approved = all.filter((c) => c.registrationStatus === "Approved");
  const activeSubs = approved.filter((c) => c.subscriptionStatus === "Active");
  const inactiveSubs = approved.filter((c) => c.subscriptionStatus === "Inactive");

  setSummaryValue("dashTotalClinics", all.length, "dashTotalClinicsNote", `${approved.length} approved \u00B7 ${pending.length + hold.length + declined.length} requests`);
  setSummaryValue("dashPendingCount", pending.length);
  setSummaryValue("dashApprovedCount", approved.length);
  setSummaryValue("dashActiveSubs", activeSubs.length);
  setSummaryValue("dashInactiveSubs", inactiveSubs.length);
  setSummaryValue("dashDeclinedCount", declined.length, "dashHoldNote", `${hold.length} ${hold.length === 1 ? "request" : "requests"} currently on hold`);

  const recent = all.filter((c) => c.registrationStatus !== "Approved").slice(0, 6);
  const tbody = document.getElementById("dashRecentBody");
  const rowsHtml = recent.map((c) => `
    <tr>
      <td class="sa-cell-strong">${escapeHtml(c.clinicName)}</td>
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

  document.getElementById("dashSubOverview").innerHTML = `
    <div class="sa-sub-bar-block">
      <div class="sa-sub-bar-top">
        <span>Active Subscriptions</span>
        <strong>${activeSubs.length} of ${approved.length} (${activePct}%)</strong>
      </div>
      <div class="sa-progress-track">
        <div class="sa-progress-fill is-green" style="width:${activePct}%"></div>
      </div>
    </div>
    <div class="sa-sub-bar-block">
      <div class="sa-sub-bar-top">
        <span>Inactive Subscriptions</span>
        <strong>${inactiveSubs.length} of ${approved.length} (${inactivePct}%)</strong>
      </div>
      <div class="sa-progress-track">
        <div class="sa-progress-fill is-red" style="width:${inactivePct}%"></div>
      </div>
    </div>
    <div class="sa-sub-bar-block">
      <div class="sa-sub-bar-top">
        <span>Pending Approval Queue</span>
        <strong>${pending.length} requests (${pendingPct}%)</strong>
      </div>
      <div class="sa-progress-track">
        <div class="sa-progress-fill is-amber" style="width:${pendingPct}%"></div>
      </div>
    </div>
  `;
}

export function initDashboard({ onSwitchSection }) {
  document.getElementById("dashGoPendingBtn").addEventListener("click", () => onSwitchSection("pending"));
  document.getElementById("dashViewAllPendingBtn").addEventListener("click", () => onSwitchSection("pending"));
  document.getElementById("dashViewHistoryBtn").addEventListener("click", () => onSwitchSection("history"));
}
