'use client';

import React from 'react';
import { TodoFilter } from '@/types/todo';
import { TodoInput } from './TodoInput';
import { TodoList } from './TodoList';
import { TodoFilter as Filter } from './TodoFilter';
import {
  useTodosQuery,
  useFilterQuery,
  useAddTodoMutation,
  useToggleTodoMutation,
  useDeleteTodoMutation,
  useEditTodoMutation,
  useSetFilterMutation,
} from '@/hooks/useTodos';

/**
 * TodoApp Component using React Query
 * 
 * Main component that demonstrates:
 * - Render testing (no crash, correct UI)
 * - State management with React Query
 * - Data flow via props
 */
export const TodoApp: React.FC = () => {
  const { data: todos = [] } = useTodosQuery();
  const { data: filter = 'all' } = useFilterQuery();
  const addTodoMutation = useAddTodoMutation();
  const toggleTodoMutation = useToggleTodoMutation();
  const deleteTodoMutation = useDeleteTodoMutation();
  const editTodoMutation = useEditTodoMutation();
  const setFilterMutation = useSetFilterMutation();

  const handleAddTodo = (text: string) => {
    addTodoMutation.mutate(text);
  };

  const handleToggleTodo = (id: string) => {
    toggleTodoMutation.mutate(id);
  };

  const handleDeleteTodo = (id: string) => {
    deleteTodoMutation.mutate(id);
  };

  const handleEditTodo = (id: string, newText: string) => {
    editTodoMutation.mutate({ id, text: newText });
  };

  const handleFilterChange = (newFilter: TodoFilter) => {
    setFilterMutation.mutate(newFilter);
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

