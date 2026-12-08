/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const raw = typeof current === 'string' ? current.trim().toLowerCase() : 'all';
  const selected = (raw === 'active' || raw === 'done' || raw === 'all') ? raw : 'all';

  const total = tasks.length;
  const doneCount = tasks.filter(t => t.done === true).length;
  const activeCount = total - doneCount;

  const formatTab = (key, label, count) => {
    const text = `${label} (${count})`;
    return selected === key ? `[${text}]` : text;
  };

  const tabs = [
    formatTab('all', 'Tất cả', total),
    formatTab('active', 'Đang làm', activeCount),
    formatTab('done', 'Đã xong', doneCount),
  ];
  return tabs.join(' · ');
}
module.exports = { renderTabs };