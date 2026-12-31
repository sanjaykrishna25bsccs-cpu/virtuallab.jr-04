import { storageService } from './storageService.js';

export const progressService = {
  async getSummary(totalExperiments) {
    try {
      const records = await storageService.getAllProgress();
      const completed = records.filter((item) => item.completed).length;
      const inProgress = records.filter((item) => !item.completed && item.started).length;
      return {
        completed,
        inProgress,
        total: totalExperiments,
        records
      };
    } catch {
      return {
        completed: 0,
        inProgress: 0,
        total: totalExperiments,
        records: []
      };
    }
  },

  async markStarted(experimentId) {
    const existing = (await storageService.getProgress(experimentId)) || {};
    return storageService.saveProgress({
      ...existing,
      experimentId,
      started: true,
      completed: Boolean(existing.completed),
      updatedAt: new Date().toISOString()
    });
  },

  async markCompleted(experimentId) {
    return storageService.saveProgress({
      experimentId,
      started: true,
      completed: true,
      updatedAt: new Date().toISOString()
    });
  }
};
