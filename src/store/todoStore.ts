import { create } from 'zustand';
import { Todo, TodoFilter } from '@/types/todo';

interface TodoState {
  todos: Todo[];
  filter: TodoFilter;
  addTodo: (text: string) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  editTodo: (id: string, newText: string) => void;
  setFilter: (filter: TodoFilter) => void;
  reset: () => void;
}

export const useTodoStore = create<TodoState>((set, get) => ({
  todos: [],
  filter: 'all',
  addTodo: (text: string) =>
    set(state => ({
      todos: [...state.todos, { id: Date.now().toString(), text, completed: false }],
    })),
  toggleTodo: (id: string) =>
    set(state => ({
      todos: state.todos.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)),
    })),
  deleteTodo: (id: string) =>
    set(state => ({
      todos: state.todos.filter(t => t.id !== id),
    })),
  editTodo: (id: string, newText: string) =>
    set(state => ({
      todos: state.todos.map(t => (t.id === id ? { ...t, text: newText } : t)),
    })),
  setFilter: (filter: TodoFilter) => set({ filter }),
  reset: () => set({ todos: [], filter: 'all' }),
}));
