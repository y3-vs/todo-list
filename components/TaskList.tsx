'use client';

import { Task } from '@/types';
import { TaskItem } from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  onDeleteTask: (id: string) => void;
  onToggleComplete: (id: string) => void;
}

/**
 * TaskList Component
 * Displays all tasks or empty state
 */
export function TaskList({ tasks, onDeleteTask, onToggleComplete }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="w-full max-w-2xl mx-auto text-center py-16 animate-fade-in">
        <div className="text-6xl mb-6 animate-bounce">📝</div>
        <h3 className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-3">
          No tasks yet
        </h3>
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          Add a task above to get started!
        </p>
        <div className="mt-6 text-4xl animate-pulse">✨</div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto space-y-3 animate-fade-in">
      {tasks.map((task, index) => (
        <div
          key={task.id}
          className="animate-fade-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <TaskItem
            task={task}
            onDelete={onDeleteTask}
            onToggleComplete={onToggleComplete}
          />
        </div>
      ))}
    </div>
  );
}

// Add custom animations
const styles = `
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .animate-fade-in {
    animation: fadeIn 0.5s ease-out forwards;
  }
`;

// Inject styles (this is a simple approach for component-level styles)
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = styles;
  document.head.appendChild(styleSheet);
}
