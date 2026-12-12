import { isValidDateString } from './date.js';

const STORAGE_KEY = 'capyday_tasks_v1';

export function generateTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function isValidTask(item) {
  return (
    item !== null &&
    typeof item === 'object' &&
    typeof item.id === 'string' &&
    item.id.length > 0 &&
    typeof item.name === 'string' &&
    item.name.trim().length > 0 &&
    isValidDateString(item.date) &&
    typeof item.completed === 'boolean'
  );
}

/**
 * Safely reads tasks from localStorage, ignoring invalid or corrupt records.
 */
export function loadTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidTask).map((task) => ({
      id: task.id,
      name: task.name.trim(),
      date: task.date,
      completed: task.completed,
    }));
  } catch {
    return [];
  }
}

/**
 * Immediately persists all tasks to localStorage.
 */
export function saveTasks(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota or private browsing write failures cleanly.
  }
}
