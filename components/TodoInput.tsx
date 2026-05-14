"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useTodoStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function TodoInput() {
  const [text, setText] = useState("");
  const addTask = useTodoStore((s) => s.addTask);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    addTask(trimmed);
    toast.success("Task added", {
      style: {
        border: "3px solid black",
        boxShadow: "5px 5px 0px 0px rgba(0,0,0,1)",
        borderRadius: "4px",
        fontWeight: 600,
        background: "#f5f0e8",
        color: "black",
      },
    });
    setText("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
        className={cn(
          "flex-1 px-4 py-3 text-base font-medium",
          "border-[3px] border-black bg-white text-black",
          "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
          "placeholder:text-zinc-400",
          "focus:outline-none focus:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
          "transition-all duration-100",
        )}
      />
      <motion.button
        type="submit"
        whileTap={{ scale: 0.9 }}
        className={cn(
          "flex items-center gap-2 px-6 py-3 text-base font-extrabold uppercase",
          "border-[3px] border-black bg-brutal-yellow text-black",
          "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
          "hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
          "active:shadow-none active:translate-x-[3px] active:translate-y-[3px]",
          "transition-all duration-100",
        )}
      >
        <Plus className="size-5" />
        Add
      </motion.button>
    </form>
  );
}
