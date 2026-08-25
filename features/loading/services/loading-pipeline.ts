import { LoadingTask, LoadingStage } from '../types';

/**
 * Extensible Pipeline Service
 * Orchestrates tasks in order.
 */
class LoadingPipelineService {
  private tasks: LoadingTask[] = [];
  private stages: LoadingStage[] = [
    { id: 'app_init', name: 'Application Initialization', weight: 0.1, order: 1 },
    { id: 'theme_init', name: 'Theme Initialization', weight: 0.1, order: 2 },
    { id: 'provider_init', name: 'Provider Initialization', weight: 0.2, order: 3 },
    { id: 'audio_prep', name: 'Audio Preparation', weight: 0.2, order: 4 },
    { id: 'asset_prep', name: 'Asset Preparation', weight: 0.4, order: 5 },
  ];

  public registerTask(task: LoadingTask) {
    this.tasks.push(task);
  }

  public removeTask(id: string) {
    this.tasks = this.tasks.filter((t) => t.id !== id);
  }

  public getTasks() {
    return this.tasks;
  }

  public async run(onProgress: (progress: number) => void) {
    // Sort tasks by stage order
    const sortedTasks = [...this.tasks].sort((a, b) => {
      const stageA = this.stages.find(s => s.id === a.stageId)?.order || 99;
      const stageB = this.stages.find(s => s.id === b.stageId)?.order || 99;
      return stageA - stageB;
    });

    let completed = 0;

    for (const task of sortedTasks) {
      task.status = 'running';
      try {
        await task.action();
        task.status = 'completed';
      } catch (error) {
        task.status = 'failed';
        task.error = error instanceof Error ? error : new Error(String(error));
        console.error(`Task ${task.name} failed:`, error);
      }
      completed++;
      onProgress(Math.round((completed / sortedTasks.length) * 100));
    }
  }

  public cancel() {
    this.tasks = [];
  }
}

export const loadingPipeline = new LoadingPipelineService();
