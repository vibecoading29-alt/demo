"use client";

import { motion } from "framer-motion";
import { Search, SlidersHorizontal } from "lucide-react";
import AppShell from "@/components/AppShell";

export default function CapitalPage() {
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
        <div className="px-4 pt-2 pb-4 bg-white dark:bg-neutral-950">
          <h1 className="text-[28px] font-bold tracking-tight mb-1">Capital</h1>
          <p className="text-sm text-neutral-500">Discover investors, incubators and grants to fuel your startup growth.</p>
        </div>

        {/* Tabs */}
        <div className="flex items-center border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 px-4">
          <button className="flex-1 py-3 text-sm font-semibold text-blue-600 border-b-2 border-blue-600">
            Investors
          </button>
          <button className="flex-1 py-3 text-sm font-medium text-neutral-500">
            Incubators
          </button>
          <button className="flex-1 py-3 text-sm font-medium text-neutral-500">
            Grants
          </button>
        </div>

        {/* Content */}
        <div className="px-4 pb-6 space-y-6 bg-neutral-50 dark:bg-black">
          {/* Search Bar */}
          <div className="flex items-center gap-2 pt-4">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
              <input
                placeholder="Search investors..."
                className="w-full rounded-xl border border-neutral-200 bg-white py-3 pl-10 pr-3 text-sm outline-none focus:border-blue-600 dark:border-neutral-800 dark:bg-neutral-900"
              />
            </div>
            <button className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
              <SlidersHorizontal className="h-5 w-5 text-neutral-600 dark:text-neutral-400" />
            </button>
          </div>

          {/* Recommended Investors */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold">Recommended Investors</h3>
              <button className="text-sm font-semibold text-blue-600">View all</button>
            </div>

            <div className="space-y-3">
              {[
                {
                  name: "Sequoia Capital India",
                  logo: "SEQUOIA",
                  bgColor: "bg-emerald-700",
                  location: "India",
                  stage: "Seed - Series A",
                  range: "₹5Cr - ₹500Cr",
                },
                {
                  name: "Accel",
                  logo: "Accel",
                  bgColor: "bg-orange-600",
                  location: "India",
                  stage: "Seed - Series A",
                  range: "₹3Cr - ₹25Cr",
                },
                {
                  name: "Lightspeed Venture Partners",
                  logo: "L",
                  bgColor: "bg-red-500",
                  location: "India",
                  stage: "Seed - Series B",
                  range: "₹10Cr - ₹1000Cr",
                },
                {
                  name: "Blume Ventures",
                  logo: "BLUME",
                  bgColor: "bg-blue-600",
                  location: "India",
                  stage: "Pre-Seed - Series A",
                  range: "₹1Cr - ₹15Cr",
                },
                {
                  name: "Matrix Partners India",
                  logo: "matrix",
                  bgColor: "bg-black",
                  location: "India",
                  stage: "Seed - Growth",
                  range: "₹5Cr - ₹250Cr",
                },
              ].map((investor, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-3 shadow-sm transition-transform active:scale-[0.98] dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl ${investor.bgColor} text-white text-[10px] font-bold`}>
                    {investor.logo}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm mb-1">{investor.name}</h4>
                    <div className="flex items-center gap-2 text-[11px] text-neutral-500 mb-1">
                      <span>{investor.location}</span>
                      <span>•</span>
                      <span>{investor.stage}</span>
                    </div>
                    <p className="text-[11px] font-medium text-neutral-700 dark:text-neutral-300">
                      {investor.range}
                    </p>
                  </div>
                  <button className="flex-shrink-0 rounded-xl border border-blue-600 px-4 py-2 text-xs font-semibold text-blue-600 transition-transform active:scale-95">
                    Save
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* View All Button */}
          <button className="w-full rounded-xl border border-neutral-200 bg-white py-3 text-sm font-semibold text-blue-600 transition-transform active:scale-[0.98] dark:border-neutral-800 dark:bg-neutral-900">
            View all investors
          </button>
        </div>
      </motion.div>
    </AppShell>
  );
}
