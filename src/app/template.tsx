"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE_OUT } from "@/components/motion";

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={
        reduce ? { duration: 0 } : { duration: 0.28, ease: EASE_OUT }
      }
    >
      {children}
    </motion.div>
  );
}
