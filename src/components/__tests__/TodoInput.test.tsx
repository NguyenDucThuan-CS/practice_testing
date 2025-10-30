import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TodoInput } from '../TodoInput';

describe('TodoInput Component - Testing Checklist Coverage', () => {
  const mockOnAdd = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('✅ Render Testing - No crash, correct UI', () => {
    it('renders without crashing', () => {
      render(<TodoInput onAdd={mockOnAdd} />);
    });

    it('renders input and button', () => {
      render(<TodoInput onAdd={mockOnAdd} />);

      expect(screen.getByTestId('todo-input')).toBeInTheDocument();
      expect(screen.getByTestId('todo-add-button')).toBeInTheDocument();
    });
  });

  describe('✅ Props Testing - Required, optional, defaults', () => {
    it('renders with required prop', () => {
      render(<TodoInput onAdd={mockOnAdd} />);

      expect(screen.getByTestId('todo-input-form')).toBeInTheDocument();
    });

    it('uses default placeholder when not provided', () => {
      render(<TodoInput onAdd={mockOnAdd} />);

      const input = screen.getByTestId('todo-input');
      expect(input).toHaveAttribute('placeholder', 'Add a new todo...');
    });

    it('uses custom placeholder when provided', () => {
      render(<TodoInput onAdd={mockOnAdd} placeholder="Custom placeholder" />);

      const input = screen.getByTestId('todo-input');
      expect(input).toHaveAttribute('placeholder', 'Custom placeholder');
    });

    it('displays custom error message when provided', () => {
      render(<TodoInput onAdd={mockOnAdd} errorMessage="Custom error" />);

      expect(screen.getByTestId('todo-input-error')).toHaveTextContent('Custom error');
    });
  });

  describe('✅ Interactivity Testing - Clicks, inputs, state changes', () => {
    it('updates input value when typing', async () => {
      const user = userEvent.setup();
      render(<TodoInput onAdd={mockOnAdd} />);

      const input = screen.getByTestId('todo-input') as HTMLInputElement;
      await user.type(input, 'New todo');

      expect(input.value).toBe('New todo');
    });

    it('calls onAdd when form is submitted with valid input', async () => {
      const user = userEvent.setup();
      render(<TodoInput onAdd={mockOnAdd} />);

      const input = screen.getByTestId('todo-input');
      const button = screen.getByTestId('todo-add-button');

      await user.type(input, 'Test todo');
      await user.click(button);

      expect(mockOnAdd).toHaveBeenCalledTimes(1);
      expect(mockOnAdd).toHaveBeenCalledWith('Test todo');
    });

    it('clears input after submission', async () => {
      const user = userEvent.setup();
      render(<TodoInput onAdd={mockOnAdd} />);

      const input = screen.getByTestId('todo-input') as HTMLInputElement;
      const button = screen.getByTestId('todo-add-button');

      await user.type(input, 'Test todo');
      await user.click(button);

      expect(input.value).toBe('');
    });

  });

  describe('✅ Error Handling Testing - Fallback UI', () => {
    it('shows error when submitting empty input', async () => {
      const user = userEvent.setup();
      render(<TodoInput onAdd={mockOnAdd} />);

      const button = screen.getByTestId('todo-add-button');
      await user.click(button);

      expect(screen.getByTestId('todo-input-error')).toBeInTheDocument();
      expect(screen.getByText('Todo text cannot be empty')).toBeInTheDocument();
      expect(mockOnAdd).not.toHaveBeenCalled();
    });

    it('shows error when submitting whitespace-only input', async () => {
      const user = userEvent.setup();
      render(<TodoInput onAdd={mockOnAdd} />);

      const input = screen.getByTestId('todo-input');
      const button = screen.getByTestId('todo-add-button');

      await user.type(input, '   ');
      await user.click(button);

      expect(screen.getByTestId('todo-input-error')).toBeInTheDocument();
      expect(mockOnAdd).not.toHaveBeenCalled();
    });

    it('clears error when typing after error', async () => {
      const user = userEvent.setup();
      render(<TodoInput onAdd={mockOnAdd} />);

      const input = screen.getByTestId('todo-input');
      const button = screen.getByTestId('todo-add-button');

      await user.click(button);
      expect(screen.getByTestId('todo-input-error')).toBeInTheDocument();

      await user.type(input, 'Test');
      expect(screen.queryByTestId('todo-input-error')).not.toBeInTheDocument();
    });
  });

  describe('✅ Styling Testing - Correct classes', () => {
    it('applies error styling when error occurs', async () => {
      const user = userEvent.setup();
      render(<TodoInput onAdd={mockOnAdd} />);

      const input = screen.getByTestId('todo-input');
      const button = screen.getByTestId('todo-add-button');

      await user.click(button);

      expect(input).toHaveClass('border-red-500', 'focus:ring-red-500');
    });

    it('applies error styling when errorMessage prop is provided', () => {
      render(<TodoInput onAdd={mockOnAdd} errorMessage="Custom error" />);

      const input = screen.getByTestId('todo-input');
      expect(input).toHaveClass('border-red-500');
    });
  });

  describe('✅ Accessibility Testing - Roles, labels, ARIA', () => {
    it('has correct aria-label on input', () => {
      render(<TodoInput onAdd={mockOnAdd} />);

      const input = screen.getByTestId('todo-input');
      expect(input).toHaveAttribute('aria-label', 'New todo input');
    });

    it('has aria-invalid when error occurs', async () => {
      const user = userEvent.setup();
      render(<TodoInput onAdd={mockOnAdd} />);

      const input = screen.getByTestId('todo-input');
      const button = screen.getByTestId('todo-add-button');

      expect(input).toHaveAttribute('aria-invalid', 'false');

      await user.click(button);

      expect(input).toHaveAttribute('aria-invalid', 'true');
    });

    it('has aria-describedby pointing to error message', async () => {
      const user = userEvent.setup();
      render(<TodoInput onAdd={mockOnAdd} />);

      const input = screen.getByTestId('todo-input');
      const button = screen.getByTestId('todo-add-button');

      await user.click(button);

      expect(input).toHaveAttribute('aria-describedby', 'error-message');
    });

    it('has role="alert" and aria-live on error message', async () => {
      const user = userEvent.setup();
      render(<TodoInput onAdd={mockOnAdd} />);

      const button = screen.getByTestId('todo-add-button');
      await user.click(button);

      const errorMessage = screen.getByTestId('todo-input-error');
      expect(errorMessage).toHaveAttribute('role', 'alert');
      expect(errorMessage).toHaveAttribute('aria-live', 'assertive');
    });

    it('has correct aria-label on button', () => {
      render(<TodoInput onAdd={mockOnAdd} />);

      const button = screen.getByTestId('todo-add-button');
      expect(button).toHaveAttribute('aria-label', 'Add new todo');
    });
  });

  describe('✅ Data Testing - Pass via props', () => {
    it('calls onAdd with trimmed text', async () => {
      const user = userEvent.setup();
      render(<TodoInput onAdd={mockOnAdd} />);

      const input = screen.getByTestId('todo-input');
      const button = screen.getByTestId('todo-add-button');

      await user.type(input, '  Trimmed todo  ');
      await user.click(button);

      expect(mockOnAdd).toHaveBeenCalledWith('Trimmed todo');
    });
  });
});

