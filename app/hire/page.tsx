"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Search, Star, MapPin, Briefcase, UserPlus } from "lucide-react";
import Link from "next/link";
import AppShell from "@/components/AppShell";

export default function HirePage() {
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
        {/* Page Header */}
        <div className="flex items-center gap-3 pb-4 pt-6 px-4 sticky top-0 bg-neutral-100/90 dark:bg-black/90 backdrop-blur-md z-10 w-full border-b border-neutral-200 dark:border-neutral-800">
          <Link
            href="/"
            className="p-2 -ml-2 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors active:scale-95"
          >
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <h1 className="text-xl font-bold tracking-tight">Hire</h1>
        </div>

        {/* Content */}
        <div className="p-4 space-y-6">
          {/* Search */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              placeholder="Search mentors, experts..."
              className="w-full rounded-xl border border-neutral-200 bg-white py-3 pl-9 pr-3 text-sm outline-none focus:border-blue-600 dark:border-neutral-800 dark:bg-neutral-900"
            />
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {["All", "Mentors", "Co-founders", "Experts", "Advisors"].map((cat, idx) => (
              <button
                key={cat}
                className={
                  idx === 0
                    ? "rounded-full border border-blue-600 bg-blue-50 text-blue-700 px-3.5 py-2 text-xs font-semibold dark:bg-blue-900/30 dark:text-blue-300 whitespace-nowrap"
                    : "rounded-full border border-neutral-200 bg-white text-neutral-600 px-3.5 py-2 text-xs font-semibold dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 whitespace-nowrap"
                }
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Top Mentors */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold tracking-tight">Top Mentors</h2>
            <div className="space-y-3">
              {[
                {
                  name: "Sarah Chen",
                  role: "Ex-Google PM",
                  expertise: ["Product Strategy", "Growth", "UX"],
                  rating: 4.9,
                  reviews: 127,
                  sessions: 450,
                  rate: "$200/hr",
                  location: "San Francisco, CA",
                  available: true,
                },
                {
                  name: "Michael Rodriguez",
                  role: "Serial Entrepreneur",
                  expertise: ["Fundraising", "Sales", "Strategy"],
                  rating: 4.8,
                  reviews: 94,
                  sessions: 320,
                  rate: "$250/hr",
                  location: "New York, NY",
                  available: true,
                },
                {
                  name: "Emily Watson",
                  role: "Ex-Meta Engineer",
                  expertise: ["Engineering", "Architecture", "Scaling"],
                  rating: 4.9,
                  reviews: 156,
                  sessions: 380,
                  rate: "$180/hr",
                  location: "Seattle, WA",
                  available: false,
                },
              ].map((mentor, idx) => (
                <Link
                  key={idx}
                  href={`/hire/mentor/${idx}`}
                  className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm transition-transform active:scale-[0.98] dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-violet-100 text-violet-600 text-sm font-bold dark:bg-violet-900/40 dark:text-violet-300">
                    {mentor.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h4 className="font-semibold text-sm">{mentor.name}</h4>
                        <p className="text-xs text-neutral-500">{mentor.role}</p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center gap-1 mb-0.5">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          <span className="text-xs font-semibold">{mentor.rating}</span>
                          <span className="text-[10px] text-neutral-400">({mentor.reviews})</span>
                        </div>
                        <p className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                          {mentor.rate}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {mentor.expertise.map((skill, i) => (
                        <span
                          key={i}
                          className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-600 dark:bg-blue-900/30 dark:text-blue-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-[11px] text-neutral-400">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {mentor.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-3 h-3" />
                          {mentor.sessions} sessions
                        </span>
                      </div>
                      {mentor.available ? (
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-300">
                          Available
                        </span>
                      ) : (
                        <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-semibold text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
                          Busy
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Co-founder Discovery */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold tracking-tight">Find Your Co-founder</h2>
              <Link href="/hire/cofounder" className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {[
                {
                  name: "Alex Thompson",
                  role: "Full-stack Developer",
                  skills: ["React", "Node.js", "AWS"],
                  looking: "Technical Co-founder",
                  location: "Remote",
                  match: 88,
                },
                {
                  name: "Jessica Lee",
                  role: "Business Developer",
                  skills: ["Sales", "Strategy", "Operations"],
                  looking: "Business Co-founder",
                  location: "San Francisco",
                  match: 85,
                },
              ].map((cofounder, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm transition-transform active:scale-[0.98] dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 text-xs font-bold dark:bg-emerald-900/40 dark:text-emerald-300">
                    {cofounder.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <div>
                        <h4 className="font-semibold text-sm">{cofounder.name}</h4>
                        <p className="text-xs text-neutral-500">{cofounder.role}</p>
                      </div>
                      <span className="rounded-full bg-emerald-50 px-2 py-1 text-[10px] font-semibold text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-300">
                        {cofounder.match}% Match
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {cofounder.skills.map((skill, i) => (
                        <span
                          key={i}
                          className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-neutral-400">
                      <span className="flex items-center gap-1">
                        <UserPlus className="w-3 h-3" />
                        Looking for: {cofounder.looking}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {cofounder.location}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Expert Services */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold tracking-tight">Expert Services</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: "Legal", icon: "⚖️", experts: 24 },
                { name: "Accounting", icon: "💰", experts: 18 },
                { name: "Design", icon: "🎨", experts: 32 },
                { name: "Marketing", icon: "📈", experts: 28 },
              ].map((category, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-neutral-200 bg-white px-2 py-4 text-center shadow-sm transition-transform active:scale-95 dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="text-3xl">{category.icon}</div>
                  <h3 className="text-sm font-semibold">{category.name}</h3>
                  <p className="text-[11px] text-neutral-500">{category.experts} experts</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AppShell>
  );
}
