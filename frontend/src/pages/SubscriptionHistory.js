import { doctorText, escapeHtml, formatINR, getPinIconHtml, getStatusBadgeHtml } from "../components/StatusBadge.js";
import { renderTableBody } from "../components/DataTable.js";
import { bindSearchBar } from "../components/SearchBar.js";

export function renderSubscriptionHistory(saState) {
  const historyClinicCount = document.getElementById("historyClinicCount");
  const historyClinicList = document.getElementById("historyClinicList");
  const historyFilterBtns = Array.from(document.querySelectorAll("[data-history-filter]"));
  const historyPlanSearch = document.getElementById("historyPlanSearch");
  const historyTableBody = document.getElementById("historyTableBody");

  const approvedAll = saState.clinics.filter((c) => c.registrationStatus === "Approved");
  if (!approvedAll.some((c) => c.id === saState.selectedClinicId) && approvedAll.length > 0) {
    saState.selectedClinicId = approvedAll[0].id;
  }

  const listQuery = saState.historyClinicSearch.trim().toLowerCase();
  const visibleClinics = approvedAll.filter((c) => {
    if (!listQuery) {
      return true;
    }
    return `${c.ownerName} ${c.clinicName} ${c.city} ${c.area}`.toLowerCase().includes(listQuery);
  });

  historyClinicCount.textContent = String(approvedAll.length);

  if (!visibleClinics.length) {
    historyClinicList.innerHTML = '<p class="sa-global-empty">No matching clinics.</p>';
  } else {
    historyClinicList.innerHTML = visibleClinics.map((c) => `
      <button type="button" class="sa-clinic-item${c.id === saState.selectedClinicId ? " is-selected" : ""}" data-select-clinic="${escapeHtml(c.id)}">
        <span class="sa-clinic-item-icon" aria-hidden="true">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
            <path d="M4 21H20M6 21V6C6 4.9 6.9 4 8 4H16C17.1 4 18 4.9 18 6V21M10 9H14M12 7V11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
        </span>
        <span class="sa-clinic-item-copy">
          <strong>${escapeHtml(c.clinicName)}</strong>
          <span class="sa-clinic-item-owner">${escapeHtml(c.ownerName)}</span>
          <span class="sa-clinic-item-loc">${getPinIconHtml()}${escapeHtml(c.area)}, ${escapeHtml(c.city)}</span>
        </span>
      </button>
    `).join("");

    historyClinicList.querySelectorAll("[data-select-clinic]").forEach((btn) => {
      btn.addEventListener("click", () => {
        saState.selectedClinicId = btn.dataset.selectClinic;
        saState.historyFilter = "All";
        saState.historyPlanSearch = "";
        historyPlanSearch.value = "";
        renderSubscriptionHistory(saState);
      });
    });
  }

  const selected = approvedAll.find((c) => c.id === saState.selectedClinicId);
  if (!selected) {
    return;
  }

  document.getElementById("detailOwnerName").textContent = selected.ownerName;
  document.getElementById("detailClinicName").textContent = selected.clinicName;
  document.getElementById("detailCity").textContent = selected.city;
  document.getElementById("detailArea").textContent = selected.area;
  document.getElementById("detailPhone").textContent = selected.phone;

  document.getElementById("detailSubSubtitle").textContent = `Latest subscription plan and capacity for ${selected.clinicName}`;
  document.getElementById("historyTableSub").textContent = `All historical subscription transactions for ${selected.clinicName}`;

  const subBadge = document.getElementById("detailSubBadge");
  subBadge.className = `sa-badge ${selected.subscriptionStatus === "Active" ? "is-active" : "is-inactive"}`;
  subBadge.innerHTML = `<span class="sa-badge-dot"></span>${escapeHtml(selected.subscriptionStatus)}`;

  const subContent = document.getElementById("detailSubContent");
  const subEmpty = document.getElementById("detailSubEmpty");
  if (!selected.currentSubscription) {
    subContent.hidden = true;
    subEmpty.hidden = false;
  } else {
    subContent.hidden = false;
    subEmpty.hidden = true;
    const sub = selected.currentSubscription;
    document.getElementById("detailPlanName").textContent = sub.planName;
    document.getElementById("detailPlanAmount").textContent = formatINR(sub.amountPaid);
    document.getElementById("detailDuration").textContent = sub.duration;
    document.getElementById("detailIncludedDocs").textContent = doctorText(sub.includedDoctors);
    document.getElementById("detailExtraDocs").textContent = doctorText(sub.additionalDoctors);
    document.getElementById("detailTotalCap").textContent = doctorText(sub.totalCapacity);
    document.getElementById("detailStartDate").textContent = sub.startDate;
    document.getElementById("detailNextRenewal").textContent = sub.nextRenewal;
  }

  historyFilterBtns.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.historyFilter === saState.historyFilter);
  });

  const planQuery = saState.historyPlanSearch.trim().toLowerCase();
  const rows = selected.subscriptionHistory.filter((item) => {
    if (saState.historyFilter !== "All" && item.status !== saState.historyFilter) {
      return false;
    }
    if (!planQuery) {
      return true;
    }
    const text = `${item.plan} ${item.doctors} ${item.amount} ${item.dateTime} ${item.status}`.toLowerCase();
    return text.includes(planQuery);
  });

  if (!selected.subscriptionHistory.length) {
    renderTableBody(historyTableBody, "", 5, "No subscription transactions recorded for this clinic yet.");
  } else if (!rows.length) {
    renderTableBody(historyTableBody, "", 5, "No transactions match the selected filter or search.");
  } else {
    const rowsHtml = rows.map((item) => `
      <tr>
        <td class="sa-cell-strong">${escapeHtml(item.plan)}</td>
        <td>${escapeHtml(doctorText(item.doctors))}</td>
        <td class="sa-cell-strong">${escapeHtml(formatINR(item.amount))}</td>
        <td>${escapeHtml(item.dateTime)}</td>
        <td>${getStatusBadgeHtml(item.status)}</td>
      </tr>
    `).join("");
    renderTableBody(historyTableBody, rowsHtml, 5, "");
  }
}

export function initSubscriptionHistory({ saState, onRefresh, onShowError }) {
  const historyRefreshBtn = document.getElementById("historyRefreshBtn");
  const historyErrorBtn = document.getElementById("historyErrorBtn");
  const historyFilterBtns = Array.from(document.querySelectorAll("[data-history-filter]"));

  historyRefreshBtn.addEventListener("click", onRefresh);
  historyErrorBtn.addEventListener("click", onShowError);

  bindSearchBar("historyClinicSearch", (value) => {
    saState.historyClinicSearch = value;
    renderSubscriptionHistory(saState);
  });

  historyFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      saState.historyFilter = btn.dataset.historyFilter;
      renderSubscriptionHistory(saState);
    });
  });

  bindSearchBar("historyPlanSearch", (value) => {
    saState.historyPlanSearch = value;
    renderSubscriptionHistory(saState);
  });
}
