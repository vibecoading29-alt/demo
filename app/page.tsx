"use client";

import { motion } from "framer-motion";
import { User, Bell, ChevronDown, TrendingUp, MapPin, Star, Building2, ArrowRight } from "lucide-react";
import Link from "next/link";
import AppShell from "@/components/AppShell";

export default function Home() {
  return (
    <AppShell>
      <motion.div
        initial={{ opacity: 0, y: 8, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.25,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {/* Top Header */}
        <div className="flex items-center gap-2 pb-2.5 pt-4 px-4 sticky top-0 bg-neutral-100/90 dark:bg-black/90 backdrop-blur-md z-40 w-full border-b border-neutral-200 dark:border-neutral-800">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-200/50 text-neutral-700 dark:bg-neutral-800/80 dark:text-neutral-300">
            <User className="h-4 w-4" />
          </div>
          <h1 className="text-lg font-bold tracking-tight flex items-center gap-1">
            Alex Johnson <ChevronDown className="w-4 h-4 text-neutral-400" />
          </h1>
          <div className="ml-auto relative rounded-full bg-neutral-200/50 p-1.5 dark:bg-neutral-800/80">
            <Bell className="h-4 w-4" />
            <span className="absolute right-0.5 top-0.5 flex h-2 w-2 rounded-full border-2 border-neutral-100 bg-red-500 dark:border-black" />
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-6">
          {/* Welcome Section */}
          <div className="space-y-2">
            <h2 className="text-[32px] font-bold leading-[1.1] tracking-tight">
              Welcome back 👋
            </h2>
            <p className="text-[16px] leading-relaxed text-neutral-500 dark:text-neutral-400">
              Your startup infrastructure dashboard
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300">
                  <TrendingUp className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">24</p>
                  <p className="text-xs text-neutral-500">Connections</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">8</p>
                  <p className="text-xs text-neutral-500">Applications</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Investors */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold tracking-tight">Recommended Investors</h3>
              <Link href="/capital" className="text-sm font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-3">
              {[
                {
                  name: "Sequoia Capital",
                  type: "Venture Capital",
                  stage: "Series A-C",
                  location: "San Francisco, CA",
                  match: 92,
                },
                {
                  name: "Y Combinator",
                  type: "Accelerator",
                  stage: "Pre-seed, Seed",
                  location: "Mountain View, CA",
                  match: 88,
                },
              ].map((investor, idx) => (
                <Link
                  key={idx}
                  href={`/capital/investor/${idx}`}
                  className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm transition-transform active:scale-[0.98] dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600 text-lg font-bold dark:bg-blue-900/40 dark:text-blue-300">
                    {investor.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="font-semibold text-sm">{investor.name}</h4>
                      <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-300">
                        {investor.match}% Match
                      </span>
                    </div>
                    <p className="text-xs text-neutral-500 mb-1">
                      {investor.type} • {investor.stage}
                    </p>
                    <div className="flex items-center gap-1 text-[11px] text-neutral-400">
                      <MapPin className="w-3 h-3" />
                      {investor.location}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Top Mentors */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold tracking-tight">Top Mentors</h3>
              <Link href="/hire" className="text-sm font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-3">
              {[
                {
                  name: "Sarah Chen",
                  role: "Ex-Google PM",
                  expertise: "Product Strategy",
                  rating: 4.9,
                  sessions: 127,
                },
                {
                  name: "Michael Rodriguez",
                  role: "Serial Entrepreneur",
                  expertise: "Fundraising",
                  rating: 4.8,
                  sessions: 94,
                },
              ].map((mentor, idx) => (
                <Link
                  key={idx}
                  href={`/hire/mentor/${idx}`}
                  className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm transition-transform active:scale-[0.98] dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-violet-100 text-violet-600 text-xs font-bold dark:bg-violet-900/40 dark:text-violet-300">
                    {mentor.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm">{mentor.name}</h4>
                    <p className="text-xs text-neutral-500 mb-1">{mentor.role}</p>
                    <div className="flex items-center gap-3 text-[11px]">
                      <span className="rounded-full bg-blue-50 px-2 py-0.5 font-semibold text-blue-600 dark:bg-blue-900/30 dark:text-blue-300">
                        {mentor.expertise}
                      </span>
                      <span className="flex items-center gap-1 text-neutral-400">
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                        {mentor.rating} ({mentor.sessions})
                      </span>
                    </div>
                  </div>
                  <button className="flex h-[52px] w-20 items-center justify-center rounded-xl bg-blue-600 text-xs font-semibold text-white shadow-sm transition-transform active:scale-95">
                    Book
                  </button>
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold tracking-tight">Quick Actions</h3>
            <div className="grid grid-cols-4 gap-3">
              {[
                { name: "Grants", icon: "💰", href: "/capital/grants" },
                { name: "Co-founder", icon: "👥", href: "/hire/cofounder" },
                { name: "Tools", icon: "🛠️", href: "/marketplace" },
                { name: "Resources", icon: "📚", href: "/resources" },
              ].map((action, idx) => (
                <Link
                  key={idx}
                  href={action.href}
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-neutral-200 bg-white px-2 py-4 text-center shadow-sm transition-transform active:scale-95 dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="text-2xl">{action.icon}</div>
                  <h4 className="text-[11px] font-bold leading-tight">{action.name}</h4>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AppShell>
  );
}
