"use client";

import { motion } from "framer-motion";
import {
  Code,
  Palette,
  Database,
  Shield,
  LucideIcon,
} from "lucide-react";

type CourseProps = {
  title: string;
  progress: number;
  iconName: string;
};

export default function CourseCard({
  title,
  progress,
  iconName,
}: CourseProps) {
  const icons: Record<string, LucideIcon> = {
    Code,
    Palette,
    Database,
    Shield,
  };

  const Icon = icons[iconName] || Code;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.04,
        y: -8,
      }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
      }}
      className="
rounded-3xl
bg-white/[0.04]
backdrop-blur-xl
border
border-white/10
p-6
shadow-lg
hover:border-cyan-400
hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]
transition-all
"
    >
      <Icon
        size={30}
        className="mb-4 text-cyan-400"
      />

      <h2 className="text-lg font-semibold">
        {title}
      </h2>

      <p className="mt-3 text-gray-400">
        Progress {progress}%
      </p>

      <div className="mt-4 h-2 rounded-full bg-zinc-700">
        <motion.div
          className="h-2 rounded-full bg-cyan-400"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1 }}
        />
      </div>
    </motion.article>
  );
}