"use client";

import { Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();

  if (!mounted) {
    return <div className="size-11" />;
  }

  return (
    <motion.button
      onClick={toggleTheme}
      whileTap={{ scale: 0.9 }}
      className={cn(
        "flex size-11 items-center justify-center",
        "border-[3px] border-black bg-white text-black",
        "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
        "hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
        "active:shadow-none active:translate-x-[3px] active:translate-y-[3px]",
        "transition-all duration-100",
      )}
      aria-label="Toggle theme"
    >
      {theme === "light" ? (
        <Moon className="size-5" />
      ) : (
        <Sun className="size-5" />
      )}
    </motion.button>
  );
}
