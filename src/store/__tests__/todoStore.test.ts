import { act } from 'react-dom/test-utils';
import { useTodoStore } from '@/store/todoStore';

// Helper to run updates within act and reset store between tests
const resetStore = () => {
  const { reset } = useTodoStore.getState();
  act(() => reset());
};

describe('zustand useTodoStore', () => {
  beforeEach(() => {
    resetStore();
  });

  it('adds a todo', () => {
    const { addTodo, todos } = useTodoStore.getState();
    act(() => addTodo('Task 1'));
    expect(useTodoStore.getState().todos).toHaveLength(1);
    expect(useTodoStore.getState().todos[0].text).toBe('Task 1');
  });

  it('toggles a todo', () => {
    const { addTodo, toggleTodo } = useTodoStore.getState();
    act(() => addTodo('Task'));
    const id = useTodoStore.getState().todos[0].id;
    act(() => toggleTodo(id));
    expect(useTodoStore.getState().todos[0].completed).toBe(true);
  });

  it('edits a todo', () => {
    const { addTodo, editTodo } = useTodoStore.getState();
    act(() => addTodo('Old'));
    const id = useTodoStore.getState().todos[0].id;
    act(() => editTodo(id, 'New'));
    expect(useTodoStore.getState().todos[0].text).toBe('New');
  });

  it('deletes a todo', () => {
    const { addTodo, deleteTodo } = useTodoStore.getState();
    act(() => addTodo('X'));
    const id = useTodoStore.getState().todos[0].id;
    act(() => deleteTodo(id));
    expect(useTodoStore.getState().todos).toHaveLength(0);
  });

  it('sets filter', () => {
    const { setFilter } = useTodoStore.getState();
    act(() => setFilter('completed'));
    expect(useTodoStore.getState().filter).toBe('completed');
  });
});
