import React from 'react';
import { render, screen } from '@testing-library/react';
import { TodoList } from '../TodoList';
import { Todo, TodoFilter } from '@/types/todo';

describe('TodoList Component - Testing Checklist Coverage', () => {
  const mockTodos: Todo[] = [
    { id: '1', text: 'Active todo 1', completed: false },
    { id: '2', text: 'Active todo 2', completed: false },
    { id: '3', text: 'Completed todo 1', completed: true },
  ];

  const mockOnToggle = jest.fn();
  const mockOnDelete = jest.fn();
  const mockOnEdit = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('✅ Render Testing - No crash, correct UI', () => {
    it('renders without crashing', () => {
      render(
        <TodoList 
          todos={mockTodos}
          filter="all"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );
    });
  });

  describe('✅ Props Testing - Required, optional, defaults', () => {
    it('renders with all required props', () => {
      render(
        <TodoList 
          todos={mockTodos}
          filter="all"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      expect(screen.getByTestId('todo-list')).toBeInTheDocument();
    });

    it('handles different filter prop values', () => {
      const { rerender } = render(
        <TodoList 
          todos={mockTodos}
          filter="all"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );
      expect(screen.getByTestId('todo-list')).toBeInTheDocument();

      rerender(
        <TodoList 
          todos={mockTodos}
          filter="active"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );
      expect(screen.getByTestId('todo-list')).toBeInTheDocument();

      rerender(
        <TodoList 
          todos={mockTodos}
          filter="completed"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );
      expect(screen.getByTestId('todo-list')).toBeInTheDocument();
    });
  });

  describe('✅ Conditional UI Testing - Loading, error, empty states', () => {
    it('displays empty state when no todos', () => {
      render(
        <TodoList 
          todos={[]}
          filter="all"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      expect(screen.getByTestId('todo-list-empty')).toBeInTheDocument();
      expect(screen.getByText('No todos yet. Add one above!')).toBeInTheDocument();
    });

    it('displays filtered empty state for active filter', () => {
      render(
        <TodoList 
          todos={[{ id: '1', text: 'Completed', completed: true }]}
          filter="active"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      expect(screen.getByTestId('todo-list-filtered-empty')).toBeInTheDocument();
      expect(screen.getByText('No active todos.')).toBeInTheDocument();
    });

    it('displays filtered empty state for completed filter', () => {
      render(
        <TodoList 
          todos={[{ id: '1', text: 'Active', completed: false }]}
          filter="completed"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      expect(screen.getByTestId('todo-list-filtered-empty')).toBeInTheDocument();
      expect(screen.getByText('No completed todos.')).toBeInTheDocument();
    });

    it('displays todos when they exist', () => {
      render(
        <TodoList 
          todos={mockTodos}
          filter="all"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      expect(screen.getByTestId('todo-list')).toBeInTheDocument();
      expect(screen.queryByTestId('todo-list-empty')).not.toBeInTheDocument();
    });
  });

  describe('✅ Styling Testing - Correct structure', () => {
    it('renders as a ul element with correct test id', () => {
      render(
        <TodoList 
          todos={mockTodos}
          filter="all"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const list = screen.getByTestId('todo-list');
      expect(list.tagName).toBe('UL');
    });
  });

  describe('✅ Accessibility Testing - Roles, labels, ARIA', () => {
    it('has role="list" on the list element', () => {
      render(
        <TodoList 
          todos={mockTodos}
          filter="all"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const list = screen.getByTestId('todo-list');
      expect(list).toHaveAttribute('role', 'list');
    });

    it('has aria-label indicating the count', () => {
      render(
        <TodoList 
          todos={mockTodos}
          filter="all"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const list = screen.getByTestId('todo-list');
      expect(list).toHaveAttribute('aria-label', 'Todo list with 3 all items');
    });

    it('has role="status" on empty state', () => {
      render(
        <TodoList 
          todos={[]}
          filter="all"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const emptyState = screen.getByTestId('todo-list-empty');
      expect(emptyState).toHaveAttribute('role', 'status');
    });

    it('has aria-live="polite" on empty state', () => {
      render(
        <TodoList 
          todos={[]}
          filter="all"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const emptyState = screen.getByTestId('todo-list-empty');
      expect(emptyState).toHaveAttribute('aria-live', 'polite');
    });
  });

  describe('✅ Data Testing - Pass via props (don\'t test fetch)', () => {
    it('renders todos passed via props', () => {
      render(
        <TodoList 
          todos={mockTodos}
          filter="all"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      expect(screen.getByText('Active todo 1')).toBeInTheDocument();
      expect(screen.getByText('Active todo 2')).toBeInTheDocument();
      expect(screen.getByText('Completed todo 1')).toBeInTheDocument();
    });

    it('filters active todos correctly', () => {
      render(
        <TodoList 
          todos={mockTodos}
          filter="active"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      expect(screen.getByText('Active todo 1')).toBeInTheDocument();
      expect(screen.getByText('Active todo 2')).toBeInTheDocument();
      expect(screen.queryByText('Completed todo 1')).not.toBeInTheDocument();
    });

    it('filters completed todos correctly', () => {
      render(
        <TodoList 
          todos={mockTodos}
          filter="completed"
          onToggle={mockOnToggle}
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      expect(screen.queryByText('Active todo 1')).not.toBeInTheDocument();
      expect(screen.queryByText('Active todo 2')).not.toBeInTheDocument();
      expect(screen.getByText('Completed todo 1')).toBeInTheDocument();
    });
  });
});

