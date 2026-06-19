/* Dashboard calculations and summary chart. */
const state = getState();
const totals = {
  income: sumBy(state.incomes),
  expenses: sumBy(state.expenses),
  savings: sumBy(state.savings)
};

document.getElementById('totalIncome').textContent = formatCurrency(totals.income);
document.getElementById('totalExpenses').textContent = formatCurrency(totals.expenses);
document.getElementById('totalSavings').textContent = formatCurrency(totals.savings);
document.getElementById('monthlyBalance').textContent = formatCurrency(totals.income - totals.expenses - totals.savings);

const grouped = groupByCategory(state.expenses);
const chartTarget = document.getElementById('categoryChart');
if (chartTarget) {
  new Chart(chartTarget, {
    type: 'doughnut',
    data: { labels: Object.keys(grouped), datasets: [{ data: Object.values(grouped) }] },
    options: { plugins: { legend: { position: 'bottom', labels: { font: { family: 'Heebo' } } } } }
  });
}

const recent = [...state.incomes.map(x => ({...x, kind:'הכנסה'})), ...state.expenses.map(x => ({...x, kind:'הוצאה'})), ...state.savings.map(x => ({...x, kind:'חיסכון'}))]
  .sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0, 6);

document.getElementById('recentActivity').innerHTML = recent.map(item => `
  <div class="activity-item"><div><strong>${item.name}</strong><br><small>${item.date}</small></div><span class="badge">${item.kind} · ${formatCurrency(item.amount)}</span></div>
`).join('') || '<p>אין פעולות להצגה.</p>';
