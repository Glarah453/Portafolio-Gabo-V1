"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
// import { motion, useReducedMotion } from "motion/react";
import type { Project } from "@/data/projects";

type Props = {
  project: Project;
  language: "es" | "en";
};

export default function ProjectDetails({
  project,
  language,
}: Props) {
  const shouldReduceMotion = useReducedMotion();

  const text = {
    back: language === "es" ? "Volver a proyectos" : "Back to projects",
    overview: language === "es" ? "Descripción del proyecto" : "Project overview",
    features: language === "es" ? "Características principales" : "Key features",
    technologies: language === "es" ? "Tecnologías utilizadas" : "Technologies used",
    demo: language === "es" ? "Ver proyecto" : "Live Demo",
    github: language === "es" ? "Ver código" : "View source",
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-background px-5 pb-20 pt-28 lg:px-10 lg:pt-36">

      {/* Luces decorativas */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-rose-900/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 top-[600px] h-96 w-96 rounded-full bg-rose-950/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Volver */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.4 }}
        >
          <Link
            href={`/?lang=${language}#portfolio`}
            className="group inline-flex items-center gap-3 text-sm text-muted transition-colors hover:text-white"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>
            {text.back}
          </Link>
        </motion.div>

        {/* Encabezado */}
        <motion.section
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          transition={{
            duration: shouldReduceMotion ? 0 : 0.6,
            ease: "easeOut",
          }}
          className="mt-12"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-highlight">
            {project.category}
          </p>

          <h1 className="mt-5 max-w-5xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-6xl">
            {project.title}
          </h1>

          <p className="mt-6 max-w-3xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
            {project.fullDescription[language]}
          </p>

          {/* Botones */}
          <div className="mt-8 flex flex-wrap gap-4">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-accent-highlight hover:shadow-lg hover:shadow-accent/20"
              >
                {text.demo}
                <span>↗</span>
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-accent-highlight hover:bg-accent/10"
              >
                {text.github}
                <span>↗</span>
              </a>
            )}
          </div>
        </motion.section>

        {/* Imagen principal */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 35, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.7,
            delay: shouldReduceMotion ? 0 : 0.15,
            ease: "easeOut",
          }}
          className="relative mt-14 overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/30"
        >
          <div className="relative aspect-video w-full">
            <Image
              src={project.image}
              alt={project.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1200px"
              className="object-cover"
            />
          </div>
        </motion.div>

        {/* Información */}
        <div className="mt-20 grid grid-cols-1 gap-16 lg:grid-cols-3">

          {/* Características */}
          <motion.section
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              delay: shouldReduceMotion ? 0 : 0.2,
            }}
            className="lg:col-span-2"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-highlight">
              {text.overview}
            </p>

            <h2 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
              {text.features}
            </h2>

            <div className="mt-8 space-y-5">
              {project.features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.4,
                    delay: shouldReduceMotion ? 0 : 0.3 + index * 0.1,
                  }}
                  className="flex gap-4 rounded-xl border border-border bg-surface p-5 transition-colors duration-300 hover:border-accent/50"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-sm font-bold text-accent-highlight">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <p className="text-sm leading-7 text-muted">
                    {feature[language]}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.section>

          {/* Tecnologías */}
          <motion.aside
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              delay: shouldReduceMotion ? 0 : 0.3,
            }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-highlight">
              {text.technologies}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {/* {project.technologies.map((technology) => ( */}
              {/*   <span */}
              {/*     key={technology} */}
              {/*     className="rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-white transition-all duration-300 hover:border-accent-highlight hover:bg-accent/10" */}
              {/*   > */}
              {/*     {technology} */}
              {/*   </span> */}
              {/* ))} */}
              {project.technologies.map((tech) => (
                <a
                  key={tech.name}
                  href={tech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  // className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 transition-all hover:border-rose-500/40 hover:bg-rose-500/10"
                  className="flex items-center gap-2 rounded-xl border border-white/10 bg-rose-950 px-3 py-2 transition-all duration-300 hover:-translate-y-1 hover:bg-accent-highlight hover:shadow-lg hover:shadow-accent-dark/20"
                >
                  <Image
                    src={tech.logo}
                    alt={tech.name}
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain"
                  />

                  <span className="text-sm text-gray-300">
                    {tech.name}
                  </span>
                </a>
              ))}
            </div>
          </motion.aside>

        </div>

        {/* Volver al portafolio */}
        <div className="mt-20 border-t border-border pt-10 text-center">
          <Link
            href={`/?lang=${language}#portfolio`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-accent-highlight"
          >
            ← {text.back}
          </Link>
        </div>

      </div>
    </main>
  );
}
