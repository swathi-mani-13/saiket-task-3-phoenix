import React from 'react';
import { Plus } from 'lucide-react';
import { formatHeaderDate, getMotivationalMessage } from '../utils/dateUtils';
import { StatisticsCards } from './StatisticsCards';
import { SearchAndFilters } from './SearchAndFilters';
import { TaskBoard } from './TaskBoard';
import { SettingsView } from './SettingsView';

const VIEW_HEADINGS = {
  dashboard: 'Welcome back',
  tasks: 'My Tasks',
  today: "Today's Focus",
  upcoming: 'Upcoming Schedule',
  completed: 'Completed Archive',
  settings: 'Workspace Settings',
};

export function Dashboard({
  activeNav,
  userName,
  stats,
  filteredTasks,
  totalTaskCount,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  priorityFilter,
  onPriorityFilterChange,
  onClearFilters,
  onOpenAddModal,
  onEditTask,
  onDeleteTask,
  onStatusChange,
  onToggleComplete,
  settings,
  onUpdateSettings,
  onReplayIntro,
  onRequestClearCompleted,
}) {
  const isSettings = activeNav === 'settings';
  const heading =
    activeNav === 'dashboard'
      ? `${VIEW_HEADINGS.dashboard}, ${userName}`
      : VIEW_HEADINGS[activeNav] || 'Dashboard';

  return (
    <main className="main-content">
      <header className="dashboard-header">
        <div>
          <div className="dashboard-date">{formatHeaderDate()}</div>
          <h1 className="dashboard-title">{heading}</h1>
          <p className="dashboard-subtitle">
            {isSettings
              ? 'Tailor your PHOENIX workspace preferences and accessibility options.'
              : getMotivationalMessage(stats)}
          </p>
        </div>

        {!isSettings && (
          <button type="button" className="btn btn-gold" onClick={onOpenAddModal}>
            <Plus size={18} />
            <span>Add New Task</span>
          </button>
        )}
      </header>

      {isSettings ? (
        <SettingsView
          settings={settings}
          onUpdateSettings={onUpdateSettings}
          onReplayIntro={onReplayIntro}
          onRequestClearCompleted={onRequestClearCompleted}
          completedCount={stats.completed}
        />
      ) : (
        <>
          <StatisticsCards stats={stats} />

          <SearchAndFilters
            searchQuery={searchQuery}
            onSearchChange={onSearchChange}
            statusFilter={statusFilter}
            onStatusFilterChange={onStatusFilterChange}
            priorityFilter={priorityFilter}
            onPriorityFilterChange={onPriorityFilterChange}
            onClearFilters={onClearFilters}
            hideStatusFilter={activeNav === 'completed'}
          />

          <TaskBoard
            tasks={filteredTasks}
            totalTaskCount={totalTaskCount}
            activeNav={activeNav}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
            onStatusChange={onStatusChange}
            onToggleComplete={onToggleComplete}
            onOpenAddModal={onOpenAddModal}
            onClearFilters={onClearFilters}
          />
        </>
      )}
    </main>
  );
}
