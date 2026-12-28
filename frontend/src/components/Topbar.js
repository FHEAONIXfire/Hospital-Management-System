import { escapeHtml, getStatusBadgeHtml } from "./StatusBadge.js";
import { bindSearchBar } from "./SearchBar.js";

export function initTopbar({ saState, onOpenApproved, onOpenRequest, onSwitchSection }) {
  const saGlobalSearch = document.getElementById("saGlobalSearch");
  const saGlobalResults = document.getElementById("saGlobalResults");
  const saNotifBtn = document.getElementById("saNotifBtn");
  const saNotifDot = document.getElementById("saNotifDot");
  const saNotifPopover = document.getElementById("saNotifPopover");

  function renderNotifications() {
    const pending = saState.clinics.filter((c) => c.registrationStatus === "Pending");
    saNotifDot.hidden = pending.length === 0;
    if (!pending.length) {
      saNotifPopover.innerHTML = '<div class="sa-notif-head">Notifications</div><p class="sa-global-empty">No pending clinic requests.</p>';
      return;
    }

    saNotifPopover.innerHTML = `
      <div class="sa-notif-head">${pending.length} Pending Clinic ${pending.length === 1 ? "Request" : "Requests"}</div>
      ${pending.slice(0, 4).map((c) => `
        <button type="button" class="sa-notif-item" data-notif-open="pending">
          <strong>${escapeHtml(c.clinicName)}</strong>
          <span>${escapeHtml(c.ownerName)} \u2022 ${escapeHtml(c.area)}, ${escapeHtml(c.city)}</span>
        </button>
      `).join("")}
    `;
    saNotifPopover.querySelectorAll("[data-notif-open]").forEach((btn) => {
      btn.addEventListener("click", () => onSwitchSection("pending"));
    });
  }

  function renderGlobalSearch() {
    const query = saGlobalSearch.value.trim().toLowerCase();
    if (!query) {
      saGlobalResults.hidden = true;
      return;
    }

    const matches = saState.clinics.filter((c) => {
      const text = `${c.clinicName} ${c.ownerName} ${c.city} ${c.area} ${c.registrationStatus}`.toLowerCase();
      return text.includes(query);
    }).slice(0, 6);

    if (!matches.length) {
      saGlobalResults.innerHTML = '<div class="sa-global-empty">No matching clinics found.</div>';
    } else {
      saGlobalResults.innerHTML = matches.map((c) => `
        <button type="button" class="sa-global-result-item" data-global-id="${escapeHtml(c.id)}">
          <span class="sa-global-result-main">
            <strong>${escapeHtml(c.clinicName)}</strong>
            <span>${escapeHtml(c.ownerName)} \u2022 ${escapeHtml(c.area)}, ${escapeHtml(c.city)}</span>
          </span>
          ${getStatusBadgeHtml(c.registrationStatus)}
        </button>
      `).join("");

      saGlobalResults.querySelectorAll("[data-global-id]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const clinic = saState.clinics.find((c) => c.id === btn.dataset.globalId);
          saGlobalResults.hidden = true;
          saGlobalSearch.value = "";
          if (!clinic) {
            return;
          }
          if (clinic.registrationStatus === "Approved") {
            onOpenApproved(clinic.id);
          } else {
            onOpenRequest(clinic);
          }
        });
      });
    }

    saGlobalResults.hidden = false;
  }

  function closePopovers() {
    saNotifPopover.hidden = true;
    saGlobalResults.hidden = true;
  }

  function clearSearch() {
    saGlobalSearch.value = "";
    saGlobalResults.hidden = true;
  }

  bindSearchBar("saGlobalSearch", renderGlobalSearch);

  saNotifBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    saNotifPopover.hidden = !saNotifPopover.hidden;
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".sa-notif-wrap")) {
      saNotifPopover.hidden = true;
    }
    if (!event.target.closest(".sa-global-search-wrap")) {
      saGlobalResults.hidden = true;
    }
  });

  return { renderNotifications, closePopovers, clearSearch };
}
