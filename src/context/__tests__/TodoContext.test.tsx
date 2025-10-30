import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TodoProvider, useTodos } from '@/context/TodoContext';

const Consumer: React.FC = () => {
  const { todos, filter, addTodo, toggleTodo, deleteTodo, editTodo, setFilter } = useTodos();
  return (
    <div>
      <div data-testid="filter">{filter}</div>
      <ul data-testid="todos">
        {todos.map(t => (
          <li key={t.id}>
            <span data-testid={`todo-text-${t.id}`}>{t.text}</span>
            <span data-testid={`todo-completed-${t.id}`}>{String(t.completed)}</span>
          </li>
        ))}
      </ul>
      <button data-testid="add" onClick={() => addTodo('A')}>add</button>
      <button data-testid="toggle" onClick={() => todos[0] && toggleTodo(todos[0].id)}>toggle</button>
      <button data-testid="delete" onClick={() => todos[0] && deleteTodo(todos[0].id)}>delete</button>
      <button data-testid="edit" onClick={() => todos[0] && editTodo(todos[0].id, 'B')}>edit</button>
      <button data-testid="filter-active" onClick={() => setFilter('active')}>filter-active</button>
    </div>
  );
};

const renderWithProvider = () =>
  render(
    <TodoProvider>
      <Consumer />
    </TodoProvider>
  );

describe('TodoContext', () => {
  it('adds a todo', async () => {
    const user = userEvent.setup();
    renderWithProvider();
    await user.click(screen.getByTestId('add'));
    const list = screen.getByTestId('todos');
    expect(list.children.length).toBe(1);
  });

  it('toggles a todo', async () => {
    const user = userEvent.setup();
    renderWithProvider();
    await user.click(screen.getByTestId('add'));
    await user.click(screen.getByTestId('toggle'));
    const completed = screen.getByTestId(/todo-completed-/);
    expect(completed).toHaveTextContent('true');
  });

  it('edits a todo', async () => {
    const user = userEvent.setup();
    renderWithProvider();
    await user.click(screen.getByTestId('add'));
    await user.click(screen.getByTestId('edit'));
    const text = screen.getByTestId(/todo-text-/);
    expect(text).toHaveTextContent('B');
  });

  it('deletes a todo', async () => {
    const user = userEvent.setup();
    renderWithProvider();
    await user.click(screen.getByTestId('add'));
    await user.click(screen.getByTestId('delete'));
    const list = screen.getByTestId('todos');
    expect(list.children.length).toBe(0);
  });

  it('sets filter', async () => {
    const user = userEvent.setup();
    renderWithProvider();
    expect(screen.getByTestId('filter')).toHaveTextContent('all');
    await user.click(screen.getByTestId('filter-active'));
    expect(screen.getByTestId('filter')).toHaveTextContent('active');
  });
});
