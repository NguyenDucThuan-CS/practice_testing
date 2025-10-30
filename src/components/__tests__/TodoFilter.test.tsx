import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { TodoFilter } from '../TodoFilter';
import { TodoFilter as FilterType } from '@/types/todo';

describe('TodoFilter Component - Testing Checklist Coverage', () => {
  const mockOnFilterChange = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('✅ Render Testing - No crash, correct UI', () => {
    it('renders without crashing', () => {
      render(
        <TodoFilter 
          currentFilter="all" 
          onFilterChange={mockOnFilterChange}
        />
      );
    });

    it('renders all filter buttons', () => {
      render(
        <TodoFilter 
          currentFilter="all" 
          onFilterChange={mockOnFilterChange}
        />
      );

      expect(screen.getByTestId('filter-all')).toBeInTheDocument();
      expect(screen.getByTestId('filter-active')).toBeInTheDocument();
      expect(screen.getByTestId('filter-completed')).toBeInTheDocument();
    });
  });

  describe('✅ Props Testing - Required, optional, defaults', () => {
    it('renders with required props', () => {
      render(
        <TodoFilter 
          currentFilter="all" 
          onFilterChange={mockOnFilterChange}
        />
      );

      expect(screen.getByTestId('todo-filter')).toBeInTheDocument();
    });

    it('renders different filter states correctly', () => {
      const { rerender } = render(
        <TodoFilter 
          currentFilter="all" 
          onFilterChange={mockOnFilterChange}
        />
      );
      expect(screen.getByTestId('filter-all')).toHaveClass('bg-blue-500');

      rerender(
        <TodoFilter 
          currentFilter="active" 
          onFilterChange={mockOnFilterChange}
        />
      );
      expect(screen.getByTestId('filter-active')).toHaveClass('bg-blue-500');

      rerender(
        <TodoFilter 
          currentFilter="completed" 
          onFilterChange={mockOnFilterChange}
        />
      );
      expect(screen.getByTestId('filter-completed')).toHaveClass('bg-blue-500');
    });
  });

  describe('✅ Navigation/Interactivity Testing - State changes', () => {
    it('calls onFilterChange when clicking a filter button', () => {
      render(
        <TodoFilter 
          currentFilter="all" 
          onFilterChange={mockOnFilterChange}
        />
      );

      const activeButton = screen.getByTestId('filter-active');
      fireEvent.click(activeButton);

      expect(mockOnFilterChange).toHaveBeenCalledTimes(1);
      expect(mockOnFilterChange).toHaveBeenCalledWith('active');
    });

    it('can switch between all filters', () => {
      render(
        <TodoFilter 
          currentFilter="all" 
          onFilterChange={mockOnFilterChange}
        />
      );

      fireEvent.click(screen.getByTestId('filter-active'));
      expect(mockOnFilterChange).toHaveBeenCalledWith('active');

      mockOnFilterChange.mockClear();
      fireEvent.click(screen.getByTestId('filter-completed'));
      expect(mockOnFilterChange).toHaveBeenCalledWith('completed');

      mockOnFilterChange.mockClear();
      fireEvent.click(screen.getByTestId('filter-all'));
      expect(mockOnFilterChange).toHaveBeenCalledWith('all');
    });
  });

  describe('✅ Styling Testing - Correct classes', () => {
    it('applies active styling to current filter', () => {
      render(
        <TodoFilter 
          currentFilter="active" 
          onFilterChange={mockOnFilterChange}
        />
      );

      const activeButton = screen.getByTestId('filter-active');
      expect(activeButton).toHaveClass('bg-blue-500', 'text-white');

      const allButton = screen.getByTestId('filter-all');
      expect(allButton).toHaveClass('bg-gray-200', 'text-gray-700');
      expect(allButton).not.toHaveClass('bg-blue-500');
    });

    it('applies inactive styling to non-current filters', () => {
      render(
        <TodoFilter 
          currentFilter="all" 
          onFilterChange={mockOnFilterChange}
        />
      );

      const activeButton = screen.getByTestId('filter-active');
      expect(activeButton).toHaveClass('bg-gray-200', 'text-gray-700');
      expect(activeButton).not.toHaveClass('bg-blue-500');
    });
  });

  describe('✅ Accessibility Testing - Roles, labels, ARIA', () => {
    it('has role="tablist" on container', () => {
      render(
        <TodoFilter 
          currentFilter="all" 
          onFilterChange={mockOnFilterChange}
        />
      );

      const container = screen.getByTestId('todo-filter');
      expect(container).toHaveAttribute('role', 'tablist');
    });

    it('has role="tab" on filter buttons', () => {
      render(
        <TodoFilter 
          currentFilter="all" 
          onFilterChange={mockOnFilterChange}
        />
      );

      const allButton = screen.getByTestId('filter-all');
      expect(allButton).toHaveAttribute('role', 'tab');
    });

    it('has aria-selected on buttons', () => {
      render(
        <TodoFilter 
          currentFilter="active" 
          onFilterChange={mockOnFilterChange}
        />
      );

      expect(screen.getByTestId('filter-active')).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByTestId('filter-all')).toHaveAttribute('aria-selected', 'false');
      expect(screen.getByTestId('filter-completed')).toHaveAttribute('aria-selected', 'false');
    });

    it('has aria-controls on buttons', () => {
      render(
        <TodoFilter 
          currentFilter="all" 
          onFilterChange={mockOnFilterChange}
        />
      );

      const allButton = screen.getByTestId('filter-all');
      expect(allButton).toHaveAttribute('aria-controls', 'todo-list');
    });

    it('has aria-label on container', () => {
      render(
        <TodoFilter 
          currentFilter="all" 
          onFilterChange={mockOnFilterChange}
        />
      );

      const container = screen.getByTestId('todo-filter');
      expect(container).toHaveAttribute('aria-label', 'Filter todos');
    });
  });

  describe('✅ Data Testing - Pass via props', () => {
    it('displays correct labels for each filter', () => {
      render(
        <TodoFilter 
          currentFilter="all" 
          onFilterChange={mockOnFilterChange}
        />
      );

      expect(screen.getByText('All')).toBeInTheDocument();
      expect(screen.getByText('Active')).toBeInTheDocument();
      expect(screen.getByText('Completed')).toBeInTheDocument();
    });
  });
});
