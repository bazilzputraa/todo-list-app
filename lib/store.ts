import { create } from "zustand";
import { persist } from "zustand/middleware";
import { generateId } from "./utils";

export interface Task {
  id: string;
  text: string;
  completed: boolean;
  createdAt: number;
}

export type Filter = "all" | "active" | "completed";

interface TodoStore {
  tasks: Task[];
  filter: Filter;
  addTask: (text: string) => void;
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  clearCompleted: () => void;
  setFilter: (filter: Filter) => void;
}

export const useTodoStore = create<TodoStore>()(
  persist(
    (set) => ({
      tasks: [],
      filter: "all",
      addTask: (text) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              id: generateId(),
              text,
              completed: false,
              createdAt: Date.now(),
            },
          ],
        })),
      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),
      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, completed: !task.completed } : task,
          ),
        })),
      clearCompleted: () =>
        set((state) => ({
          tasks: state.tasks.filter((task) => !task.completed),
        })),
      setFilter: (filter) => set({ filter }),
    }),
    { name: "todo-storage" },
  ),
);

export const useFilteredTasks = () => {
  const tasks = useTodoStore((s) => s.tasks);
  const filter = useTodoStore((s) => s.filter);
  if (filter === "active") return tasks.filter((t) => !t.completed);
  if (filter === "completed") return tasks.filter((t) => t.completed);
  return tasks;
};
