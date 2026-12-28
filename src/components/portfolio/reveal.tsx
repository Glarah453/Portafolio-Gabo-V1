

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
  direction?: "left" | "right" | "up" | "down";
}

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  scale = 1,
  spring = false,
  className,
  direction = "up",
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={
        shouldReduceMotion
          ? false
          : {
              opacity: 0,
              x: direction === "left" ? -80 : direction === "right" ? 80 : 0,
              y: direction === "up" ? y : 0,
            }
      }
      whileInView={
        shouldReduceMotion
          ? undefined
          : {
              opacity: 1,
              x: 0,
              y: 0,
            }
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




interface RevealGroupProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function RevealGroup({
  children,
  className,
  delay = 0,
}: RevealGroupProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: reduceMotion ? 0 : 0.20,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}



export function RevealItem({
  children,
  className,
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  direction?: "left" | "right" | "up" | "down";
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={{
        hidden: reduceMotion
          ? {}
          : {
              opacity: 0,
              x: direction === "left" ? -80 : direction === "right" ? 80 : 0,
              y: direction === "up" ? 65 : direction === "down" ? -65 : 0,
              scale: 0.96,
            },
        visible: {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          filter: "blur(0px)",
          transition: {
            duration: 0.85,
            ease: [0.22, 1, 0.36, 1],
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}
