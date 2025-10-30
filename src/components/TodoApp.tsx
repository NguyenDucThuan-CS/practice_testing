'use client';

import React from 'react';
import { TodoInput } from './TodoInput';
import { TodoList } from './TodoList';
import { TodoFilter as Filter } from './TodoFilter';
import { useTodoStore } from '@/store/todoStore';

/**
 * TodoApp Component using zustand store
 */
export const TodoApp: React.FC = () => {
  const { todos, filter, addTodo, toggleTodo, deleteTodo, editTodo, setFilter } = useTodoStore();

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

