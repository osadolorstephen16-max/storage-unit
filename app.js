console.log("app.js loaded");
let inventory = JSON.parse(localStorage.getItem('inventory')) || [];

function saveInventory() {
  localStorage.setItem('inventory', JSON.stringify(inventory));
}

function formatBags(value) {
  return `${value} Bags`;
}

function getTotalMaterial() {
  return inventory.reduce((total, entry) => total + entry.total, 0);
}

function getSoldMaterial() {
  return inventory.reduce((total, entry) => total + entry.sold, 0);
}

function getRemainingMaterial() {
  return inventory.reduce((total, entry) => total + (entry.total - entry.sold), 0);
}

function renderDashboard() {
  const totalEl = document.getElementById('total-material');
  const soldEl = document.getElementById('sold-material');
  const remainingEl = document.getElementById('remaining-material');
  const inventoryTable = document.getElementById('inventory-table');

  if (totalEl) totalEl.textContent = formatBags(getTotalMaterial());
  if (soldEl) soldEl.textContent = formatBags(getSoldMaterial());
  if (remainingEl) remainingEl.textContent = formatBags(getRemainingMaterial());

  if (inventoryTable) {
   inventoryTable.innerHTML = inventory
  .map(
    (entry, index) => `
      <tr>
        <td>${entry.item}</td>
        <td>${entry.type}</td>
        <td>${formatBags(entry.total - entry.sold)}</td>
        <td>${formatBags(entry.sold)}</td>
        <td>
          <button onclick="editItem(${index})">Edit</button>
          <button onclick="deleteItem(${index})">Delete</button>
        </td>
      </tr>
    `
  )
  .join('');
  }
}

function renderSoldPage() {
  const soldTable = document.getElementById('sold-table');
  if (!soldTable) return;

  soldTable.innerHTML = inventory
    .map(
      (entry) => `
        <tr>
          <td>${entry.item}</td>
          <td>${entry.type}</td>
          <td>${formatBags(entry.sold)}</td>
        </tr>
      `
    )
    .join('');
}

function renderRemainingPage() {
  const remainingTable = document.getElementById('remaining-table');
  if (!remainingTable) return;

  remainingTable.innerHTML = inventory
    .map(
      (entry) => `
        <tr>
          <td>${entry.item}</td>
          <td>${entry.type}</td>
          <td>${formatBags(entry.total - entry.sold)}</td>
        </tr>
      `
    )
    .join('');
}

renderDashboard();
renderSoldPage();
renderRemainingPage();

const form = document.getElementById('inventory-form');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

   const totalBags = Number(document.getElementById('total').value);
   const soldBags = Number(document.getElementById('sold').value);

inventory.push({
  item: document.getElementById('item').value,
  type: document.getElementById('type').value,
  total: totalBags,
  sold: soldBags
});

    saveInventory();

    renderDashboard();
    renderSoldPage();
    renderRemainingPage();

    form.reset();
  });
}
const clearBtn = document.getElementById('clear-data');

if (clearBtn) {
  clearBtn.addEventListener('click', () => {
    localStorage.removeItem('inventory');
    location.reload();
  });
}

function deleteItem(index) {
  inventory.splice(index, 1);
  saveInventory();
  renderDashboard();
  renderSoldPage();
  renderRemainingPage();
}

function editItem(index) {
  const item = prompt("Item Name:", inventory[index].item);
  const type = prompt("Type:", inventory[index].type);
  const total = prompt("Total Bags:", inventory[index].total);
  const sold = prompt("Sold Bags:", inventory[index].sold);

  if (item && type) {
    inventory[index] = {
      item,
      type,
      total: Number(total),
      sold: Number(sold)
    };

    saveInventory();
    renderDashboard();
    renderSoldPage();
    renderRemainingPage();
  }
}