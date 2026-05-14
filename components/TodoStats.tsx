"use client";

import { useTodoStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function TodoStats() {
  const tasks = useTodoStore((s) => s.tasks);
  const activeCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;

  if (tasks.length === 0) return null;

  return (
    <div
      className={cn(
        "flex items-center justify-between px-4 py-3",
        "border-[3px] border-black bg-white text-black",
        "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
      )}
    >
      <span className="text-sm font-bold">
        <span className="text-brutal-purple">{activeCount}</span>{" "}
        {activeCount === 1 ? "task" : "tasks"} left
      </span>
      <span className="text-sm font-bold text-zinc-500">
        {completedCount} completed
      </span>
    </div>
  );
}
