"use client";

import { AnimatePresence } from "framer-motion";
import { useFilteredTasks } from "@/lib/store";
import { TodoItem } from "./TodoItem";
import { EmptyState } from "./EmptyState";

export function TodoList() {
  const tasks = useFilteredTasks();

  if (tasks.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="flex flex-col gap-3">
      <AnimatePresence mode="popLayout">
        {tasks.map((task) => (
          <TodoItem key={task.id} task={task} />
        ))}
      </AnimatePresence>
    </div>
  );
}
