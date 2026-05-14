"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, DollarSign, Users, ShoppingBag, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Capital", href: "/capital", icon: DollarSign },
  { name: "Hire", href: "/hire", icon: Users },
  { name: "Market", href: "/marketplace", icon: ShoppingBag },
  { name: "Resources", href: "/resources", icon: BookOpen },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 pb-safe shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)]">
      <div className="mx-auto max-w-md w-full h-16 flex items-center justify-around px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-xl transition-all active:scale-95 duration-200",
                isActive
                  ? "text-blue-600 dark:text-blue-400"
                  : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100"
              )}
            >
              <Icon
                className={cn(isActive && "fill-current/20")}
                size={20}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className="text-[10px] font-semibold">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
