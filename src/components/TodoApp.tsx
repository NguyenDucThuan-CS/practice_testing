'use client';

import React, { useState } from 'react';
import { Todo, TodoFilter } from '@/types/todo';
import { TodoInput } from './TodoInput';
import { TodoList } from './TodoList';
import { TodoFilter as Filter } from './TodoFilter';

/**
 * TodoApp Component
 * 
 * Main component that demonstrates:
 * - Render testing (no crash, correct UI)
 * - State management
 * - Data flow via props
 */
export const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<TodoFilter>('all');

  const handleAddTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const handleToggleTodo = (id: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const handleDeleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const handleEditTodo = (id: string, newText: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: newText } : todo
    ));
  };

  const handleFilterChange = (newFilter: TodoFilter) => {
    setFilter(newFilter);
  };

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

      <TodoInput onAdd={handleAddTodo} />
      <Filter currentFilter={filter} onFilterChange={handleFilterChange} />
      <TodoList 
        todos={todos} 
        filter={filter}
        onToggle={handleToggleTodo}
        onDelete={handleDeleteTodo}
        onEdit={handleEditTodo}
      />
    </div>
  );
};

