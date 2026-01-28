'use client';

import { FilterType } from '@/types';

interface FilterButtonsProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  taskCounts: {
    all: number;
    active: number;
    completed: number;
  };
}

/**
 * FilterButtons Component
 * Provides filter buttons for All, Active, and Completed tasks
 * Features:
 * - Three filter buttons with counts
 * - Highlight active filter
 * - Smooth transitions
 * - Responsive design
 */
export function FilterButtons({ currentFilter, onFilterChange, taskCounts }: FilterButtonsProps) {
  const filters: { key: FilterType; label: string; emoji: string }[] = [
    { key: 'all', label: 'All', emoji: '📋' },
    { key: 'active', label: 'Active', emoji: '⏳' },
    { key: 'completed', label: 'Completed', emoji: '✅' },
  ];

  return (
    <div className="w-full max-w-2xl mx-auto mb-6">
      <div className="flex justify-center gap-2 p-1 bg-gray-100 dark:bg-slate-700 rounded-lg">
        {filters.map(({ key, label, emoji }) => {
          const count = taskCounts[key];
          const isActive = currentFilter === key;

          return (
            <button
              key={key}
              onClick={() => onFilterChange(key)}
              className={`flex-1 px-4 py-2 rounded-md font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-purple-500/50 dark:focus:ring-purple-400/50 ${
                isActive
                  ? 'bg-white dark:bg-slate-600 text-purple-600 dark:text-purple-400 shadow-sm transform scale-105'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-slate-600/50 hover:scale-105'
              }`}
              aria-label={`Filter tasks: ${label} (${count})`}
              aria-pressed={isActive}
            >
              <span className="text-lg">{emoji}</span>
              <span>{label}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                isActive
                  ? 'bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300'
                  : 'bg-gray-200 dark:bg-slate-500 text-gray-700 dark:text-gray-200'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}