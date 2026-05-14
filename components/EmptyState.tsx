"use client";

import { ListTodo } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        "flex flex-col items-center justify-center gap-4 py-16",
        "border-[3px] border-black bg-white text-black",
        "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
      )}
    >
      <div className="flex items-center gap-2">
        <ListTodo className="size-10 text-brutal-yellow" />
        <span className="text-5xl font-black text-brutal-yellow">!</span>
      </div>
      <p className="text-xl font-extrabold uppercase tracking-wide">
        No tasks yet
      </p>
      <p className="max-w-xs text-center text-sm font-medium text-zinc-500">
        Add your first task above and get things done!
      </p>
    </motion.div>
  );
}
