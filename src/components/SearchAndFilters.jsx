import React from 'react';
import { Search, X } from 'lucide-react';

export function SearchAndFilters({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  onClearFilters,
  hideStatusFilter = false,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    (!hideStatusFilter && statusFilter !== 'all') ||
    priorityFilter !== 'all';

  return (
    <div className="filters-bar" role="search" aria-label="Search and filter tasks">
      <div className="search-input-wrap">
        <Search size={16} className="search-input-icon" aria-hidden="true" />
        <input
          type="search"
          className="search-input"
          placeholder="Search tasks by title..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search tasks by title"
        />
      </div>

      <div className="filter-select-group">
        {!hideStatusFilter && (
          <select
            className="filter-select"
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="all">All Statuses</option>
            <option value="todo">To Do</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        )}

        <select
          className="filter-select"
          value={priorityFilter}
          onChange={(e) => onPriorityFilterChange(e.target.value)}
          aria-label="Filter by priority"
        >
          <option value="all">All Priorities</option>
          <option value="High">High Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="Low">Low Priority</option>
        </select>

        {hasActiveFilters && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onClearFilters}
            style={{ padding: '8px 12px', minHeight: '36px' }}
          >
            <X size={15} />
            <span>Reset</span>
          </button>
        )}
      </div>
    </div>
  );
}
