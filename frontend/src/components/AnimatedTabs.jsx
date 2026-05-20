"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

export default function AnimatedTabs({ tabs = [], defaultTab, className }) {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);

  if (!tabs?.length) return null;

  const selectedTab = tabs.find((tab) => tab.id === activeTab) || tabs[0];

  return (
    <div className={cn("w-full max-w-6xl flex flex-col gap-4", className)}>
      <div className="flex flex-wrap gap-2 bg-[#11111198] bg-opacity-50 backdrop-blur-sm p-1 rounded-xl">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "relative px-3 py-1.5 text-sm font-medium rounded-lg text-white outline-none transition-colors",
              activeTab === tab.id ? "text-white" : "text-[#c8ced5] hover:text-white"
            )}
          >
            {activeTab === tab.id && (
              <motion.div
                layoutId="active-tab"
                className="absolute inset-0 bg-[#111111d1] bg-opacity-50 shadow-[0_0_20px_rgba(0,0,0,0.2)] backdrop-blur-sm rounded-lg"
                transition={{ type: "spring", duration: 0.6 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        ))}
      </div>

      <div className="p-4 bg-[#11111198] shadow-[0_0_20px_rgba(0,0,0,0.2)] text-white bg-opacity-50 backdrop-blur-sm rounded-xl border min-h-[20rem] h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTab.id}
            initial={{ opacity: 0, scale: 0.95, x: -10, filter: "blur(10px)" }}
            animate={{ opacity: 1, scale: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.95, x: -10, filter: "blur(10px)" }}
            transition={{ duration: 0.45, ease: "circInOut" }}
          >
            {selectedTab.content}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
