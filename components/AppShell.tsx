"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import BottomNav from "./BottomNav";

interface AppShellProps {
  children: ReactNode;
  hideNav?: boolean;
}

export default function AppShell({ children, hideNav = false }: AppShellProps) {
  return (
    <div className="mx-auto flex h-[100dvh] max-w-md flex-col overflow-hidden bg-white shadow-2xl dark:bg-neutral-950 sm:h-screen">
      <main
        className={cn(
          "flex-1 overflow-y-auto overflow-x-hidden pt-safe no-scrollbar",
          hideNav ? "pb-0" : "pb-20"
        )}
      >
        {children}
      </main>
      {!hideNav && <BottomNav />}
    </div>
  );
}
