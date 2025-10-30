import React, { createContext, useContext, useMemo, useState } from 'react';
import { Todo, TodoFilter } from '@/types/todo';

interface TodoContextValue {
  todos: Todo[];
  filter: TodoFilter;
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, newText: string) => void;
  setFilter: (filter: TodoFilter) => void;
}

const TodoContext = createContext<TodoContextValue | undefined>(undefined);

export const TodoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilterState] = useState<TodoFilter>('all');

  const addTodo = (text: string) => {
    const newTodo: Todo = { id: Date.now().toString(), text, completed: false };
    setTodos(prev => [...prev, newTodo]);
  };

  const toggleTodo = (id: string) => {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  const editTodo = (id: string, newText: string) => {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, text: newText } : t)));
  };

  const setFilter = (f: TodoFilter) => setFilterState(f);

  const value = useMemo(
    () => ({ todos, filter, addTodo, toggleTodo, deleteTodo, editTodo, setFilter }),
    [todos, filter]
  );

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};

export const useTodos = (): TodoContextValue => {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error('useTodos must be used within a TodoProvider');
  return ctx;
};
