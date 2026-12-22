

"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

interface WelcomeScreenProps {
  language: "es" | "en";
  onComplete: () => void;

}

export default function WelcomeScreen({
  language,
  onComplete,
}: WelcomeScreenProps) {
  const [visible, setVisible] = useState(true);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const timeout = window.setTimeout(
      () => setVisible(false),
      shouldReduceMotion ? 900 : 2400
    );

    return () => window.clearTimeout(timeout);
  }, [shouldReduceMotion]);

  const title =
    language === "es"
      ? "Bienvenido a mi"
      : "Welcome to my";

  const subtitle =
    language === "es"
      ? "PORTAFOLIO."
      : "PORTFOLIO.";

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-[#09090B]"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            transition: {
              duration: shouldReduceMotion ? 0.2 : 0.8,
              ease: "easeInOut",
            },
          }}
        >
          {/* Background glow */}
          <motion.div
            className="absolute h-[500px] w-[500px] rounded-full bg-[#6D1028]/20 blur-[120px]"
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    scale: [0.8, 1.2, 0.8],
                    opacity: [0.3, 0.7, 0.3],
                  }
            }
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Welcome content */}
          <div className="relative z-10 px-6 text-center">
            <motion.p
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-lg font-medium tracking-wide text-muted sm:text-2xl"
            >
              {title}
            </motion.p>

            <motion.h1
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 25, scale: 0.9 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.9,
                delay: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-3 text-4xl font-bold tracking-[0.12em] text-gradient sm:text-6xl"
            >
              {subtitle}
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.8,
                ease: "easeInOut",
              }}
              className="mx-auto mt-8 h-[2px] w-32 origin-center rounded-full bg-accent-highlight shadow-[0_0_20px_rgba(190,52,84,0.7)]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
