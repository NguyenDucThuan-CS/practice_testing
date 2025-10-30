import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TodoApp } from '../TodoApp';
import { useTodoStore } from '@/store/todoStore';

describe('TodoApp Component - Testing Checklist Coverage', () => {
  beforeEach(() => {
    // Reset zustand store to ensure clean state per test
    useTodoStore.getState().reset();
  });

  describe('✅ Render Testing - No crash, correct UI', () => {
    it('renders without crashing', () => {
      render(<TodoApp />);
    });

    it('renders the main title', () => {
      render(<TodoApp />);
      
      expect(screen.getByTestId('todo-app-title')).toHaveTextContent('Todo App');
    });

    it('renders all sub-components', () => {
      render(<TodoApp />);
      
      expect(screen.getByTestId('todo-app')).toBeInTheDocument();
      expect(screen.getByTestId('todo-input-form')).toBeInTheDocument();
      expect(screen.getByTestId('todo-filter')).toBeInTheDocument();
    });
  });

  describe('✅ Interactivity Testing - Full app flow', () => {
    it('allows adding a new todo', async () => {
      const user = userEvent.setup();
      render(<TodoApp />);
      
      const input = screen.getByTestId('todo-input');
      const button = screen.getByTestId('todo-add-button');
      
      await user.type(input, 'New todo item');
      await user.click(button);
      
      expect(screen.getByText('New todo item')).toBeInTheDocument();
    });

    it('allows adding multiple todos', async () => {
      const user = userEvent.setup();
      render(<TodoApp />);
      
      const input = screen.getByTestId('todo-input');
      const button = screen.getByTestId('todo-add-button');
      
      await user.type(input, 'First todo');
      await user.click(button);
      
      await user.type(input, 'Second todo');
      await user.click(button);
      
      expect(screen.getByText('First todo')).toBeInTheDocument();
      expect(screen.getByText('Second todo')).toBeInTheDocument();
    });

    it('allows toggling todo completion', async () => {
      const user = userEvent.setup();
      render(<TodoApp />);
      
      const input = screen.getByTestId('todo-input');
      const button = screen.getByTestId('todo-add-button');
      
      await user.type(input, 'Complete me');
      await user.click(button);
      
      const checkbox = screen.getByText('Complete me').closest('div')?.querySelector('input[type="checkbox"]');
      expect(checkbox).not.toBeChecked();
      
      if (checkbox) await user.click(checkbox);
      expect(checkbox).toBeChecked();
    });

    it('allows deleting a todo', async () => {
      const user = userEvent.setup();
      render(<TodoApp />);
      
      const input = screen.getByTestId('todo-input');
      const addButton = screen.getByTestId('todo-add-button');
      
      await user.type(input, 'Delete me');
      await user.click(addButton);
      
      expect(screen.getByText('Delete me')).toBeInTheDocument();
      
      const deleteButton = screen.getByRole('button', { name: /delete "delete me"/i });
      await user.click(deleteButton);
      
      expect(screen.queryByText('Delete me')).not.toBeInTheDocument();
    });

    it('filters todos correctly', async () => {
      const user = userEvent.setup();
      render(<TodoApp />);
      
      const input = screen.getByTestId('todo-input');
      const addButton = screen.getByTestId('todo-add-button');
      
      // Add an active todo
      await user.type(input, 'Active todo');
      await user.click(addButton);
      
      // Add a completed todo
      await user.type(input, 'Completed todo');
      await user.click(addButton);
      
      const checkboxes = screen.getAllByRole('checkbox');
      await user.click(checkboxes[1]); // Complete the second todo
      
      // Filter by completed
      const completedFilter = screen.getByTestId('filter-completed');
      await user.click(completedFilter);
      
      expect(screen.getByText('Completed todo')).toBeInTheDocument();
      expect(screen.queryByText('Active todo')).not.toBeInTheDocument();
    });
  });

  describe('✅ Conditional UI Testing - Empty states', () => {
    it('shows empty state initially', () => {
      render(<TodoApp />);
      
      expect(screen.getByTestId('todo-list-empty')).toBeInTheDocument();
      expect(screen.getByText('No todos yet. Add one above!')).toBeInTheDocument();
    });
  });

  describe('✅ Edit Feature Testing', () => {
    it('allows editing a todo', async () => {
      const user = userEvent.setup();
      render(<TodoApp />);
      
      const input = screen.getByTestId('todo-input');
      const addButton = screen.getByTestId('todo-add-button');
      
      // Add a todo
      await user.type(input, 'Original text');
      await user.click(addButton);
      
      expect(screen.getByText('Original text')).toBeInTheDocument();
      
      // Edit the todo
      const editButton = screen.getByRole('button', { name: /edit "original text"/i });
      await user.click(editButton);
      
      const editInput = screen.getByTestId(/edit-input/);
      await user.clear(editInput);
      await user.type(editInput, 'Edited text');
      
      const saveButton = screen.getByTestId(/save/);
      await user.click(saveButton);
      
      expect(screen.getByText('Edited text')).toBeInTheDocument();
      expect(screen.queryByText('Original text')).not.toBeInTheDocument();
    });

    it('cancels editing without saving changes', async () => {
      const user = userEvent.setup();
      render(<TodoApp />);
      
      const input = screen.getByTestId('todo-input');
      const addButton = screen.getByTestId('todo-add-button');
      
      // Add a todo
      await user.type(input, 'Keep this text');
      await user.click(addButton);
      
      // Start editing
      const editButton = screen.getByRole('button', { name: /edit "keep this text"/i });
      await user.click(editButton);
      
      const editInput = screen.getByTestId(/edit-input/);
      await user.clear(editInput);
      await user.type(editInput, 'Changed text');
      
      // Cancel editing
      const cancelButton = screen.getByTestId(/cancel/);
      await user.click(cancelButton);
      
      // Wait for state to settle
      await new Promise(resolve => setTimeout(resolve, 10));
      
      expect(screen.getByText('Keep this text')).toBeInTheDocument();
      expect(screen.queryByText('Changed text')).not.toBeInTheDocument();
    });
  });
});

