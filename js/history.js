/* History page: manual and automatic monthly snapshots. */
function renderHistory() {
  const state = getState();
  const target = document.getElementById('historyList');
  target.innerHTML = state.snapshots.slice().reverse().map(snapshot => `
    <article class="card">
      <div class="section-title"><h2>${snapshot.monthKey}</h2><span class="badge">${new Date(snapshot.createdAt).toLocaleString('he-IL')}</span></div>
      <p>הכנסות: <strong>${formatCurrency(sumBy(snapshot.incomes))}</strong></p>
      <p>הוצאות: <strong>${formatCurrency(sumBy(snapshot.expenses))}</strong></p>
      <p>חסכונות: <strong>${formatCurrency(sumBy(snapshot.savings))}</strong></p>
    </article>
  `).join('') || '<article class="card"><h2>אין היסטוריה עדיין</h2><p>אפשר ליצור צילום מצב ידני או להמתין לסוף חודש.</p></article>';
}

document.getElementById('snapshotBtn')?.addEventListener('click', () => { createMonthlySnapshot(true); renderHistory(); });
renderHistory();
