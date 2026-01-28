'use client';

import { useEffect, useState } from 'react';
import { Task, FilterType } from '@/types';
import { TaskForm } from '@/components/TaskForm';
import { TaskList } from '@/components/TaskList';
import { FilterButtons } from '@/components/FilterButtons';
import { StorageTest } from '@/components/StorageTest';
import { useLocalStorage, StorageError } from '@/hooks/useLocalStorage';

export default function Home() {
  const [tasks, setTasks, isLoaded, storageError] = useLocalStorage<Task[]>('tasks', []);
  const [currentFilter, setCurrentFilter] = useState<FilterType>('all');

  const handleAddTask = (task: Task) => {
    setTasks([...tasks, task]);
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleToggleComplete = (id: string) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Filter tasks based on current filter
  const filteredTasks = tasks.filter(task => {
    switch (currentFilter) {
      case 'active':
        return !task.completed;
      case 'completed':
        return task.completed;
      default:
        return true;
    }
  });

  // Calculate task counts for filter buttons
  const taskCounts = {
    all: tasks.length,
    active: tasks.filter(task => !task.completed).length,
    completed: tasks.filter(task => task.completed).length,
  };

  const handleFilterChange = (filter: FilterType) => {
    setCurrentFilter(filter);
  };

  const handleClearAllTasks = () => {
    if (window.confirm('Are you sure you want to delete all tasks? This action cannot be undone.')) {
      setTasks([]);
    }
  };

  // Get user-friendly error message
  const getErrorMessage = (error: StorageError): { title: string; message: string; emoji: string } => {
    switch (error) {
      case 'unavailable':
        return {
          title: 'Storage Unavailable',
          message: 'Your browser doesn\'t support local storage. Your tasks won\'t be saved.',
          emoji: '🚫'
        };
      case 'quota_exceeded':
        return {
          title: 'Storage Full',
          message: 'You\'ve reached the storage limit. Try deleting some tasks or clearing browser data.',
          emoji: '💾'
        };
      case 'invalid_data':
        return {
          title: 'Data Error',
          message: 'Your saved tasks appear to be corrupted. Starting with a fresh list.',
          emoji: '⚠️'
        };
      case 'write_failed':
        return {
          title: 'Save Failed',
          message: 'Unable to save your tasks. Changes may not persist.',
          emoji: '❌'
        };
      case 'read_failed':
        return {
          title: 'Load Failed',
          message: 'Unable to load your saved tasks. Starting with a fresh list.',
          emoji: '📂'
        };
      default:
        return {
          title: 'Storage Error',
          message: 'An unknown storage error occurred.',
          emoji: '🤔'
        };
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-bounce">⏳</div>
          <p className="text-gray-600 dark:text-gray-400">Loading tasks...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 w-full backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-gray-200 dark:border-gray-700 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            ✓ TaskManager
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              {tasks.length} task{tasks.length !== 1 ? 's' : ''}
            </div>
            {tasks.length > 0 && (
              <button
                onClick={handleClearAllTasks}
                className="px-3 py-1 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md transition-colors"
                title="Clear all tasks"
                aria-label="Clear all tasks"
              >
                🗑️ Clear All
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Error Banner */}
      {storageError && (
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 border-b border-amber-200 dark:border-amber-800 animate-fade-in">
          <div className="max-w-6xl mx-auto px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl animate-bounce">{getErrorMessage(storageError).emoji}</span>
              <div className="flex-1">
                <h3 className="font-semibold text-amber-800 dark:text-amber-200">
                  {getErrorMessage(storageError).title}
                </h3>
                <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                  {getErrorMessage(storageError).message}
                </p>
              </div>
              <button
                onClick={() => window.location.reload()}
                className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white text-sm rounded-md transition-colors font-medium"
              >
                Retry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 relative overflow-hidden min-h-screen flex items-center">
        <div className="max-w-4xl mx-auto w-full">
          <div className="text-center space-y-6 mb-10">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-gray-900 dark:text-white animate-fade-in">
              Organize Your Tasks
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto animate-fade-in animation-delay-200">
              A simple and efficient way to manage your daily tasks with persistent local storage.
            </p>
          </div>

          {/* Task Manager */}
          <div className="space-y-6 animate-fade-in animation-delay-400">
            {/* Task Form */}
            <TaskForm onAddTask={handleAddTask} />

            {/* Filter Buttons */}
            <FilterButtons
              currentFilter={currentFilter}
              onFilterChange={handleFilterChange}
              taskCounts={taskCounts}
            />

            {/* Task List */}
            <TaskList tasks={filteredTasks} onDeleteTask={handleDeleteTask} onToggleComplete={handleToggleComplete} />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 dark:bg-black text-gray-300 py-12 px-6 mt-20">
        <div className="max-w-6xl mx-auto text-center">
          <p className="mb-4">© 2026 TaskManager. Built with Next.js & TypeScript.</p>
          <div className="flex justify-center gap-6">
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
            <a href="#" className="hover:text-white transition-colors">Docs</a>
            <a href="#" className="hover:text-white transition-colors">Support</a>
          </div>
        </div>
      </footer>

      {/* Storage Test Component (Development Only) */}
      <StorageTest />

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }
      `}</style>
    </div>
  );
}


