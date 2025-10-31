import React from 'react';
import { renderHook, waitFor } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  useTodosQuery,
  useFilterQuery,
  useAddTodoMutation,
  useToggleTodoMutation,
  useDeleteTodoMutation,
  useEditTodoMutation,
  useSetFilterMutation,
} from '@/hooks/useTodos';

const createWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });

  const Wrapper = ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
  Wrapper.displayName = 'QueryWrapper';
  return Wrapper;
};

describe('React Query Hooks', () => {

  describe('useTodosQuery', () => {
    it('fetches todos successfully', async () => {
      const { result } = renderHook(() => useTodosQuery(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => expect(result.current.isSuccess).toBe(true));
      expect(result.current.data).toEqual([]);
    });
  });

  describe('useFilterQuery', () => {
    it('fetches filter successfully', async () => {
      const { result } = renderHook(() => useFilterQuery(), {
        wrapper: createWrapper(),
      });

      await waitFor(() => expect(result.current.isSuccess).toBe(true));
      expect(result.current.data).toBe('all');
    });
  });

  describe('useAddTodoMutation', () => {
    it('adds a todo and invalidates todos query', async () => {
      const wrapper = createWrapper();
      const { result: queryResult } = renderHook(() => useTodosQuery(), {
        wrapper,
      });

      const { result: mutationResult } = renderHook(() => useAddTodoMutation(), {
        wrapper,
      });

      mutationResult.current.mutate('New Task');

      await waitFor(() => expect(mutationResult.current.isSuccess).toBe(true));
      
      await waitFor(() => {
        const todos = queryResult.current.data || [];
        expect(todos.length).toBeGreaterThan(0);
        expect(todos[0].text).toBe('New Task');
      });
    });
  });

  describe('useToggleTodoMutation', () => {
    it('toggles todo completion', async () => {
      const wrapper = createWrapper();
      
      // First add a todo
      const { result: addResult } = renderHook(() => useAddTodoMutation(), {
        wrapper,
      });
      
      addResult.current.mutate('Task to toggle');
      await waitFor(() => expect(addResult.current.isSuccess).toBe(true));

      const { result: queryResult } = renderHook(() => useTodosQuery(), {
        wrapper,
      });

      await waitFor(() => {
        const todos = queryResult.current.data || [];
        expect(todos.length).toBe(1);
      });

      const todoId = queryResult.current.data?.[0]?.id;
      expect(todoId).toBeDefined();

      const { result: toggleResult } = renderHook(() => useToggleTodoMutation(), {
        wrapper,
      });

      toggleResult.current.mutate(todoId!);

      await waitFor(() => expect(toggleResult.current.isSuccess).toBe(true));

      await waitFor(() => {
        const todos = queryResult.current.data || [];
        expect(todos[0].completed).toBe(true);
      });
    });
  });

  describe('useDeleteTodoMutation', () => {
    it('deletes a todo', async () => {
      const wrapper = createWrapper();
      
      // First add a todo
      const { result: addResult } = renderHook(() => useAddTodoMutation(), {
        wrapper,
      });
      
      addResult.current.mutate('Task to delete');
      await waitFor(() => expect(addResult.current.isSuccess).toBe(true));

      const { result: queryResult } = renderHook(() => useTodosQuery(), {
        wrapper,
      });

      await waitFor(() => {
        const todos = queryResult.current.data || [];
        expect(todos.length).toBe(1);
      });

      const todoId = queryResult.current.data?.[0]?.id;
      expect(todoId).toBeDefined();

      const { result: deleteResult } = renderHook(() => useDeleteTodoMutation(), {
        wrapper,
      });

      deleteResult.current.mutate(todoId!);

      await waitFor(() => expect(deleteResult.current.isSuccess).toBe(true));

      await waitFor(() => {
        const todos = queryResult.current.data || [];
        expect(todos.length).toBe(0);
      });
    });
  });

  describe('useEditTodoMutation', () => {
    it('edits a todo', async () => {
      const wrapper = createWrapper();
      
      // First add a todo
      const { result: addResult } = renderHook(() => useAddTodoMutation(), {
        wrapper,
      });
      
      addResult.current.mutate('Original text');
      await waitFor(() => expect(addResult.current.isSuccess).toBe(true));

      const { result: queryResult } = renderHook(() => useTodosQuery(), {
        wrapper,
      });

      await waitFor(() => {
        const todos = queryResult.current.data || [];
        expect(todos.length).toBe(1);
      });

      const todoId = queryResult.current.data?.[0]?.id;
      expect(todoId).toBeDefined();

      const { result: editResult } = renderHook(() => useEditTodoMutation(), {
        wrapper,
      });

      editResult.current.mutate({ id: todoId!, text: 'Edited text' });

      await waitFor(() => expect(editResult.current.isSuccess).toBe(true));

      await waitFor(() => {
        const todos = queryResult.current.data || [];
        expect(todos[0].text).toBe('Edited text');
      });
    });
  });

  describe('useSetFilterMutation', () => {
    it('sets filter and updates query data', async () => {
      const wrapper = createWrapper();
      
      const { result: filterQueryResult } = renderHook(() => useFilterQuery(), {
        wrapper,
      });

      await waitFor(() => expect(filterQueryResult.current.isSuccess).toBe(true));
      expect(filterQueryResult.current.data).toBe('all');

      const { result: filterMutationResult } = renderHook(() => useSetFilterMutation(), {
        wrapper,
      });

      filterMutationResult.current.mutate('completed');

      await waitFor(() => expect(filterMutationResult.current.isSuccess).toBe(true));

      await waitFor(() => {
        expect(filterQueryResult.current.data).toBe('completed');
      });
    });
  });
});

