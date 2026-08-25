import { LoadingTask } from '../types';

/**
 * Calculates total progress based on task weights and statuses.
 * @param tasks List of loading tasks
 * @returns Number between 0 and 100
 */
export function calculateProgress(tasks: LoadingTask[]): number {
  if (!tasks || tasks.length === 0) return 0;

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  
  // Basic calculation: purely based on completed tasks
  // For a more advanced pipeline, we'd use weights from stages
  return Math.min(Math.round((completedTasks / totalTasks) * 100), 100);
}
