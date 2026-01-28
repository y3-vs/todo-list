'use client';

import { useState } from 'react';
import { Task } from '@/types';

interface TaskFormProps {
  onAddTask: (task: Task) => void;
}

/**
 * TaskForm Component
 * Handles user input for adding new tasks
 * Features:
 * - Text input for task description
 * - Enter key support for submission
 * - Input validation (non-empty, max length)
 * - Success feedback
 */
export function TaskForm({ onAddTask }: TaskFormProps) {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const MAX_LENGTH = 100;

  const validateInput = (value: string): boolean => {
    if (value.trim().length === 0) {
      setError('Task description cannot be empty');
      return false;
    }
    if (value.length > MAX_LENGTH) {
      setError(`Task description must be ${MAX_LENGTH} characters or less`);
      return false;
    }
    return true;
  };

  const handleSubmit = () => {
    setError('');
    setSuccess(false);

    if (!validateInput(input)) {
      return;
    }

    // Create new task with unique ID and current timestamp
    const newTask: Task = {
      id: `task-${Date.now()}`,
      description: input.trim(),
      completed: false,
      createdAt: Date.now(),
    };

    onAddTask(newTask);

    // Clear input and show success feedback
    setInput('');
    setSuccess(true);

    // Clear success message after 2 seconds
    setTimeout(() => setSuccess(false), 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInput(value);
    setError('');

    // Show character count warning
    if (value.length > MAX_LENGTH - 10) {
      setError(`${MAX_LENGTH - value.length} characters remaining`);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-3">
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Add a new task..."
          maxLength={MAX_LENGTH}
          className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 focus:outline-none focus:border-purple-500 dark:focus:border-purple-400 focus:ring-2 focus:ring-purple-500/20 dark:focus:ring-purple-400/20 bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 transition-all duration-200 hover:border-gray-300 dark:hover:border-gray-600"
          aria-label="Task description"
        />
        <button
          onClick={handleSubmit}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:shadow-lg active:scale-95 transition-all transform disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label="Add task button"
        >
          Add
        </button>
      </div>

      {/* Error Message */}
      {error && !error.includes('remaining') && (
        <div className="text-red-500 text-sm font-medium">⚠️ {error}</div>
      )}

      {/* Character Count */}
      {error && error.includes('remaining') && (
        <div className="text-amber-600 dark:text-amber-400 text-sm font-medium">
          ℹ️ {error}
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="text-green-600 dark:text-green-400 text-sm font-medium animate-pulse">
          ✅ Task added successfully!
        </div>
      )}
    </div>
  );
}
