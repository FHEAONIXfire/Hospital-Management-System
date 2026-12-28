export function setSummaryValue(valueId, value, noteId, noteText) {
  const valueEl = document.getElementById(valueId);
  if (valueEl) {
    valueEl.textContent = String(value);
  }
  if (noteId && noteText !== undefined) {
    const noteEl = document.getElementById(noteId);
    if (noteEl) {
      noteEl.textContent = noteText;
    }
  }
}
