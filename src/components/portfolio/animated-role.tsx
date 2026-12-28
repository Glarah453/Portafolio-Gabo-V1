
"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface AnimatedRoleProps {
  language: "es" | "en";
  active: boolean;
  shouldReduceMotion: boolean;
}

const roles = {
  es: [
    "Científico de Datos",
    "Ingeniero de Machine Learning",
    "Analista de Datos",
    "Desarrollador Full Stack",
  ],
  en: [
    "Data Scientist",
    "Machine Learning Engineer",
    "Data Analyst",
    "Full Stack Developer",
  ],
};

export default function AnimatedRole({
  language,
  active,
  shouldReduceMotion,
}: AnimatedRoleProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  const currentRole = roles[language][roleIndex];

  useEffect(() => {
    if (!active || shouldReduceMotion) return;

    let delay = deleting ? 45 : 85;

    if (!deleting && text === currentRole) {
      delay = 1800;
    }

    const timeout = window.setTimeout(() => {
      if (!deleting && text === currentRole) {
        setDeleting(true);
      } else if (deleting && text.length === 0) {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles[language].length);
      } else if (deleting) {
        setText((prev) => prev.slice(0, -1));
      } else {
        setText(currentRole.slice(0, text.length + 1));
      }
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [active, deleting, text, currentRole, language, shouldReduceMotion]);

  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0,
          x: shouldReduceMotion ? 0 : -70,
          y: shouldReduceMotion ? 0 : 10,
        },
        visible: { opacity: 1, x: 0, y: 0 },
      }}
      className="mt-5 lg:mt-8"
    >
      <div className="inline-flex min-h-11 max-w-full items-center gap-2.5 rounded-full border border-accent/50 bg-[#260D18] px-4 py-2 shadow-lg shadow-accent/10 sm:px-5">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/25 text-accent-highlight">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 8V4H8" />
            <rect width="16" height="12" x="4" y="8" rx="2" />
            <path d="M2 14h2m16 0h2M9 13v2m6-2v2" />
          </svg>
        </span>

        <span className="min-w-0 text-sm font-mono-jb text-rose-100 sm:text-base">
          {shouldReduceMotion ? roles[language][0] : text}
          {!shouldReduceMotion && (
            <span className="ml-0.5 animate-pulse text-accent-highlight">
              |
            </span>
          )}
        </span>
      </div>
    </motion.div>
  );
}

