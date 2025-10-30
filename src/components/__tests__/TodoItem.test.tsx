import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TodoItem } from '../TodoItem';
import { Todo } from '@/types/todo';

describe('TodoItem Component - Testing Checklist Coverage', () => {
  const mockTodo: Todo = {
    id: '1',
    text: 'Test todo item',
    completed: false,
  };

  const mockOnToggle = jest.fn();
  const mockOnDelete = jest.fn();
  const mockOnEdit = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('✅ Render Testing - No crash, correct UI', () => {
    it('renders without crashing', () => {
      render(
      <TodoItem 
        todo={mockTodo} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onEdit={mockOnEdit}
      />
      );
    });

    it('displays the todo text correctly', () => {
      render(
      <TodoItem 
        todo={mockTodo} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onEdit={mockOnEdit}
      />
      );
      
      const textElement = screen.getByTestId('todo-item-1-text');
      expect(textElement).toHaveTextContent('Test todo item');
    });

    it('displays checkbox and delete button', () => {
      render(
      <TodoItem 
        todo={mockTodo} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onEdit={mockOnEdit}
      />
      );
      
      expect(screen.getByTestId('todo-item-1-checkbox')).toBeInTheDocument();
      expect(screen.getByTestId('todo-item-1-delete')).toBeInTheDocument();
    });
  });

  describe('✅ Props Testing - Required, optional, defaults', () => {
    it('renders with required props', () => {
      render(
      <TodoItem 
        todo={mockTodo} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onEdit={mockOnEdit}
      />
      );
      
      expect(screen.getByTestId('todo-item-1')).toBeInTheDocument();
    });

    it('uses default testId when optional prop is not provided', () => {
      render(
      <TodoItem 
        todo={mockTodo} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onEdit={mockOnEdit}
      />
      );
      
      expect(screen.getByTestId('todo-item-1')).toBeInTheDocument();
    });

    it('uses custom testId when provided', () => {
      render(
        <TodoItem 
          todo={mockTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
          testId="custom-id"
        />
      );
      
      expect(screen.getByTestId('custom-id')).toBeInTheDocument();
    });
  });

  describe('✅ Interactivity Testing - Clicks, inputs, state changes', () => {
    it('calls onToggle when checkbox is clicked', () => {
      render(
      <TodoItem 
        todo={mockTodo} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onEdit={mockOnEdit}
      />
      );
      
      const checkbox = screen.getByTestId('todo-item-1-checkbox');
      fireEvent.click(checkbox);
      
      expect(mockOnToggle).toHaveBeenCalledTimes(1);
      expect(mockOnToggle).toHaveBeenCalledWith('1');
    });

    it('calls onDelete when delete button is clicked', () => {
      render(
      <TodoItem 
        todo={mockTodo} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onEdit={mockOnEdit}
      />
      );
      
      const deleteButton = screen.getByTestId('todo-item-1-delete');
      fireEvent.click(deleteButton);
      
      expect(mockOnDelete).toHaveBeenCalledTimes(1);
      expect(mockOnDelete).toHaveBeenCalledWith('1');
    });

    it('handles multiple toggle clicks', () => {
      render(
      <TodoItem 
        todo={mockTodo} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onEdit={mockOnEdit}
      />
      );
      
      const checkbox = screen.getByTestId('todo-item-1-checkbox');
      fireEvent.click(checkbox);
      fireEvent.click(checkbox);
      
      expect(mockOnToggle).toHaveBeenCalledTimes(2);
    });
  });

  describe('✅ Styling Testing - Correct classes', () => {
    it('applies correct classes for incomplete todo', () => {
      const incompleteTodo: Todo = { ...mockTodo, completed: false };
      
      const { container } = render(
        <TodoItem 
          todo={incompleteTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );
      
      const item = container.firstChild;
      expect(item).toHaveClass('bg-white', 'border-gray-400');
      expect(item).not.toHaveClass('bg-gray-100', 'border-gray-300');
    });

    it('applies correct classes for completed todo', () => {
      const completedTodo: Todo = { ...mockTodo, completed: true };
      
      const { container } = render(
        <TodoItem 
          todo={completedTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );
      
      const item = container.firstChild;
      expect(item).toHaveClass('bg-gray-100', 'border-gray-300');
      expect(item).not.toHaveClass('bg-white');
    });

    it('applies line-through to completed todo text', () => {
      const completedTodo: Todo = { ...mockTodo, completed: true };
      
      render(
        <TodoItem 
          todo={completedTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );
      
      const textElement = screen.getByTestId('todo-item-1-text');
      expect(textElement).toHaveClass('line-through', 'text-gray-500');
    });
  });

  describe('✅ Accessibility Testing - Roles, labels, ARIA', () => {
    it('has correct ARIA label on checkbox for incomplete todo', () => {
      render(
      <TodoItem 
        todo={mockTodo} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onEdit={mockOnEdit}
      />
      );
      
      const checkbox = screen.getByTestId('todo-item-1-checkbox');
      expect(checkbox).toHaveAttribute('aria-label', 'Mark "Test todo item" as complete');
    });

    it('has correct ARIA label on checkbox for completed todo', () => {
      const completedTodo: Todo = { ...mockTodo, completed: true };
      
      render(
        <TodoItem 
          todo={completedTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );
      
      const checkbox = screen.getByTestId('todo-item-1-checkbox');
      expect(checkbox).toHaveAttribute('aria-label', 'Mark "Test todo item" as incomplete');
    });

    it('has role="status" on the text element', () => {
      render(
      <TodoItem 
        todo={mockTodo} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onEdit={mockOnEdit}
      />
      );
      
      const textElement = screen.getByTestId('todo-item-1-text');
      expect(textElement).toHaveAttribute('role', 'status');
    });

    it('has correct ARIA label on delete button', () => {
      render(
      <TodoItem 
        todo={mockTodo} 
        onToggle={mockOnToggle} 
        onDelete={mockOnDelete}
        onEdit={mockOnEdit}
      />
      );
      
      const deleteButton = screen.getByTestId('todo-item-1-delete');
      expect(deleteButton).toHaveAttribute('aria-label', 'Delete "Test todo item"');
    });

    it('has correct aria-label on text element indicating status', () => {
      const completedTodo: Todo = { ...mockTodo, completed: true };
      
      render(
        <TodoItem 
          todo={completedTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );
      
      const textElement = screen.getByTestId('todo-item-1-text');
      expect(textElement).toHaveAttribute('aria-label', 'Todo: Test todo item. Status: completed');
    });
  });

  describe('✅ Data Testing - Pass via props (don\'t test fetch)', () => {
    it('renders todo data passed via props', () => {
      render(
        <TodoItem 
          todo={mockTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );
      
      expect(screen.getByText('Test todo item')).toBeInTheDocument();
      expect(screen.getByTestId('todo-item-1-checkbox')).not.toBeChecked();
    });

    it('renders completed todo data correctly', () => {
      const completedTodo: Todo = {
        id: '2',
        text: 'Completed task',
        completed: true,
      };
      
      render(
        <TodoItem 
          todo={completedTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );
      
      expect(screen.getByText('Completed task')).toBeInTheDocument();
      expect(screen.getByTestId('todo-item-2-checkbox')).toBeChecked();
    });
  });

  describe('✅ Edit Feature Testing', () => {
    it('renders Edit button in non-editing mode', () => {
      render(
        <TodoItem 
          todo={mockTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      expect(screen.getByTestId('todo-item-1-edit')).toBeInTheDocument();
      expect(screen.getByText('Edit')).toBeInTheDocument();
    });

    it('enters edit mode when Edit button is clicked', async () => {
      const user = userEvent.setup();
      render(
        <TodoItem 
          todo={mockTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const editButton = screen.getByTestId('todo-item-1-edit');
      await user.click(editButton);

      expect(screen.getByTestId('todo-item-1-edit-input')).toBeInTheDocument();
      expect(screen.getByTestId('todo-item-1-save')).toBeInTheDocument();
      expect(screen.getByTestId('todo-item-1-cancel')).toBeInTheDocument();
      expect(screen.queryByTestId('todo-item-1-edit')).not.toBeInTheDocument();
    });

    it('displays current todo text in edit input', async () => {
      const user = userEvent.setup();
      render(
        <TodoItem 
          todo={mockTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const editButton = screen.getByTestId('todo-item-1-edit');
      await user.click(editButton);

      const input = screen.getByTestId('todo-item-1-edit-input') as HTMLInputElement;
      expect(input.value).toBe('Test todo item');
    });

    it('calls onEdit when Save button is clicked with new text', async () => {
      const user = userEvent.setup();
      render(
        <TodoItem 
          todo={mockTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const editButton = screen.getByTestId('todo-item-1-edit');
      await user.click(editButton);

      const input = screen.getByTestId('todo-item-1-edit-input');
      await user.clear(input);
      await user.type(input, 'Updated todo text');

      const saveButton = screen.getByTestId('todo-item-1-save');
      await user.click(saveButton);

      expect(mockOnEdit).toHaveBeenCalledTimes(1);
      expect(mockOnEdit).toHaveBeenCalledWith('1', 'Updated todo text');
      expect(screen.queryByTestId('todo-item-1-edit-input')).not.toBeInTheDocument();
    });

    it('calls onEdit when Enter key is pressed', async () => {
      const user = userEvent.setup();
      render(
        <TodoItem 
          todo={mockTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const editButton = screen.getByTestId('todo-item-1-edit');
      await user.click(editButton);

      const input = screen.getByTestId('todo-item-1-edit-input');
      await user.clear(input);
      await user.type(input, 'New text{Enter}');

      expect(mockOnEdit).toHaveBeenCalledWith('1', 'New text');
    });

    it('cancels editing when Cancel button is clicked', async () => {
      const user = userEvent.setup();
      render(
        <TodoItem 
          todo={mockTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const editButton = screen.getByTestId('todo-item-1-edit');
      await user.click(editButton);

      const input = screen.getByTestId('todo-item-1-edit-input');
      await user.clear(input);
      await user.type(input, 'Changed text');

      const cancelButton = screen.getByTestId('todo-item-1-cancel');
      await user.click(cancelButton);

      expect(mockOnEdit).not.toHaveBeenCalled();
      expect(screen.queryByTestId('todo-item-1-edit-input')).not.toBeInTheDocument();
      expect(screen.getByText('Test todo item')).toBeInTheDocument();
    });

    it('cancels editing when Escape key is pressed', async () => {
      const user = userEvent.setup();
      render(
        <TodoItem 
          todo={mockTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const editButton = screen.getByTestId('todo-item-1-edit');
      await user.click(editButton);

      const input = screen.getByTestId('todo-item-1-edit-input');
      await user.clear(input);
      await user.type(input, 'Changed text{Escape}');

      expect(mockOnEdit).not.toHaveBeenCalled();
      expect(screen.queryByTestId('todo-item-1-edit-input')).not.toBeInTheDocument();
    });

    it('does not call onEdit when saving with same text', async () => {
      const user = userEvent.setup();
      render(
        <TodoItem 
          todo={mockTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const editButton = screen.getByTestId('todo-item-1-edit');
      await user.click(editButton);

      const saveButton = screen.getByTestId('todo-item-1-save');
      await user.click(saveButton);

      expect(mockOnEdit).not.toHaveBeenCalled();
    });

    it('does not call onEdit when saving empty text', async () => {
      const user = userEvent.setup();
      render(
        <TodoItem 
          todo={mockTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const editButton = screen.getByTestId('todo-item-1-edit');
      await user.click(editButton);

      const input = screen.getByTestId('todo-item-1-edit-input');
      await user.clear(input);

      const saveButton = screen.getByTestId('todo-item-1-save');
      await user.click(saveButton);

      expect(mockOnEdit).not.toHaveBeenCalled();
    });

    it('trims whitespace when saving', async () => {
      const user = userEvent.setup();
      render(
        <TodoItem 
          todo={mockTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const editButton = screen.getByTestId('todo-item-1-edit');
      await user.click(editButton);

      const input = screen.getByTestId('todo-item-1-edit-input');
      await user.clear(input);
      await user.type(input, '  Trimmed text  ');

      const saveButton = screen.getByTestId('todo-item-1-save');
      await user.click(saveButton);

      expect(mockOnEdit).toHaveBeenCalledWith('1', 'Trimmed text');
    });


    it('has correct ARIA label on Edit button', () => {
      render(
        <TodoItem 
          todo={mockTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const editButton = screen.getByTestId('todo-item-1-edit');
      expect(editButton).toHaveAttribute('aria-label', 'Edit "Test todo item"');
    });

    it('has correct ARIA label on edit input', async () => {
      const user = userEvent.setup();
      render(
        <TodoItem 
          todo={mockTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const editButton = screen.getByTestId('todo-item-1-edit');
      await user.click(editButton);

      const input = screen.getByTestId('todo-item-1-edit-input');
      expect(input).toHaveAttribute('aria-label', 'Edit todo "Test todo item"');
    });

    it('applies correct styling classes in edit mode', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <TodoItem 
          todo={mockTodo} 
          onToggle={mockOnToggle} 
          onDelete={mockOnDelete}
          onEdit={mockOnEdit}
        />
      );

      const editButton = screen.getByTestId('todo-item-1-edit');
      await user.click(editButton);

      const input = screen.getByTestId('todo-item-1-edit-input');
      expect(input).toHaveClass('border-blue-500');
      expect(screen.getByTestId('todo-item-1-save')).toHaveClass('bg-green-500');
      expect(screen.getByTestId('todo-item-1-cancel')).toHaveClass('bg-gray-500');
    });
  });
});

