'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Todo } from '@/types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, newText: string) => void;
  testId?: string;
}

/**
 * TodoItem Component
 * 
 * Demonstrates:
 * - Props testing (required: todo, onToggle, onDelete, onEdit; optional: testId)
 * - Interactivity testing (clicks, inputs, state changes)
 * - Styling testing (conditional classes)
 * - Accessibility testing (roles, labels, ARIA)
 * - Error handling (validation, cancel)
 */
export const TodoItem: React.FC<TodoItemProps> = ({ 
  todo, 
  onToggle, 
  onDelete,
  onEdit,
  testId = `todo-item-${todo.id}`
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [isCancelling, setIsCancelling] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  useEffect(() => {
    setEditText(todo.text);
  }, [todo.text]);

  const handleToggle = () => {
    onToggle(todo.id);
  };

  const handleDelete = () => {
    onDelete(todo.id);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    if (isCancelling) return;
    const trimmedText = editText.trim();
    if (trimmedText && trimmedText !== todo.text) {
      onEdit(todo.id, trimmedText);
    }
    setIsEditing(false);
    setIsCancelling(false);
  };

  const handleCancel = () => {
    setIsCancelling(true);
    setEditText(todo.text);
    setIsEditing(false);
    // Reset cancelling flag after a brief delay to allow blur to check it
    setTimeout(() => setIsCancelling(false), 0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div 
      data-testid={testId}
      className={`flex items-center gap-3 p-3 border rounded-lg transition-colors ${
        todo.completed 
          ? 'bg-gray-100 border-gray-300' 
          : 'bg-white border-gray-400 hover:border-blue-500'
      }`}
    >
      <input
        type="checkbox"
        data-testid={`${testId}-checkbox`}
        checked={todo.completed}
        onChange={handleToggle}
        aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
        className="w-5 h-5 cursor-pointer"
      />
      {isEditing ? (
        <div className="flex-1 flex gap-2">
          <input
            ref={inputRef}
            type="text"
            data-testid={`${testId}-edit-input`}
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            aria-label={`Edit todo "${todo.text}"`}
            className="flex-1 px-2 py-1 border border-blue-500 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            data-testid={`${testId}-save`}
            onClick={handleSave}
            aria-label={`Save changes to "${todo.text}"`}
            className="px-3 py-1 text-sm bg-green-500 text-white rounded hover:bg-green-600 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            Save
          </button>
          <button
            data-testid={`${testId}-cancel`}
            onClick={handleCancel}
            aria-label={`Cancel editing "${todo.text}"`}
            className="px-3 py-1 text-sm bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Cancel
          </button>
        </div>
      ) : (
        <>
          <span 
            data-testid={`${testId}-text`}
            className={`flex-1 ${todo.completed ? 'line-through text-gray-500' : 'text-gray-900'}`}
            role="status"
            aria-label={`Todo: ${todo.text}. Status: ${todo.completed ? 'completed' : 'active'}`}
          >
            {todo.text}
          </span>
          <button
            data-testid={`${testId}-edit`}
            onClick={handleEdit}
            aria-label={`Edit "${todo.text}"`}
            className="px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Edit
          </button>
          <button
            data-testid={`${testId}-delete`}
            onClick={handleDelete}
            aria-label={`Delete "${todo.text}"`}
            className="px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600 transition-colors focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Delete
          </button>
        </>
      )}
    </div>
  );
};

