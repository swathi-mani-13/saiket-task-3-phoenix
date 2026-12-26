import { isToday, isUpcoming } from './dateUtils.js';

export const TASK_STATUS = {
  TODO: 'todo',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
};

export const STATUS_LABELS = {
  [TASK_STATUS.TODO]: 'TO DO',
  [TASK_STATUS.IN_PROGRESS]: 'IN PROGRESS',
  [TASK_STATUS.COMPLETED]: 'COMPLETED',
};

export const PRIORITIES = ['High', 'Medium', 'Low'];

export function createTask({ title, description, priority, dueDate }) {
  const id =
    typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `task_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

  return {
    id,
    title: title.trim(),
    description: (description || '').trim(),
    priority: priority || 'Medium',
    dueDate: dueDate || '',
    status: TASK_STATUS.TODO,
    createdAt: new Date().toISOString(),
  };
}

export function calculateStats(tasks) {
  let pending = 0;
  let inProgress = 0;
  let completed = 0;

  for (const task of tasks) {
    if (task.status === TASK_STATUS.TODO) pending += 1;
    else if (task.status === TASK_STATUS.IN_PROGRESS) inProgress += 1;
    else if (task.status === TASK_STATUS.COMPLETED) completed += 1;
  }

  return {
    total: tasks.length,
    pending,
    inProgress,
    completed,
  };
}

export function filterTasks(tasks, { activeNav, searchQuery, statusFilter, priorityFilter }) {
  const query = (searchQuery || '').trim().toLowerCase();

  return tasks.filter((task) => {
    // View-level filtering from Sidebar
    if (activeNav === 'today' && !isToday(task.dueDate)) {
      return false;
    }
    if (activeNav === 'upcoming' && (!isUpcoming(task.dueDate) || task.status === TASK_STATUS.COMPLETED)) {
      return false;
    }
    if (activeNav === 'completed' && task.status !== TASK_STATUS.COMPLETED) {
      return false;
    }

    // Search by title
    if (query && !task.title.toLowerCase().includes(query)) {
      return false;
    }

    // Filter by status
    if (statusFilter && statusFilter !== 'all' && task.status !== statusFilter) {
      return false;
    }

    // Filter by priority
    if (priorityFilter && priorityFilter !== 'all' && task.priority !== priorityFilter) {
      return false;
    }

    return true;
  });
}
