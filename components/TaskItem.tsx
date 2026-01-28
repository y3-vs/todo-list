'use client';

import { Task } from '@/types';
import { useState } from 'react';

interface TaskItemProps {
  task: Task;
  onDelete: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

/**
 * TaskItem Component
 * Displays a single task with delete button and completion toggle
 * Features:
 * - Checkbox to mark task as complete/incomplete
 * - Visual styling for completed tasks (strikethrough)
 * - Delete button with confirmation
 * - Success feedback on deletion
 * - Bidirectional completion toggle
 * - Hover effects
 */
export function TaskItem({ task, onDelete, onToggleComplete }: TaskItemProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteClick = () => {
    setShowConfirm(true);
  };

  const handleConfirmDelete = () => {
    setIsDeleting(true);
    // Simulate delete animation
    setTimeout(() => {
      onDelete(task.id);
    }, 200);
  };

  const handleCancel = () => {
    setShowConfirm(false);
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onToggleComplete(task.id);
  };

  return (
    <div
      className={`flex items-center gap-3 p-4 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md hover:border-purple-200 dark:hover:border-purple-700 transition-all duration-200 ${
        isDeleting ? 'opacity-50 scale-95' : 'hover:scale-[1.02]'
      }`}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={handleCheckboxChange}
        className="w-5 h-5 rounded cursor-pointer flex-shrink-0 accent-purple-600 dark:accent-purple-400 hover:scale-110 focus:ring-2 focus:ring-purple-500/50 dark:focus:ring-purple-400/50 transition-all duration-200"
        aria-label={`Mark "${task.description}" ${task.completed ? 'incomplete' : 'complete'}`}
      />
      <span
        className={`flex-1 text-gray-900 dark:text-white break-words transition-all duration-200 ${
          task.completed
            ? 'line-through text-gray-400 dark:text-gray-500'
            : ''
        }`}
      >
        {task.description}
      </span>

      {/* Delete Button */}
      {!showConfirm ? (
        <button
          onClick={handleDeleteClick}
          className="px-3 py-1 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors flex-shrink-0"
          title="Delete task"
          aria-label={`Delete task: ${task.description}`}
        >
          🗑️
        </button>
      ) : (
        /* Confirmation Buttons */
        <div className="flex gap-2 flex-shrink-0">
          <button
            onClick={handleConfirmDelete}
            className="px-2 py-1 text-xs bg-red-600 text-white rounded hover:bg-red-700 transition-colors font-semibold"
            title="Confirm delete"
            aria-label="Confirm delete"
          >
            Yes
          </button>
          <button
            onClick={handleCancel}
            className="px-2 py-1 text-xs bg-gray-300 dark:bg-gray-600 text-gray-900 dark:text-white rounded hover:bg-gray-400 dark:hover:bg-gray-700 transition-colors font-semibold"
            title="Cancel delete"
            aria-label="Cancel delete"
          >
            No
          </button>
        </div>
      )}
    </div>
  );
}
