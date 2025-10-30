'use client';

import React from 'react';
import { TodoFilter as FilterType } from '@/types/todo';

interface TodoFilterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
}

/**
 * TodoFilter Component
 * 
 * Demonstrates:
 * - Props testing (required, optional, defaults)
 * - Navigation/testing (filter state changes - analogous to router pushes)
 * - Interactivity testing (clicks, state changes)
 * - Styling testing (active vs inactive states)
 * - Accessibility testing (role="tablist", ARIA attributes)
 */
export const TodoFilter: React.FC<TodoFilterProps> = ({ 
  currentFilter, 
  onFilterChange 
}) => {
  const filters: { value: FilterType; label: string }[] = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' }
  ];

  return (
    <div 
      data-testid="todo-filter"
      role="tablist"
      aria-label="Filter todos"
      className="flex gap-2"
    >
      {filters.map(({ value, label }) => (
        <button
          key={value}
          data-testid={`filter-${value}`}
          onClick={() => onFilterChange(value)}
          role="tab"
          aria-selected={currentFilter === value}
          aria-controls="todo-list"
          className={`px-4 py-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
            currentFilter === value
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

