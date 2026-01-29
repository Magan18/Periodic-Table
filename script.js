const table = document.getElementById("periodic-table");
const lanthanidesDiv = document.getElementById("lanthanides");
const actinidesDiv = document.getElementById("actinides");
const searchInput = document.getElementById("search");

const modal = document.getElementById("element-modal");
const closeModal = document.getElementById("close-modal");

const modalFields = {
  title: document.getElementById("modal-title"),
  number: document.getElementById("m-number"),
  symbol: document.getElementById("m-symbol"),
  mass: document.getElementById("m-mass"),
  period: document.getElementById("m-period"),
  group: document.getElementById("m-group"),
  ec: document.getElementById("m-ec"),
  mp: document.getElementById("m-mp"),
  bp: document.getElementById("m-bp")
};

function showDetails(el) {
  modalFields.title.textContent = el.name;
  modalFields.number.textContent = el.n;
  modalFields.symbol.textContent = el.s;
  modalFields.mass.textContent = el.m ?? "—";
  modalFields.period.textContent = el.period;
  modalFields.group.textContent = el.group;
  modalFields.ec.textContent = el.ec;
  modalFields.mp.textContent = el.mp ?? "Unknown";
  modalFields.bp.textContent = el.bp ?? "Unknown";

  modal.classList.remove("hidden");
}

closeModal.onclick = () => modal.classList.add("hidden");
modal.onclick = e => {
  if (e.target === modal) modal.classList.add("hidden");
};

function createElement(el) {
  const div = document.createElement("div");
  div.className = "element";
  div.dataset.name = el.name.toLowerCase();
  div.dataset.symbol = el.s.toLowerCase();

  div.innerHTML = `
    <div class="number">${el.n}</div>
    <div class="symbol">${el.s}</div>
    <div class="name">${el.name}</div>
  `;

  div.addEventListener("click", () => showDetails(el));
  return div;
}

// Main table
elements.forEach(el => {
  if (el.group === "f") return;
  if (el.n >= 57 && el.n <= 71) return;
  if (el.n >= 89 && el.n <= 103) return;

  const cell = createElement(el);
  cell.style.gridColumn = el.group;
  cell.style.gridRow = el.period;
  table.appendChild(cell);
});

// Lanthanides
elements
  .filter(e => e.n >= 57 && e.n <= 71)
  .forEach(e => lanthanidesDiv.appendChild(createElement(e)));

// Actinides
elements
  .filter(e => e.n >= 89 && e.n <= 103)
  .forEach(e => actinidesDiv.appendChild(createElement(e)));

// Search
searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  document.querySelectorAll(".element").forEach(el => {
    const match =
      el.dataset.name.includes(value) ||
      el.dataset.symbol.includes(value);
    el.classList.toggle("hidden", value && !match);
  });
});
