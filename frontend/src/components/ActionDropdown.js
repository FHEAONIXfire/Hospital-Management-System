import { escapeHtml } from "./StatusBadge.js";

export function renderActionDropdown(clinic, isOpen) {
  const id = escapeHtml(clinic.id);
  return `
    <div class="sa-action-wrap">
      <button type="button" class="sa-action-btn" data-menu-toggle="${id}">
        <span>Actions</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="5" r="1.7" fill="currentColor"/>
          <circle cx="12" cy="12" r="1.7" fill="currentColor"/>
          <circle cx="12" cy="19" r="1.7" fill="currentColor"/>
        </svg>
      </button>
      <div class="sa-action-menu" ${isOpen ? "" : "hidden"}>
        <button type="button" class="sa-action-option is-approve" data-row-action="Approve" data-clinic-id="${id}">Approve</button>
        ${clinic.registrationStatus !== "Hold" ? `<button type="button" class="sa-action-option is-hold" data-row-action="Hold" data-clinic-id="${id}">Hold</button>` : ""}
        ${clinic.registrationStatus !== "Declined" ? `<button type="button" class="sa-action-option is-decline" data-row-action="Decline" data-clinic-id="${id}">Decline</button>` : ""}
      </div>
    </div>
  `;
}
