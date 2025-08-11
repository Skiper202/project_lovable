"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "veo-3", label: "Veo 3" },
  { id: "creators", label: "Creators" },
  { id: "capabilities", label: "Capabilities" },
  { id: "benchmarks", label: "Benchmarks" },
  { id: "safety-responsibility", label: "Safety & Responsibility" },
  { id: "try-veo", label: "Try Veo" },
];

const TabNavigation = () => {
  const [activeTab, setActiveTab] = useState(navItems[0].id);

  return (
    <div className="sticky top-6 z-40 my-8 flex w-full justify-center">
      <nav className="flex items-center gap-x-1 rounded-full bg-navigation p-1.5">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "whitespace-nowrap rounded-full px-5 py-2 text-sm font-normal text-text-primary transition-colors duration-300 ease-in-out",
              activeTab === item.id
                ? "bg-accent-orange"
                : "hover:bg-zinc-800",
            )}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
};

export default TabNavigation;