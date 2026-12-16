

"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  scale?: number;
  spring?: boolean;
  className?: string;
}

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  scale = 1,
  spring = false,
  className,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y, scale }
      }
      whileInView={
        shouldReduceMotion
          ? undefined
          : { opacity: 1, y: 0, scale: 1 }
      }
      viewport={{
        once: false,
        amount: 0.25,
      }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : spring
            ? {
                type: "spring",
                stiffness: 100,
                damping: 16,
                delay,
              }
            : {
                duration: 0.7,
                delay,
                ease: "easeOut",
              }
      }
    >
      {children}
    </motion.div>
  );
}
