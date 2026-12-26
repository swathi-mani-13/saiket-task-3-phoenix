export function getTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function formatHeaderDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function formatDisplayDate(dateStr) {
  if (!dateStr) return 'No due date';
  const [y, m, d] = dateStr.split('-').map(Number);
  if (!y || !m || !d) return dateStr;
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function isToday(dateStr) {
  if (!dateStr) return false;
  return dateStr === getTodayISO();
}

export function isUpcoming(dateStr) {
  if (!dateStr) return false;
  return dateStr > getTodayISO();
}

export function isOverdue(dateStr, status) {
  if (!dateStr || status === 'completed') return false;
  return dateStr < getTodayISO();
}

export function getMotivationalMessage(stats) {
  if (stats.total === 0) {
    return 'A clear horizon awaits. Define your next priority and build momentum.';
  }
  if (stats.completed === stats.total) {
    return 'Every objective achieved. Take a moment to review or set your next milestone.';
  }
  if (stats.inProgress > 0) {
    return `${stats.inProgress} task${stats.inProgress > 1 ? 's' : ''} in active focus. Precision and steady execution win the day.`;
  }
  return `${stats.pending} priority item${stats.pending > 1 ? 's' : ''} ready for action. Choose one and rise.`;
}
