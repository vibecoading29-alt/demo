"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Search, FileText, Download, Star, Eye } from "lucide-react";
import Link from "next/link";
import AppShell from "@/components/AppShell";

export default function ResourcesPage() {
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
          <h1 className="text-xl font-bold tracking-tight">Resources</h1>
        </div>

        {/* Content */}
        <div className="p-4 space-y-6">
          {/* Search */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
            <input
              placeholder="Search resources..."
              className="w-full rounded-xl border border-neutral-200 bg-white py-3 pl-9 pr-3 text-sm outline-none focus:border-blue-600 dark:border-neutral-800 dark:bg-neutral-900"
            />
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
            {["All", "Templates", "Guides", "Playbooks", "Videos"].map((cat, idx) => (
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

          {/* Featured Resource */}
          <div className="overflow-hidden rounded-2xl border-none bg-gradient-to-br from-emerald-600 to-teal-700 text-white shadow-md p-5">
            <div className="rounded-full bg-white/20 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] inline-block mb-3">
              🔥 Most Popular
            </div>
            <h3 className="text-xl font-bold mb-2">Complete Pitch Deck Template 2024</h3>
            <p className="text-sm text-white/90 mb-4">
              Professional pitch deck template used by 500+ funded startups
            </p>
            <div className="flex items-center gap-4 text-sm mb-4">
              <span className="flex items-center gap-1">
                <Download className="w-4 h-4" />
                12.4K downloads
              </span>
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-white" />
                4.9
              </span>
            </div>
            <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-semibold text-emerald-700 transition-transform active:scale-[0.98]">
              Download Now
            </button>
          </div>

          {/* Pitch Deck Library */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold tracking-tight">Pitch Deck Library</h2>
              <Link href="/resources/pitch-decks" className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {[
                {
                  name: "Seed Stage Pitch Deck",
                  description: "Perfect for early-stage fundraising",
                  downloads: 8200,
                  rating: 4.8,
                  pages: 15,
                },
                {
                  name: "Series A Pitch Deck",
                  description: "Growth-stage investor presentation",
                  downloads: 5600,
                  rating: 4.9,
                  pages: 20,
                },
              ].map((deck, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm transition-transform active:scale-[0.98] dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300">
                    <FileText className="h-6 w-6" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm mb-1">{deck.name}</h4>
                    <p className="text-xs text-neutral-500 mb-2">{deck.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-[11px] text-neutral-400">
                        <span className="flex items-center gap-1">
                          <Download className="w-3 h-3" />
                          {(deck.downloads / 1000).toFixed(1)}K
                        </span>
                        <span className="flex items-center gap-1">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                          {deck.rating}
                        </span>
                        <span>{deck.pages} pages</span>
                      </div>
                      <button className="flex h-9 w-20 items-center justify-center rounded-xl border border-blue-600 text-xs font-semibold text-blue-600 transition-transform active:scale-95">
                        Download
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Startup Guides */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold tracking-tight">Startup Guides</h2>
            <div className="space-y-3">
              {[
                {
                  name: "Complete Fundraising Guide",
                  description: "Step-by-step guide to raising capital",
                  readTime: "25 min read",
                  views: 15400,
                  category: "Fundraising",
                },
                {
                  name: "Building Your MVP",
                  description: "From idea to first product launch",
                  readTime: "18 min read",
                  views: 12800,
                  category: "Product",
                },
              ].map((guide, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm transition-transform active:scale-[0.98] dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300 text-2xl">
                    📖
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm mb-1">{guide.name}</h4>
                    <p className="text-xs text-neutral-500 mb-2">{guide.description}</p>
                    <div className="flex items-center gap-3 text-[11px] text-neutral-400">
                      <span className="rounded-full bg-blue-50 px-2 py-0.5 font-semibold text-blue-600 dark:bg-blue-900/30 dark:text-blue-300">
                        {guide.category}
                      </span>
                      <span>{guide.readTime}</span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {(guide.views / 1000).toFixed(1)}K views
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Video Tutorials */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold tracking-tight">Video Tutorials</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { title: "Pitch Perfect", duration: "12:34", views: 8400 },
                { title: "Cap Table 101", duration: "15:20", views: 6200 },
              ].map((video, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-neutral-200 bg-white shadow-sm overflow-hidden transition-transform active:scale-95 dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="aspect-video bg-gradient-to-br from-violet-600 to-purple-700 flex items-center justify-center text-white text-3xl">
                    ▶️
                  </div>
                  <div className="p-3">
                    <h4 className="font-semibold text-sm mb-2">{video.title}</h4>
                    <div className="flex items-center justify-between text-[11px] text-neutral-400">
                      <span>{video.duration}</span>
                      <span className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        {(video.views / 1000).toFixed(1)}K
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AppShell>
  );
}
