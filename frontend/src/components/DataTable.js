export function renderTableBody(tbody, rowsHtml, colSpan, emptyMessage) {
  if (!rowsHtml) {
    tbody.innerHTML = `<tr><td colspan="${colSpan}" class="sa-table-empty">${emptyMessage}</td></tr>`;
    return;
  }
  tbody.innerHTML = rowsHtml;
}
