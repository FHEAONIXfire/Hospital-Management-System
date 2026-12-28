import { SA_PAGE_SIZE } from "../scripts/demo-data.js";
import { escapeHtml, getPinIconHtml, getStatusBadgeHtml } from "../components/StatusBadge.js";
import { setSummaryValue } from "../components/StatCard.js";
import { renderTableBody } from "../components/DataTable.js";
import { renderPagination } from "../components/Pagination.js";
import { bindSearchBar } from "../components/SearchBar.js";

export function renderExistingClinics(saState, onOpenClinic) {
  const existingTableBody = document.getElementById("existingTableBody");
  const existingPageInfo = document.getElementById("existingPageInfo");
  const existingPagination = document.getElementById("existingPagination");
  const existingClinicCountLabel = document.getElementById("existingClinicCountLabel");

  const approvedAll = saState.clinics.filter((c) => c.registrationStatus === "Approved");
  const activeCount = approvedAll.filter((c) => c.subscriptionStatus === "Active").length;
  const inactiveCount = approvedAll.filter((c) => c.subscriptionStatus === "Inactive").length;

  setSummaryValue("existingTotalKpi", approvedAll.length);
  setSummaryValue("existingActiveKpi", activeCount);
  setSummaryValue("existingInactiveKpi", inactiveCount);

  const query = saState.existingSearch.trim().toLowerCase();
  const filtered = approvedAll.filter((c) => {
    if (!query) {
      return true;
    }
    const text = `${c.ownerName} ${c.clinicName} ${c.city} ${c.area} ${c.subscriptionStatus} ${c.registrationStatus}`.toLowerCase();
    return text.includes(query);
  });

  existingClinicCountLabel.textContent = `${filtered.length} ${filtered.length === 1 ? "clinic" : "clinics"}`;

  const totalPages = Math.max(1, Math.ceil(filtered.length / SA_PAGE_SIZE));
  if (saState.existingPage > totalPages) {
    saState.existingPage = totalPages;
  }

  const startIndex = (saState.existingPage - 1) * SA_PAGE_SIZE;
  const pageItems = filtered.slice(startIndex, startIndex + SA_PAGE_SIZE);

  if (!pageItems.length) {
    renderTableBody(existingTableBody, "", 6, "No approved clinics match your search.");
    existingPageInfo.textContent = "Showing 0 of 0 approved clinics";
  } else {
    const rowsHtml = pageItems.map((c) => `
      <tr class="is-clickable" data-open-clinic="${escapeHtml(c.id)}">
        <td class="sa-cell-strong">${escapeHtml(c.ownerName)}</td>
        <td><button type="button" class="sa-clinic-link" data-open-clinic="${escapeHtml(c.id)}">${escapeHtml(c.clinicName)}</button></td>
        <td>${escapeHtml(c.city)}</td>
        <td><span class="sa-area-cell">${getPinIconHtml()}${escapeHtml(c.area)}</span></td>
        <td>${getStatusBadgeHtml(c.subscriptionStatus)}</td>
        <td>${getStatusBadgeHtml("Approved")}</td>
      </tr>
    `).join("");

    renderTableBody(existingTableBody, rowsHtml, 6, "");
    existingPageInfo.textContent = `Showing ${startIndex + 1} to ${startIndex + pageItems.length} of ${filtered.length} approved clinics`;

    existingTableBody.querySelectorAll("[data-open-clinic]").forEach((el) => {
      el.addEventListener("click", () => onOpenClinic(el.dataset.openClinic));
    });
  }

  renderPagination(existingPagination, saState.existingPage, totalPages, (page) => {
    saState.existingPage = page;
    renderExistingClinics(saState, onOpenClinic);
  });
}

export function initExistingClinics({ saState, onOpenClinic, onRefresh, onShowError }) {
  const existingRefreshBtn = document.getElementById("existingRefreshBtn");
  const existingErrorBtn = document.getElementById("existingErrorBtn");

  bindSearchBar("existingSearchInput", (value) => {
    saState.existingSearch = value;
    saState.existingPage = 1;
    renderExistingClinics(saState, onOpenClinic);
  });

  existingRefreshBtn.addEventListener("click", onRefresh);
  existingErrorBtn.addEventListener("click", onShowError);
}
