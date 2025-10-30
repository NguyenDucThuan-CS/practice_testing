'use client';

import React from 'react';
import { Todo, TodoFilter } from '@/types/todo';
import { TodoItem } from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  filter: TodoFilter;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
}

/**
 * TodoList Component
 * 
 * Demonstrates:
 * - Conditional UI testing (loading, error, empty states)
 * - Data testing (pass via props)
 * - Props testing (required, optional, defaults)
 */
export const TodoList: React.FC<TodoListProps> = ({ 
  todos, 
  filter, 
  onToggle, 
  onDelete,
  onEdit
}) => {
  // Filter todos based on current filter
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true; // 'all'
  });

  // Empty state
  if (todos.length === 0) {
    return (
      <div 
        data-testid="todo-list-empty"
        className="text-center py-12 text-gray-500"
        role="status"
        aria-live="polite"
      >
        <p className="text-lg">No todos yet. Add one above!</p>
      </div>
    );
  }

  // Filtered empty state
  if (filteredTodos.length === 0) {
    return (
      <div 
        data-testid="todo-list-filtered-empty"
        className="text-center py-12 text-gray-500"
        role="status"
        aria-live="polite"
      >
        <p className="text-lg">
          No {filter === 'active' ? 'active' : 'completed'} todos.
        </p>
      </div>
    );
  }

  // List with todos
  return (
    <ul 
      data-testid="todo-list"
      className="space-y-2"
      role="list"
      aria-label={`Todo list with ${filteredTodos.length} ${filter} items`}
    >
      {filteredTodos.map(todo => (
        <li key={todo.id} data-testid={`todo-list-item-${todo.id}`}>
          <TodoItem 
            todo={todo} 
            onToggle={onToggle} 
            onDelete={onDelete}
            onEdit={onEdit}
          />
        </li>
      ))}
    </ul>
  );
};

