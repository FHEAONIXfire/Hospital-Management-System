export function renderPagination(container, currentPage, totalPages, onPageChange) {
  container.innerHTML = "";
  if (totalPages <= 1) {
    const onlyBtn = document.createElement("button");
    onlyBtn.type = "button";
    onlyBtn.className = "sa-page-btn is-active";
    onlyBtn.textContent = "1";
    container.appendChild(onlyBtn);
    return;
  }

  const prevBtn = document.createElement("button");
  prevBtn.type = "button";
  prevBtn.className = "sa-page-btn";
  prevBtn.textContent = "\u2039";
  prevBtn.disabled = currentPage <= 1;
  prevBtn.addEventListener("click", () => onPageChange(currentPage - 1));
  container.appendChild(prevBtn);

  for (let i = 1; i <= totalPages; i += 1) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `sa-page-btn${i === currentPage ? " is-active" : ""}`;
    btn.textContent = String(i);
    btn.addEventListener("click", () => onPageChange(i));
    container.appendChild(btn);
  }

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "sa-page-btn";
  nextBtn.textContent = "\u203A";
  nextBtn.disabled = currentPage >= totalPages;
  nextBtn.addEventListener("click", () => onPageChange(currentPage + 1));
  container.appendChild(nextBtn);
}
