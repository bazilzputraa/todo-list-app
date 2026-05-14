"use client";

import { motion } from "framer-motion";
import type { Filter } from "@/lib/store";
import { useTodoStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const filters: { label: string; value: Filter }[] = [
  { label: "All", value: "all" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" },
];

export function TodoFilter() {
  const filter = useTodoStore((s) => s.filter);
  const setFilter = useTodoStore((s) => s.setFilter);

  return (
    <div className="flex gap-2">
      {filters.map((f) => (
        <motion.button
          key={f.value}
          onClick={() => setFilter(f.value)}
          whileTap={{ scale: 0.9 }}
          className={cn(
            "px-5 py-2 text-sm font-extrabold uppercase tracking-wide",
            "border-[3px] border-black",
            "transition-all duration-100",
            filter === f.value
              ? "bg-brutal-purple text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              : "bg-white text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
            "active:shadow-none active:translate-x-[3px] active:translate-y-[3px]",
          )}
        >
          {f.label}
        </motion.button>
      ))}
    </div>
  );
}
