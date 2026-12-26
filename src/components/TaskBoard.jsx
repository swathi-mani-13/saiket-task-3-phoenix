import React from 'react';
import { Plus, Inbox } from 'lucide-react';
import { TaskColumn } from './TaskColumn';
import { TASK_STATUS, STATUS_LABELS } from '../utils/taskUtils';

export function TaskBoard({
  tasks,
  totalTaskCount,
  activeNav,
  onEdit,
  onDelete,
  onStatusChange,
  onToggleComplete,
  onOpenAddModal,
  onClearFilters,
}) {
  if (totalTaskCount === 0) {
    return (
      <div className="empty-state-panel">
        <div className="empty-state-icon" aria-hidden="true">
          <Inbox size={26} />
        </div>
        <h2 className="empty-state-title">Your Workspace Is Clear</h2>
        <p className="empty-state-desc">
          Begin by creating your first task. Set a priority, assign a due date, and track
          your progress across the PHOENIX board.
        </p>
        <button type="button" className="btn btn-gold" onClick={onOpenAddModal}>
          <Plus size={17} />
          <span>Create First Task</span>
        </button>
      </div>
    );
  }

  if (tasks.length === 0) {
    return (
      <div className="empty-state-panel">
        <div className="empty-state-icon" aria-hidden="true">
          <Inbox size={24} />
        </div>
        <h2 className="empty-state-title">No Matching Tasks</h2>
        <p className="empty-state-desc">
          {activeNav === 'completed'
            ? 'No completed tasks match your current filters.'
            : 'No tasks match your current search or filter criteria.'}
        </p>
        <button type="button" className="btn btn-secondary" onClick={onClearFilters}>
          Clear Filters
        </button>
      </div>
    );
  }

  const todoTasks = tasks.filter((t) => t.status === TASK_STATUS.TODO);
  const inProgressTasks = tasks.filter((t) => t.status === TASK_STATUS.IN_PROGRESS);
  const completedTasks = tasks.filter((t) => t.status === TASK_STATUS.COMPLETED);

  // In the Completed view, focus on the Completed column cleanly
  const columns =
    activeNav === 'completed'
      ? [{ status: TASK_STATUS.COMPLETED, title: STATUS_LABELS[TASK_STATUS.COMPLETED], list: completedTasks }]
      : [
          { status: TASK_STATUS.TODO, title: STATUS_LABELS[TASK_STATUS.TODO], list: todoTasks },
          {
            status: TASK_STATUS.IN_PROGRESS,
            title: STATUS_LABELS[TASK_STATUS.IN_PROGRESS],
            list: inProgressTasks,
          },
          {
            status: TASK_STATUS.COMPLETED,
            title: STATUS_LABELS[TASK_STATUS.COMPLETED],
            list: completedTasks,
          },
        ];

  return (
    <div
      className="kanban-board"
      style={
        columns.length === 1
          ? { gridTemplateColumns: 'minmax(0, 1fr)', maxWidth: 680 }
          : undefined
      }
    >
      {columns.map((col) => (
        <TaskColumn
          key={col.status}
          status={col.status}
          title={col.title}
          tasks={col.list}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </div>
  );
}
