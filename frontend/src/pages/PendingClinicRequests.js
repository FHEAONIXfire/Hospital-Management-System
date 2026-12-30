import { SA_PAGE_SIZE } from "../scripts/demo-data.js";
import { escapeHtml, getPinIconHtml, getStatusBadgeHtml } from "../components/StatusBadge.js";
import { setSummaryValue } from "../components/StatCard.js";
import { renderTableBody } from "../components/DataTable.js";
import { renderPagination } from "../components/Pagination.js";
import { renderActionDropdown } from "../components/ActionDropdown.js";
import { bindSearchBar } from "../components/SearchBar.js";

export function renderPendingRequests(saState, onOpenActionModal, onOpenDetails) {
  const pendingTabs = Array.from(document.querySelectorAll("[data-pending-tab]"));
  const pendingTableBody = document.getElementById("pendingTableBody");
  const pendingPageInfo = document.getElementById("pendingPageInfo");
  const pendingPagination = document.getElementById("pendingPagination");

  const pendingCount = saState.clinics.filter((c) => c.registrationStatus === "Pending").length;
  const holdCount = saState.clinics.filter((c) => c.registrationStatus === "Hold").length;
  const declinedCount = saState.clinics.filter((c) => c.registrationStatus === "Declined").length;

  setSummaryValue("pendingKpiCount", pendingCount);
  setSummaryValue("holdKpiCount", holdCount);
  setSummaryValue("declinedKpiCount", declinedCount);

  pendingTabs.forEach((tab) => {
    const active = tab.dataset.pendingTab === saState.pendingTab;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  const query = saState.pendingSearch.trim().toLowerCase();
  const filtered = saState.clinics.filter((c) => {
    if (c.registrationStatus !== saState.pendingTab) {
      return false;
    }
    if (!query) {
      return true;
    }
    const text = `${c.ownerName} ${c.clinicName} ${c.city} ${c.area}`.toLowerCase();
    return text.includes(query);
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / SA_PAGE_SIZE));
  if (saState.pendingPage > totalPages) {
    saState.pendingPage = totalPages;
  }

  const startIndex = (saState.pendingPage - 1) * SA_PAGE_SIZE;
  const pageItems = filtered.slice(startIndex, startIndex + SA_PAGE_SIZE);

  if (!pageItems.length) {
    renderTableBody(pendingTableBody, "", 6, "No clinic requests match the current filter.");
    pendingPageInfo.textContent = "Showing 0 of 0 requests";
  } else {
    const rowsHtml = pageItems.map((c) => `
      <tr>
        <td class="sa-cell-strong">${escapeHtml(c.ownerName)}</td>
        <td><button type="button" class="sa-clinic-link" data-open-details="${escapeHtml(c.id)}" aria-label="View details for ${escapeHtml(c.clinicName)}">${escapeHtml(c.clinicName)}</button></td>
        <td>${escapeHtml(c.city)}</td>
        <td><span class="sa-area-cell">${getPinIconHtml()}${escapeHtml(c.area)}</span></td>
        <td>${getStatusBadgeHtml(c.registrationStatus)}</td>
        <td class="sa-col-right">
          <div class="sa-request-actions">
            <button type="button" class="sa-link-btn" data-open-details="${escapeHtml(c.id)}">View Details</button>
            ${renderActionDropdown(c, saState.openMenuId === c.id)}
          </div>
        </td>
      </tr>
    `).join("");

    renderTableBody(pendingTableBody, rowsHtml, 6, "");
    pendingPageInfo.textContent = `Showing ${startIndex + 1} to ${startIndex + pageItems.length} of ${filtered.length} requests`;

    pendingTableBody.querySelectorAll("[data-menu-toggle]").forEach((btn) => {
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        const id = btn.dataset.menuToggle;
        saState.openMenuId = saState.openMenuId === id ? null : id;
        renderPendingRequests(saState, onOpenActionModal, onOpenDetails);
      });
    });

    pendingTableBody.querySelectorAll("[data-open-details]").forEach((btn) => {
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        saState.openMenuId = null;
        onOpenDetails(btn.dataset.openDetails, btn);
      });
    });

    pendingTableBody.querySelectorAll("[data-row-action]").forEach((btn) => {
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        saState.openMenuId = null;
        onOpenActionModal(btn.dataset.clinicId, btn.dataset.rowAction);
      });
    });
  }

  renderPagination(pendingPagination, saState.pendingPage, totalPages, (page) => {
    saState.pendingPage = page;
    saState.openMenuId = null;
    renderPendingRequests(saState, onOpenActionModal, onOpenDetails);
  });
}

export function initPendingRequests({ saState, onOpenActionModal, onOpenDetails }) {
  const pendingTabs = Array.from(document.querySelectorAll("[data-pending-tab]"));

  pendingTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      saState.pendingTab = tab.dataset.pendingTab;
      saState.pendingPage = 1;
      saState.openMenuId = null;
      renderPendingRequests(saState, onOpenActionModal, onOpenDetails);
    });
  });

  bindSearchBar("pendingSearchInput", (value) => {
    saState.pendingSearch = value;
    saState.pendingPage = 1;
    renderPendingRequests(saState, onOpenActionModal, onOpenDetails);
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".sa-action-wrap") && saState.openMenuId !== null) {
      saState.openMenuId = null;
      renderPendingRequests(saState, onOpenActionModal, onOpenDetails);
    }
  });
}
