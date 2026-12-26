import React, { useState } from 'react';
import { TaskCard } from './TaskCard';

export function TaskColumn({
  status,
  title,
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
  onToggleComplete,
}) {
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (!isDragOver) setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      onStatusChange(taskId, status);
    }
  };

  return (
    <section
      className={`kanban-column ${isDragOver ? 'kanban-column--dragover' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      aria-label={`${title} column`}
    >
      <header className="kanban-column-header">
        <div className="kanban-column-title-wrap">
          <span className={`kanban-column-dot kanban-column-dot--${status}`} />
          <h2 className="kanban-column-title">{title}</h2>
        </div>
        <span className="kanban-column-count">{tasks.length}</span>
      </header>

      <div className="kanban-column-list">
        {tasks.length === 0 ? (
          <div className="kanban-empty">No tasks in {title.toLowerCase()}</div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
              onToggleComplete={onToggleComplete}
            />
          ))
        )}
      </div>
    </section>
  );
}
