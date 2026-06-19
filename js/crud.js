/* Generic page controller for income, expenses, and savings forms. */
const page = document.body.dataset.page;
const config = {
  income: { collection: 'incomes', fields: ['name','amount','type','date'] },
  expenses: { collection: 'expenses', fields: ['name','category','amount','date'] },
  savings: { collection: 'savings', fields: ['owner','name','amount','date'] }
}[page];

function renderTable() {
  const state = getState();
  const rows = state[config.collection];
  const tbody = document.getElementById('recordsBody');
  tbody.innerHTML = rows.map(item => `
    <tr>
      ${config.fields.map(field => `<td>${field === 'amount' ? formatCurrency(item[field]) : item[field]}</td>`).join('')}
      <td><button class="icon-btn" data-id="${item.id}">מחיקה</button></td>
    </tr>`).join('') || '<tr><td colspan="6">אין נתונים עדיין.</td></tr>';

  tbody.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => { deleteRecord(config.collection, button.dataset.id); renderTable(); });
  });
}

document.getElementById('recordForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(event.target).entries());
  data.amount = Number(data.amount);
  addRecord(config.collection, data);
  event.target.reset();
  renderTable();
});

renderTable();
