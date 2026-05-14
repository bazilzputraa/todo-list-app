"use client";

import { Trash2, CheckCircle2, Circle } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import type { Task } from "@/lib/store";
import { useTodoStore } from "@/lib/store";
import { cn } from "@/lib/utils";

interface TodoItemProps {
  task: Task;
}

export function TodoItem({ task }: TodoItemProps) {
  const toggleTask = useTodoStore((s) => s.toggleTask);
  const deleteTask = useTodoStore((s) => s.deleteTask);

  const handleDelete = () => {
    deleteTask(task.id);
    toast.error("Task deleted", {
      style: {
        border: "3px solid black",
        boxShadow: "5px 5px 0px 0px rgba(0,0,0,1)",
        borderRadius: "4px",
        fontWeight: 600,
        background: "#f5f0e8",
        color: "black",
      },
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 60, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -60, scale: 0.95, height: 0, marginBottom: 0 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className={cn(
        "flex items-center gap-3 p-4",
        "border-[3px] border-black bg-white text-black",
        "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
      )}
    >
      <motion.button
        whileTap={{ scale: 0.8 }}
        onClick={() => toggleTask(task.id)}
        className="shrink-0"
        aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
      >
        {task.completed ? (
          <CheckCircle2 className="size-6 text-neon" />
        ) : (
          <Circle className="size-6 text-zinc-300" />
        )}
      </motion.button>

      <span
        className={cn(
          "flex-1 text-base font-bold",
          task.completed && "text-zinc-400 line-through",
        )}
      >
        {task.text}
      </span>

      <motion.button
        whileTap={{ scale: 0.8 }}
        onClick={handleDelete}
        className={cn(
          "flex size-9 items-center justify-center",
          "border-[3px] border-black bg-hot-pink text-white",
          "shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]",
          "active:shadow-none active:translate-x-[2px] active:translate-y-[2px]",
          "transition-all duration-75",
        )}
        aria-label="Delete task"
      >
        <Trash2 className="size-4" />
      </motion.button>
    </motion.div>
  );
}
