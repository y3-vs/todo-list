/**
 * Task interface representing a single task
 */
export interface Task {
  id: string;
  description: string;
  completed: boolean;
  createdAt: number;
}

/**
 * Filter type for tasks
 */
export type FilterType = 'all' | 'active' | 'completed';
