import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Todo, TodoFilter } from '@/types/todo';

// API base URL - defaults to backend running on port 3001
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

// Real API calls to backend
const fetchTodos = async (): Promise<Todo[]> => {
  const response = await fetch(`${API_BASE_URL}/todos`);
  if (!response.ok) {
    throw new Error('Failed to fetch todos');
  }
  return response.json();
};

const addTodoAPI = async (text: string): Promise<Todo> => {
  const response = await fetch(`${API_BASE_URL}/todos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });
  if (!response.ok) {
    throw new Error('Failed to create todo');
  }
  return response.json();
};

const toggleTodoAPI = async (id: string): Promise<Todo> => {
  const response = await fetch(`${API_BASE_URL}/todos/${id}/toggle`, {
    method: 'PATCH',
  });
  if (!response.ok) {
    throw new Error('Failed to toggle todo');
  }
  return response.json();
};

const deleteTodoAPI = async (id: string): Promise<void> => {
  const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete todo');
  }
};

const editTodoAPI = async ({ id, text }: { id: string; text: string }): Promise<Todo> => {
  const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });
  if (!response.ok) {
    throw new Error('Failed to update todo');
  }
  return response.json();
};

const fetchFilter = async (): Promise<TodoFilter> => {
  const response = await fetch(`${API_BASE_URL}/todos/filter`);
  if (!response.ok) {
    throw new Error('Failed to fetch filter');
  }
  const data = await response.json();
  return data.filter;
};

const setFilterAPI = async (filter: TodoFilter): Promise<TodoFilter> => {
  const response = await fetch(`${API_BASE_URL}/todos/filter`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ filter }),
  });
  if (!response.ok) {
    throw new Error('Failed to set filter');
  }
  const data = await response.json();
  return data.filter;
};

// React Query hooks
export const useTodosQuery = () => {
  return useQuery({
    queryKey: ['todos'],
    queryFn: fetchTodos,
    initialData: [],
  });
};

export const useFilterQuery = () => {
  return useQuery<TodoFilter>({
    queryKey: ['filter'],
    queryFn: fetchFilter,
    initialData: 'all' as TodoFilter,
  });
};

export const useAddTodoMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addTodoAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
};

export const useToggleTodoMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: toggleTodoAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
};

export const useDeleteTodoMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteTodoAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
};

export const useEditTodoMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: editTodoAPI,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['todos'] });
    },
  });
};

export const useSetFilterMutation = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: setFilterAPI,
    onSuccess: (filter) => {
      queryClient.setQueryData(['filter'], filter);
    },
  });
};

// Reset function for testing (now a no-op since we use real API)
// This is kept for backward compatibility with tests
export const resetTodosStore = () => {
  // No-op: real API doesn't have a reset endpoint
  // Tests should handle cleanup differently
};

