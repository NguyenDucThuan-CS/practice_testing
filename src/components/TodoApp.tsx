'use client';

import React from 'react';
import { TodoInput } from './TodoInput';
import { TodoList } from './TodoList';
import { TodoFilter as Filter } from './TodoFilter';
import { TodoProvider, useTodos } from '@/context/TodoContext';

/**
 * TodoApp Component
 * 
 * Now uses Context API for state management while
 * preserving prop-driven children for compatibility/testing.
 */
const TodoAppInner: React.FC = () => {
  const { todos, filter, addTodo, toggleTodo, deleteTodo, editTodo, setFilter } = useTodos();

  return (
    <div 
      data-testid="todo-app"
      className="w-full max-w-2xl mx-auto p-6 space-y-6"
    >
      <header>
        <h1 
          data-testid="todo-app-title"
          className="text-3xl font-bold text-gray-900 mb-2"
        >
          Todo App
        </h1>
        <p className="text-gray-600">
          A practical example of unit testing in React
        </p>
      </header>

      <TodoInput onAdd={addTodo} />
      <Filter currentFilter={filter} onFilterChange={setFilter} />
      <TodoList 
        todos={todos} 
        filter={filter}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        onEdit={editTodo}
      />
    </div>
  );
};

export const TodoApp: React.FC = () => {
  return (
    <TodoProvider>
      <TodoAppInner />
    </TodoProvider>
  );
};

