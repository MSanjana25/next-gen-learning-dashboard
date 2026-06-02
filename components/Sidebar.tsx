"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Home,
  BookOpen,
  Activity,
  Settings,
} from "lucide-react";

const items = [
  { name: "Home", icon: Home },
  { name: "Courses", icon: BookOpen },
  { name: "Activity", icon: Activity },
  { name: "Settings", icon: Settings },
];

export default function Sidebar() {
  const [active, setActive] = useState("Home");

  return (
    <nav className="w-24 min-h-screen bg-white/[0.03] backdrop-blur-xl border-r border-white/10 flex flex-col items-center py-8 gap-4">

      {items.map((item) => {
        const Icon = item.icon;

        return (
          <button
            key={item.name}
            onClick={() => setActive(item.name)}
            className="relative flex flex-col items-center p-3 w-full"
          >
            {active === item.name && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 rounded-2xl bg-cyan-400/10"
              />
            )}

            <Icon
              size={24}
              className={`relative z-10 ${
                active === item.name
                  ? "text-cyan-400"
                  : "text-gray-400"
              }`}
            />

            <span
              className={`relative z-10 text-xs mt-2 ${
                active === item.name
                  ? "text-cyan-400"
                  : "text-gray-400"
              }`}
            >
              {item.name}
            </span>
          </button>
        );
      })}
    </nav>
  );
}