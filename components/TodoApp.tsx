"use client";

import { Toaster } from "sonner";
import { ThemeToggle } from "./ThemeToggle";
import { TodoInput } from "./TodoInput";
import { TodoFilter } from "./TodoFilter";
import { TodoStats } from "./TodoStats";
import { TodoList } from "./TodoList";
import { cn } from "@/lib/utils";

export function TodoApp() {
  return (
    <>
      <div className="min-h-screen bg-cream p-4 dark:bg-[#1a1a1a] transition-colors duration-200">
        <div className="mx-auto flex max-w-2xl flex-col gap-6 py-8 sm:py-16">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1
                className={cn(
                  "text-3xl font-black uppercase tracking-tight sm:text-4xl",
                  "text-black dark:text-white",
                )}
              >
                Todo List
              </h1>
              <p className="mt-1 text-sm font-bold text-zinc-500 dark:text-zinc-400">
                Stay organized, get things done
              </p>
            </div>
            <ThemeToggle />
          </div>

          {/* Add Task */}
          <TodoInput />

          {/* Stats */}
          <TodoStats />

          {/* Filter */}
          <TodoFilter />

          {/* Task List */}
          <TodoList />
        </div>
      </div>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            border: "3px solid black",
            boxShadow: "5px 5px 0px 0px rgba(0,0,0,1)",
            borderRadius: "4px",
            fontWeight: 600,
            background: "#f5f0e8",
            color: "black",
            padding: "12px 16px",
          },
        }}
      />
    </>
  );
}
