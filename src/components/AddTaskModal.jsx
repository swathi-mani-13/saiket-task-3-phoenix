import React, { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { getTodayISO } from '../utils/dateUtils';
import { PRIORITIES } from '../utils/taskUtils';

export function AddTaskModal({ onClose, onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState(getTodayISO());
  const [errors, setErrors] = useState({});
  const titleRef = useRef(null);

  useEffect(() => {
    const timer = window.setTimeout(() => titleRef.current?.focus(), 40);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const validate = () => {
    const nextErrors = {};
    if (!title.trim()) {
      nextErrors.title = 'Task title is required.';
    } else if (title.trim().length > 120) {
      nextErrors.title = 'Task title must be 120 characters or fewer.';
    }
    if (!dueDate) {
      nextErrors.dueDate = 'Please select a due date.';
    }
    if (!PRIORITIES.includes(priority)) {
      nextErrors.priority = 'Please choose a valid priority.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onAdd({ title, description, priority, dueDate });
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-task-title"
    >
      <div className="modal-panel">
        <header className="modal-header">
          <h2 id="add-task-title" className="modal-title">
            Create New Task
          </h2>
          <button
            type="button"
            className="task-icon-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          <div className="modal-body">
            <div className="form-group">
              <label htmlFor="add-title" className="form-label">
                Task Title <span className="form-required">*</span>
              </label>
              <input
                ref={titleRef}
                id="add-title"
                type="text"
                className={`form-control ${errors.title ? 'form-control--error' : ''}`}
                placeholder="e.g., Finalize quarterly architecture review"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
                }}
              />
              {errors.title && <span className="form-error">{errors.title}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="add-desc" className="form-label">
                Description
              </label>
              <textarea
                id="add-desc"
                className="form-control"
                placeholder="Add context, milestones, or key notes..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="add-priority" className="form-label">
                  Priority <span className="form-required">*</span>
                </label>
                <select
                  id="add-priority"
                  className="form-control"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
                {errors.priority && <span className="form-error">{errors.priority}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="add-due-date" className="form-label">
                  Due Date <span className="form-required">*</span>
                </label>
                <input
                  id="add-due-date"
                  type="date"
                  className={`form-control ${errors.dueDate ? 'form-control--error' : ''}`}
                  value={dueDate}
                  onChange={(e) => {
                    setDueDate(e.target.value);
                    if (errors.dueDate) setErrors((prev) => ({ ...prev, dueDate: '' }));
                  }}
                />
                {errors.dueDate && <span className="form-error">{errors.dueDate}</span>}
              </div>
            </div>
          </div>

          <footer className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-gold">
              Save Task
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
}
