'use client';

import { FilterType } from '@/types';

interface FilterBarProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

export default function FilterBar({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted
}: FilterBarProps) {
  const filters: FilterType[] = ['all', 'active', 'completed'];

  return (
    <div className="flex items-center justify-between px-6 py-3 bg-gray-50 border-b border-gray-100 text-sm">
      <span className="text-gray-500">
        {activeCount} item{activeCount !== 1 ? 's' : ''} left
      </span>
      <div className="flex items-center gap-1">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={`px-3 py-1 rounded-md capitalize font-medium transition-colors ${
              filter === f
                ? 'bg-indigo-100 text-indigo-700'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <button
        onClick={onClearCompleted}
        disabled={completedCount === 0}
        className="text-gray-400 hover:text-red-500 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
      >
        Clear done ({completedCount})
      </button>
    </div>
  );
}
