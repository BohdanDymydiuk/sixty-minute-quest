// Main Task interface used throughout the app
// Represents a single task with all required properties
// Used for rendering, state management, and CRUD operations
export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  completed: boolean;
  dueDate: string; // ISO string
}

// Priority levels for tasks (used for color coding and sorting)
export type Priority = "high" | "medium" | "low";

// Data used for creating/editing a task (form)
// Used in TaskForm and for add/edit logic
export type TaskFormData = {
  title: string;
  description?: string;
  priority: Priority;
  dueDate: string;
};
