import React from 'react';
import { Layers, Clock, Flame, CheckCircle2 } from 'lucide-react';

export function StatisticsCards({ stats }) {
  const cards = [
    {
      label: 'Total Tasks',
      value: stats.total,
      icon: Layers,
    },
    {
      label: 'Pending Tasks',
      value: stats.pending,
      icon: Clock,
    },
    {
      label: 'In Progress',
      value: stats.inProgress,
      icon: Flame,
    },
    {
      label: 'Completed',
      value: stats.completed,
      icon: CheckCircle2,
    },
  ];

  return (
    <section className="stats-grid" aria-label="Task statistics">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.label} className="stat-card">
            <div>
              <div className="stat-label">{card.label}</div>
              <div className="stat-value">{card.value}</div>
            </div>
            <div className="stat-icon" aria-hidden="true">
              <Icon size={20} />
            </div>
          </div>
        );
      })}
    </section>
  );
}
