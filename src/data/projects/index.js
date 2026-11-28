import gameProjects from './gameProjects.json';
import webProjects from './webProjects.json';
import systemsProjects from './systemsProjects.json';
import softwareProjects from './softwareProjects.json';
import dataProjects from './dataProjects.json';

export const PROJECT_CATEGORIES = [
  { key: 'Game', label: 'Game', items: gameProjects },
  { key: 'Fullstack', label: 'Fullstack', items: webProjects },
  { key: 'Systems', label: 'Systems', items: systemsProjects },
  { key: 'Software', label: 'Software', items: softwareProjects },
  { key: 'Data', label: 'Data', items: dataProjects },
];

export const PROJECTS_BY_CATEGORY = Object.fromEntries(
  PROJECT_CATEGORIES.map((category) => [category.key, category.items])
);

export function getTotalProjectCount() {
  return PROJECT_CATEGORIES.reduce((sum, category) => sum + category.items.length, 0);
}

export function findProject(categoryKey, projectId) {
  const list = PROJECTS_BY_CATEGORY[categoryKey] || [];
  const exact = list.find((project) => project.id === projectId);
  if (exact) return exact;

  // Fallback across all categories in case a category key was renamed
  for (const category of PROJECT_CATEGORIES) {
    const match = category.items.find((project) => project.id === projectId);
    if (match) return match;
  }
  return null;
}

export function findProjectWithCategory(categoryKey, projectId) {
  const list = PROJECTS_BY_CATEGORY[categoryKey] || [];
  const exact = list.find((project) => project.id === projectId);
  if (exact) return { category: categoryKey, project: exact };

  for (const category of PROJECT_CATEGORIES) {
    const match = category.items.find((project) => project.id === projectId);
    if (match) return { category: category.key, project: match };
  }
  return null;
}
