/* Charts page: visual monthly picture based on current saved records. */
const dataState = getState();
const groupedExpenses = groupByCategory(dataState.expenses);

new Chart(document.getElementById('expensePie'), {
  type: 'pie',
  data: { labels: Object.keys(groupedExpenses), datasets: [{ data: Object.values(groupedExpenses) }] },
  options: { plugins: { legend: { position: 'bottom' } } }
});

new Chart(document.getElementById('mainBars'), {
  type: 'bar',
  data: {
    labels: ['הכנסות', 'הוצאות', 'חסכונות', 'יתרה פנויה'],
    datasets: [{ data: [sumBy(dataState.incomes), sumBy(dataState.expenses), sumBy(dataState.savings), sumBy(dataState.incomes)-sumBy(dataState.expenses)-sumBy(dataState.savings)] }]
  },
  options: { plugins: { legend: { display: false } }, scales: { y: { beginAtZero: true } } }
});
