"use client";

import { motion } from "framer-motion";

export default function DashboardGrid({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <motion.div
      className="grid gap-6 md:grid-cols-4"
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.15,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}