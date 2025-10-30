'use client';

import React, { useState, FormEvent } from 'react';

interface TodoInputProps {
  onAdd: (text: string) => void;
  placeholder?: string;
  errorMessage?: string;
}

/**
 * TodoInput Component
 * 
 * Demonstrates:
 * - Props testing (required: onAdd; optional: placeholder, errorMessage)
 * - Interactivity testing (inputs, state changes, form submission)
 * - Error handling testing (fallback UI, error display)
 * - Styling testing (error states)
 */
export const TodoInput: React.FC<TodoInputProps> = ({ 
  onAdd, 
  placeholder = 'Add a new todo...',
  errorMessage 
}) => {
  const [input, setInput] = useState('');
  const [hasError, setHasError] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!input.trim()) {
      setHasError(true);
      return;
    }

    onAdd(input.trim());
    setInput('');
    setHasError(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    if (hasError) {
      setHasError(false);
    }
  };

  return (
    <form 
      data-testid="todo-input-form"
      onSubmit={handleSubmit}
      className="space-y-2"
    >
      <div className="flex gap-2">
        <input
          data-testid="todo-input"
          type="text"
          value={input}
          onChange={handleChange}
          placeholder={placeholder}
          aria-label="New todo input"
          aria-invalid={hasError}
          aria-describedby={hasError || errorMessage ? 'error-message' : undefined}
          className={`flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            hasError || errorMessage 
              ? 'border-red-500 focus:ring-red-500' 
              : 'border-gray-400'
          }`}
        />
        <button
          data-testid="todo-add-button"
          type="submit"
          aria-label="Add new todo"
      className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          Add
        </button>
      </div>
      {(hasError || errorMessage) && (
        <div 
          id="error-message"
          data-testid="todo-input-error"
          className="text-red-500 text-sm"
          role="alert"
          aria-live="assertive"
        >
          {errorMessage || 'Todo text cannot be empty'}
        </div>
      )}
    </form>
  );
};

