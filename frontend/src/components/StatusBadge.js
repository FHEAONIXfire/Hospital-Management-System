export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function formatINR(amount) {
  return `\u20B9${amount.toLocaleString("en-IN")}`;
}

export function doctorText(count) {
  return `${count} ${count === 1 ? "Doctor" : "Doctors"}`;
}

export function getStatusBadgeHtml(status) {
  if (status === "Pending") {
    return '<span class="sa-badge is-pending"><span class="sa-badge-dot"></span>Pending Approval</span>';
  }
  if (status === "Hold") {
    return '<span class="sa-badge is-hold"><span class="sa-badge-dot"></span>On Hold</span>';
  }
  if (status === "Declined") {
    return '<span class="sa-badge is-declined"><span class="sa-badge-dot"></span>Declined</span>';
  }
  if (status === "Active") {
    return '<span class="sa-badge is-active"><span class="sa-badge-dot"></span>Active</span>';
  }
  if (status === "Inactive") {
    return '<span class="sa-badge is-inactive"><span class="sa-badge-dot"></span>Inactive</span>';
  }
  return '<span class="sa-badge is-approved"><svg width="12" height="12" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2"/><path d="M8.5 12.2L10.9 14.6L15.6 9.8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>Approved</span>';
}

export function getPinIconHtml() {
  return '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21C12 21 19 15 19 9.5C19 5.9 15.9 3 12 3C8.1 3 5 5.9 5 9.5C5 15 12 21 12 21Z" stroke="#7E8A8A" stroke-width="1.8"/><circle cx="12" cy="9.5" r="2.2" stroke="#7E8A8A" stroke-width="1.8"/></svg>';
}
