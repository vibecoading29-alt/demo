"use client";

import { motion } from "framer-motion";
import { Search, SlidersHorizontal, Code, Palette, Megaphone, Settings, TrendingUp, MoreHorizontal, Star, ChevronRight, Heart, Globe } from "lucide-react";
import Link from "next/link";
import AppShell from "@/components/AppShell";

export default function MarketplacePage() {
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
        {/* Top Header with Logo */}
        <div className="flex items-center justify-between px-4 pt-4 pb-3 bg-white dark:bg-neutral-950">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-bold text-lg">
              A
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-md flex items-center justify-center">
                <div className="w-3 h-3 bg-white rounded-sm"></div>
              </div>
              <span className="text-lg font-bold">startupinfra</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-600 rounded-full"></span>
            </button>
            <button className="p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Page Title */}
        <div className="px-4 pt-4 pb-3 bg-white dark:bg-neutral-950">
          <h1 className="text-[28px] font-bold tracking-tight mb-1">Marketplace</h1>
          <p className="text-sm text-neutral-500">Discover products and services trusted by startups.</p>
        </div>

        {/* Content */}
        <div className="px-4 pb-6 space-y-6 bg-neutral-50 dark:bg-black">
          {/* Search Bar */}
          <div className="flex items-center gap-2 pt-4">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
              <input
                placeholder="Search products or services..."
                className="w-full rounded-xl border border-neutral-200 bg-white py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-600 dark:border-neutral-800 dark:bg-neutral-900"
              />
            </div>
            <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
              <SlidersHorizontal className="h-5 w-5 text-neutral-600 dark:text-neutral-400" />
            </button>
          </div>

          {/* Category Icons */}
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
            <button className="flex flex-col items-center gap-2 min-w-[64px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                <div className="grid grid-cols-2 gap-0.5">
                  <div className="w-1.5 h-1.5 bg-white rounded-sm"></div>
                  <div className="w-1.5 h-1.5 bg-white rounded-sm"></div>
                  <div className="w-1.5 h-1.5 bg-white rounded-sm"></div>
                  <div className="w-1.5 h-1.5 bg-white rounded-sm"></div>
                </div>
              </div>
              <span className="text-[11px] font-semibold">All</span>
            </button>
            <button className="flex flex-col items-center gap-2 min-w-[64px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-100 dark:bg-neutral-800">
                <Code className="h-5 w-5 text-neutral-700 dark:text-neutral-300" />
              </div>
              <span className="text-[11px] font-medium text-neutral-600">Tech & Dev</span>
            </button>
            <button className="flex flex-col items-center gap-2 min-w-[64px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-100 dark:bg-neutral-800">
                <Palette className="h-5 w-5 text-neutral-700 dark:text-neutral-300" />
              </div>
              <span className="text-[11px] font-medium text-neutral-600">Design</span>
            </button>
            <button className="flex flex-col items-center gap-2 min-w-[64px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-100 dark:bg-neutral-800">
                <Megaphone className="h-5 w-5 text-neutral-700 dark:text-neutral-300" />
              </div>
              <span className="text-[11px] font-medium text-neutral-600">Marketing</span>
            </button>
            <button className="flex flex-col items-center gap-2 min-w-[64px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-100 dark:bg-neutral-800">
                <Settings className="h-5 w-5 text-neutral-700 dark:text-neutral-300" />
              </div>
              <span className="text-[11px] font-medium text-neutral-600">Operations</span>
            </button>
            <button className="flex flex-col items-center gap-2 min-w-[64px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-100 dark:bg-neutral-800">
                <TrendingUp className="h-5 w-5 text-neutral-700 dark:text-neutral-300" />
              </div>
              <span className="text-[11px] font-medium text-neutral-600">Finance</span>
            </button>
            <button className="flex flex-col items-center gap-2 min-w-[64px]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-100 dark:bg-neutral-800">
                <MoreHorizontal className="h-5 w-5 text-neutral-700 dark:text-neutral-300" />
              </div>
              <span className="text-[11px] font-medium text-neutral-600">More</span>
            </button>
          </div>

          {/* Hero Banner */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50 via-purple-50 to-blue-100 dark:from-blue-950 dark:via-purple-950 dark:to-blue-900 p-6">
            <div className="relative z-10">
              <h2 className="text-xl font-bold mb-2">Everything your startup needs,<br />all in one place</h2>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 mb-4">Curated solutions to build, launch<br />and grow your startup faster.</p>
              <button className="flex items-center justify-center px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold shadow-lg shadow-blue-600/30 transition-transform active:scale-95">
                Explore Now
              </button>
            </div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-48 h-48">
              <div className="relative w-full h-full">
                {/* Illustration elements */}
                <div className="absolute right-8 top-8 w-24 h-32 bg-blue-600 rounded-2xl transform rotate-12 opacity-90"></div>
                <div className="absolute right-4 top-12 w-6 h-6 bg-purple-500 rounded-lg"></div>
                <div className="absolute right-16 bottom-12 w-8 h-8 bg-blue-400 rounded-xl"></div>
                <div className="absolute right-2 bottom-8 w-12 h-12 bg-emerald-400 rounded-full flex items-center justify-center text-white text-xl">✓</div>
              </div>
            </div>
          </div>

          {/* Recommended for You */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Recommended for You</h3>
              <button className="text-sm font-semibold text-blue-600">View all</button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: "AWS Activate", logo: "aws", desc: "Build and scale with design tools, credits.", tag: "Cloud", rating: "4.7", reviews: "654", price: "Free Credits" },
                { name: "Razorpay", logo: "💳", desc: "Payment gateway for your business.", tag: "Finance", rating: "4.6", reviews: "1K+", price: "From ₹0" },
                { name: "Figma", logo: "🎨", desc: "Collaborative UI/UX design tool.", tag: "Design", rating: "4.8", reviews: "12K", price: "From ₹0" },
                { name: "Google Workspace", logo: "G", desc: "Everything your team needs.", tag: "Productivity", rating: "4.5", reviews: "21K", price: "From ₹125/user/mo" },
                { name: "SendGrid", logo: "📧", desc: "Reliable email delivery API.", tag: "Marketing", rating: "4.6", reviews: "9K", price: "From ₹0" },
              ].map((product, idx) => (
                <div key={idx} className="rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 dark:bg-neutral-800 text-lg font-bold">
                      {product.logo}
                    </div>
                  </div>
                  <h4 className="font-semibold text-sm mb-1">{product.name}</h4>
                  <p className="text-[11px] text-neutral-500 mb-2 line-clamp-2">{product.desc}</p>
                  <div className="flex items-center gap-1 mb-2">
                    <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[10px] font-medium text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400">
                      {product.tag}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span className="text-[11px] font-semibold">{product.rating}</span>
                      <span className="text-[11px] text-neutral-400">({product.reviews})</span>
                    </div>
                  </div>
                  <div className="mt-2 text-[11px] font-semibold text-neutral-900 dark:text-neutral-100">{product.price}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Popular Categories */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold">Popular Categories</h3>
            <div className="space-y-2">
              {[
                { name: "Tech & Development", count: "92+", icon: Code, color: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300" },
                { name: "Marketing & Growth", count: "98+", icon: Megaphone, color: "bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300" },
                { name: "Design & Creative", count: "73+", icon: Palette, color: "bg-amber-100 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300" },
                { name: "Operations & Productivity", count: "66+", icon: Settings, color: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300" },
                { name: "Finance & Legal", count: "54+", icon: TrendingUp, color: "bg-violet-100 text-violet-600 dark:bg-violet-900/40 dark:text-violet-300" },
                { name: "Security & Compliance", count: "42+", icon: Globe, color: "bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-300" },
              ].map((category, idx) => {
                const Icon = category.icon;
                return (
                  <button key={idx} className="flex items-center justify-between w-full rounded-2xl border border-neutral-200 bg-white p-3 transition-transform active:scale-[0.98] dark:border-neutral-800 dark:bg-neutral-900">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${category.color}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="text-left">
                        <h4 className="font-semibold text-sm">{category.name}</h4>
                        <p className="text-[11px] text-neutral-500">{category.count} Solutions</p>
                      </div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-neutral-400" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* List Your Product */}
          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 dark:border-blue-900/40 dark:bg-blue-900/20">
            <div className="flex items-start gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white flex-shrink-0">
                <Globe className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-sm mb-1">List your product or service</h4>
                <p className="text-[11px] text-neutral-600 dark:text-neutral-400 mb-3">Reach thousands of startups on StartupInfra.</p>
              </div>
              <button className="flex items-center gap-1 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-blue-600 shadow-sm transition-transform active:scale-95 dark:bg-neutral-900">
                Get Listed <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Recently Viewed */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Recently Viewed</h3>
              <button className="text-sm font-semibold text-blue-600">View all</button>
            </div>
            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
              {[
                { name: "Notion", category: "Productivity", logo: "N" },
                { name: "HubSpot", category: "Marketing", logo: "H" },
                { name: "ZenBusiness", category: "Legal", logo: "Z" },
                { name: "Vercel", category: "Development", logo: "▲" },
              ].map((item, idx) => (
                <div key={idx} className="flex-shrink-0 w-32 rounded-2xl border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-900">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-neutral-900 text-white text-sm font-bold dark:bg-white dark:text-neutral-900">
                      {item.logo}
                    </div>
                    <button className="p-1">
                      <Heart className="h-4 w-4 text-neutral-400" />
                    </button>
                  </div>
                  <h4 className="font-semibold text-sm mb-0.5">{item.name}</h4>
                  <p className="text-[11px] text-neutral-500">{item.category}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </AppShell>
  );
}
