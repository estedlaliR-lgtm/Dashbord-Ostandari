function exportVisibleTable() {
  const table = document.querySelector('.records-table');
  if (!table) return;
  const rows = [...table.rows].filter(row => !row.hidden);
  const csv = rows.map(row => [...row.cells].map(cell => `"${cell.innerText.replaceAll('"', '""')}"`).join(',')).join('\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
  link.download = 'report.csv'; link.click(); URL.revokeObjectURL(link.href);
}
const applyFilters = () => {
  const query = document.querySelector('[data-table-search]')?.value.trim().toLocaleLowerCase() || '';
  const status = document.querySelector('[data-status-filter]')?.value || '';
  const rows = [...document.querySelectorAll('.records-table tbody tr')];
  let shown = 0;
  rows.forEach(row => { row.hidden = !row.innerText.toLocaleLowerCase().includes(query) || (!!status && !row.innerText.includes(status)); if (!row.hidden) shown++; });
  const count = document.querySelector('[data-result-count]');
  if (count) count.textContent = `نمایش ${shown} مورد`;
};
document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('[data-table-search]')?.addEventListener('input', applyFilters);
  document.querySelector('[data-status-filter]')?.addEventListener('change', applyFilters);
  document.querySelector('[data-reset]')?.addEventListener('click', () => {
    const search = document.querySelector('[data-table-search]'); const filter = document.querySelector('[data-status-filter]');
    if (search) search.value = ''; if (filter) filter.value = ''; applyFilters();
  });
  document.querySelectorAll('[data-export]').forEach(button => button.addEventListener('click', exportVisibleTable));
  document.querySelectorAll('[data-demo-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault(); const feedback = form.querySelector('.form-feedback');
    if (feedback) feedback.textContent = 'اطلاعات نمونه با موفقیت بررسی شد.';
  }));
  document.querySelector('[data-save-permissions]')?.addEventListener('click', () => {
    const feedback = document.querySelector('.form-feedback'); if (feedback) feedback.textContent = 'تنظیمات نمونه اعمال شد.';
  });
  document.querySelector('[data-report]')?.addEventListener('click', () => {
    const feedback = document.querySelector('.form-feedback'); if (feedback) feedback.textContent = 'گزارش نمونه برای فیلترهای انتخاب‌شده آماده شد.';
  });
});
