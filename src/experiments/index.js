import { experiments } from './registry.js';

export { experiments };

export function getExperimentById(id) {
  return experiments.find((exp) => exp.id === id) || null;
}

export function getCategories() {
  return [...new Set(experiments.map((exp) => exp.category))];
}

export function getExperimentsByCategory(category) {
  if (!category || category === 'All') return experiments;
  return experiments.filter((exp) => exp.category === category);
}
