import React from 'react';
import { Calendar, Edit3, Trash2, CheckCircle2, RotateCcw } from 'lucide-react';
import { formatDisplayDate, isOverdue } from '../utils/dateUtils';
import { TASK_STATUS } from '../utils/taskUtils';

export function TaskCard({
  task,
  onEdit,
  onDelete,
  onStatusChange,
  onToggleComplete,
}) {
  const isCompleted = task.status === TASK_STATUS.COMPLETED;
  const overdue = isOverdue(task.dueDate, task.status);

  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', task.id);
    e.dataTransfer.effectAllowed = 'move';
  };

  return (
    <article
      className={`task-card ${isCompleted ? 'task-card--completed' : ''}`}
      draggable
      onDragStart={handleDragStart}
      aria-label={`Task: ${task.title}`}
    >
      <div className="task-card-top">
        <span className={`task-priority-badge task-priority--${task.priority}`}>
          {task.priority}
        </span>

        <div className="task-card-actions">
          <button
            type="button"
            className="task-icon-btn"
            onClick={() => onEdit(task)}
            aria-label={`Edit task ${task.title}`}
            title="Edit task"
          >
            <Edit3 size={15} />
          </button>
          <button
            type="button"
            className="task-icon-btn task-icon-btn--danger"
            onClick={() => onDelete(task)}
            aria-label={`Delete task ${task.title}`}
            title="Delete task"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      <h3 className="task-title">{task.title}</h3>

      {task.description && <p className="task-desc">{task.description}</p>}

      <div className="task-meta-row">
        <span className={`task-due-date ${overdue ? 'task-due-date--overdue' : ''}`}>
          <Calendar size={13} aria-hidden="true" />
          <span>
            {formatDisplayDate(task.dueDate)}
            {overdue ? ' (Overdue)' : ''}
          </span>
        </span>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <select
            className="task-status-select"
            value={task.status}
            onChange={(e) => onStatusChange(task.id, e.target.value)}
            aria-label={`Change status for ${task.title}`}
          >
            <option value={TASK_STATUS.TODO}>To Do</option>
            <option value={TASK_STATUS.IN_PROGRESS}>In Progress</option>
            <option value={TASK_STATUS.COMPLETED}>Completed</option>
          </select>

          <button
            type="button"
            className="task-complete-toggle"
            onClick={() => onToggleComplete(task.id)}
            aria-label={isCompleted ? `Reopen ${task.title}` : `Mark ${task.title} completed`}
            title={isCompleted ? 'Reopen task' : 'Complete task'}
          >
            {isCompleted ? (
              <>
                <RotateCcw size={13} />
                <span>Reopen</span>
              </>
            ) : (
              <>
                <CheckCircle2 size={13} />
                <span>Done</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
