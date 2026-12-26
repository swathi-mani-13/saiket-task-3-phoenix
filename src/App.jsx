import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Menu } from 'lucide-react';
import { IntroScreen } from './components/IntroScreen';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { AddTaskModal } from './components/AddTaskModal';
import { EditTaskModal } from './components/EditTaskModal';
import { ConfirmationDialog } from './components/ConfirmationDialog';
import { ToastContainer } from './components/ToastContainer';
import { PhoenixEmblem } from './components/PhoenixEmblem';
import {
  loadTasks,
  saveTasks,
  loadSettings,
  saveSettings,
  hasSeenIntroThisSession,
  markIntroSeenThisSession,
} from './utils/storage';
import {
  TASK_STATUS,
  STATUS_LABELS,
  createTask,
  calculateStats,
  filterTasks,
} from './utils/taskUtils';
import { isToday, isUpcoming } from './utils/dateUtils';
import './styles/dashboard.css';

export function App() {
  const [tasks, setTasks] = useState(() => loadTasks());
  const [settings, setSettings] = useState(() => loadSettings());
  const [showIntro, setShowIntro] = useState(() => !hasSeenIntroThisSession());

  const [activeNav, setActiveNav] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [confirmClearCompleted, setConfirmClearCompleted] = useState(false);

  const [toasts, setToasts] = useState([]);

  // Persist tasks to LocalStorage whenever they change
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // Persist settings to LocalStorage
  useEffect(() => {
    saveSettings(settings);
  }, [settings]);

  const addToast = useCallback((message) => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleIntroComplete = useCallback(() => {
    markIntroSeenThisSession();
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setShowIntro(true);
  }, []);

  const handleAddTask = useCallback(
    (payload) => {
      const newTask = createTask(payload);
      setTasks((prev) => [newTask, ...prev]);
      addToast(`Task "${newTask.title}" added.`);
    },
    [addToast]
  );

  const handleSaveEdit = useCallback(
    (taskId, updates) => {
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, ...updates } : t))
      );
      addToast(`Task "${updates.title}" updated.`);
    },
    [addToast]
  );

  const handleConfirmDelete = useCallback(() => {
    if (!deletingTask) return;
    const title = deletingTask.title;
    setTasks((prev) => prev.filter((t) => t.id !== deletingTask.id));
    setDeletingTask(null);
    addToast(`Task "${title}" deleted.`);
  }, [deletingTask, addToast]);

  const handleStatusChange = useCallback(
    (taskId, nextStatus) => {
      setTasks((prev) =>
        prev.map((t) => {
          if (t.id !== taskId || t.status === nextStatus) return t;
          return { ...t, status: nextStatus };
        })
      );
      addToast(`Status moved to ${STATUS_LABELS[nextStatus]}.`);
    },
    [addToast]
  );

  const handleToggleComplete = useCallback(
    (taskId) => {
      let actionMsg = '';
      setTasks((prev) =>
        prev.map((t) => {
          if (t.id !== taskId) return t;
          const isCompleted = t.status === TASK_STATUS.COMPLETED;
          const nextStatus = isCompleted ? TASK_STATUS.TODO : TASK_STATUS.COMPLETED;
          actionMsg = isCompleted
            ? `Task "${t.title}" reopened.`
            : `Task "${t.title}" completed.`;
          return { ...t, status: nextStatus };
        })
      );
      if (actionMsg) addToast(actionMsg);
    },
    [addToast]
  );

  const handleClearCompleted = useCallback(() => {
    setTasks((prev) => prev.filter((t) => t.status !== TASK_STATUS.COMPLETED));
    setConfirmClearCompleted(false);
    addToast('All completed tasks cleared.');
  }, [addToast]);

  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setStatusFilter('all');
    setPriorityFilter('all');
  }, []);

  const handleUpdateSettings = useCallback(
    (nextSettings) => {
      setSettings(nextSettings);
      addToast('Settings saved.');
    },
    [addToast]
  );

  const stats = useMemo(() => calculateStats(tasks), [tasks]);

  const navCounts = useMemo(
    () => ({
      dashboard: tasks.length,
      tasks: tasks.length,
      today: tasks.filter((t) => isToday(t.dueDate)).length,
      upcoming: tasks.filter(
        (t) => isUpcoming(t.dueDate) && t.status !== TASK_STATUS.COMPLETED
      ).length,
      completed: stats.completed,
    }),
    [tasks, stats.completed]
  );

  const filteredTasks = useMemo(
    () =>
      filterTasks(tasks, {
        activeNav,
        searchQuery,
        statusFilter,
        priorityFilter,
      }),
    [tasks, activeNav, searchQuery, statusFilter, priorityFilter]
  );

  return (
    <>
      {showIntro && (
        <IntroScreen
          onComplete={handleIntroComplete}
          reducedMotion={settings.reducedMotion}
        />
      )}

      <div className="app-shell">
        <header className="mobile-topbar">
          <div className="mobile-topbar-brand">
            <PhoenixEmblem size={28} />
            <span className="sidebar-brand-name" style={{ fontSize: '1.05rem' }}>
              PHOENIX
            </span>
          </div>
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={20} />
          </button>
        </header>

        <Sidebar
          activeNav={activeNav}
          onSelectNav={(nav) => {
            setActiveNav(nav);
            if (nav === 'completed') setStatusFilter('all');
          }}
          counts={navCounts}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
        />

        <Dashboard
          activeNav={activeNav}
          userName={settings.userName}
          stats={stats}
          filteredTasks={filteredTasks}
          totalTaskCount={tasks.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          priorityFilter={priorityFilter}
          onPriorityFilterChange={setPriorityFilter}
          onClearFilters={handleClearFilters}
          onOpenAddModal={() => setIsAddOpen(true)}
          onEditTask={(task) => setEditingTask(task)}
          onDeleteTask={(task) => setDeletingTask(task)}
          onStatusChange={handleStatusChange}
          onToggleComplete={handleToggleComplete}
          settings={settings}
          onUpdateSettings={handleUpdateSettings}
          onReplayIntro={handleReplayIntro}
          onRequestClearCompleted={() => setConfirmClearCompleted(true)}
        />
      </div>

      {isAddOpen && (
        <AddTaskModal
          onClose={() => setIsAddOpen(false)}
          onAdd={handleAddTask}
        />
      )}

      {editingTask && (
        <EditTaskModal
          key={editingTask.id}
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onSave={handleSaveEdit}
        />
      )}

      <ConfirmationDialog
        isOpen={Boolean(deletingTask)}
        title="Delete Task"
        message={
          deletingTask
            ? `Are you sure you want to permanently delete "${deletingTask.title}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete Task"
        onCancel={() => setDeletingTask(null)}
        onConfirm={handleConfirmDelete}
      />

      <ConfirmationDialog
        isOpen={confirmClearCompleted}
        title="Clear Completed Tasks"
        message={`Remove all ${stats.completed} completed task${
          stats.completed === 1 ? '' : 's'
        } from your workspace? This action cannot be undone.`}
        confirmLabel="Clear All"
        onCancel={() => setConfirmClearCompleted(false)}
        onConfirm={handleClearCompleted}
      />

      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}

export default App;
