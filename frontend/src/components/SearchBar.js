export function bindSearchBar(inputId, onInput) {
  const inputEl = document.getElementById(inputId);
  if (!inputEl) {
    return null;
  }
  inputEl.addEventListener("input", () => onInput(inputEl.value));
  return inputEl;
}
