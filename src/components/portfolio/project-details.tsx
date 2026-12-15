"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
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
    featured: language === "es" ? "Funcionalidades" : "Key highlights",
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  const animationTransition = {
    duration: shouldReduceMotion ? 0 : 0.55,
    ease: "easeOut" as const,
  };

  const TechnologyList = () => (
    <div className="mt-6 flex flex-wrap items-center gap-3">
    {/* <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2"> */}
      {/* <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3"> */}
      {project.technologies.map((tech, index) => (
        <motion.a
          key={tech.name}
          href={tech.url}
          target="_blank"
          rel="noopener noreferrer"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.35,
            delay: shouldReduceMotion ? 0 : index * 0.06,
          }}
          // className="group flex min-w-0 items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.025] p-3 transition-all duration-300 hover:-translate-y-1 hover:border-accent-highlight/40 hover:bg-rose-950/40 hover:shadow-lg hover:shadow-rose-950/20"
          // className="group flex min-w-0 items-center gap-3 rounded-xl border border-white/10 bg-rose-950 p-3 transition-all duration-300 hover:-translate-y-1 hover:border-rose-500/40 hover:bg-rose-900 hover:shadow-lg hover:shadow-rose-950/30"
          className="group inline-flex w-fit max-w-full items-center gap-3 rounded-xl border border-white/10 bg-rose-950 px-4 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-rose-500/40 hover:bg-rose-900 hover:shadow-lg hover:shadow-rose-950/30"
        >
          {/* <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-black/20 p-2"> */}
          {/*   <Image */}
          {/*     src={tech.logo} */}
          {/*     alt={tech.name} */}
          {/*     width={32} */}
          {/*     height={32} */}
          {/*     className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110" */}
          {/*   /> */}
          {/* </div> */}
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg p-1">
            <Image
              src={tech.logo}
              alt={tech.name}
              width={32}
              height={32}
              className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-110"
            />
          </div>

          {/* <span className="min-w-0 whitespace-normal break-words text-sm font-medium leading-snug text-gray-300 transition-colors group-hover:text-white"> */}
          {/*   {tech.name} */}
          {/* </span> */}
          <span className="min-w-0 whitespace-normal break-words text-sm font-medium leading-snug text-gray-300 transition-colors group-hover:text-white">
            {tech.name}
          </span>

          <span className="ml-auto shrink-0 text-xs text-gray-600 transition-colors group-hover:text-accent-highlight">
            ↗
          </span>
        </motion.a>
      ))}
    </div>
  );

  const FeaturesList = () => (
    <div className="mt-6 space-y-3">
      {project.features.map((feature, index) => (
        <motion.div
          key={index}
          initial={shouldReduceMotion ? false : { opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.4,
            delay: shouldReduceMotion ? 0 : index * 0.08,
          }}
          className="group flex gap-4 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4 transition-all duration-300 hover:border-accent/40 hover:bg-rose-950/20"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-xs font-bold text-accent-highlight">
            {String(index + 1).padStart(2, "0")}
          </span>

          <p className="text-sm leading-7 text-muted transition-colors group-hover:text-gray-200">
            {feature[language]}
          </p>
        </motion.div>
      ))}
    </div>
  );

  const ProjectImage = () => (
    <div className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-surface shadow-2xl shadow-black/30">
      <div className="absolute inset-0 z-10 bg-gradient-to-tr from-rose-950/20 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-30" />

      <div className="relative aspect-[16/10] w-full">
        <Image
          src={project.image}
          alt={project.title}
          fill
          priority
          sizes="(max-width: 1023px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.025]"
        />
      </div>
    </div>
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-background px-5 pb-20 pt-28 sm:px-8 lg:px-10 lg:pt-32">

      {/* Luces decorativas */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-rose-900/15 blur-[130px]" />
      <div className="pointer-events-none absolute -left-40 top-[650px] h-96 w-96 rounded-full bg-rose-950/15 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Navegación */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, x: -15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={animationTransition}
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

        {/* ================================================== */}
        {/* DISEÑO ESCRITORIO */}
        {/* ================================================== */}

        <div className="hidden lg:block">

          {/* Presentación */}
          <div className="mt-12 grid grid-cols-[1.05fr_0.95fr] items-center gap-12 xl:gap-16">

            {/* Información */}
            <motion.section
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={animationTransition}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent-highlight">
                {project.category}
              </p>

              <h1 className="mt-6 text-5xl font-bold leading-[1.12] tracking-tight text-white xl:text-6xl">
                {project.title}
              </h1>

              <div className="mt-7 h-1 w-20 rounded-full bg-gradient-to-r from-accent to-accent-highlight" />

              <p className="mt-7 max-w-2xl text-base leading-8 text-muted xl:text-lg">
                {project.fullDescription[language]}
              </p>

              {/* Botones */}
              <div className="mt-9 flex flex-wrap gap-4">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-xl bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-accent-highlight hover:shadow-xl hover:shadow-accent/20"
                  >
                    {text.demo}
                    {/* <span>↗</span> */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative w-4 h-4 md:w-5 md:h-5 group-hover:rotate-12 transition-transform">
                      <path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                    </svg>
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-accent-highlight/50 hover:bg-rose-950/30"
                  >
                    {text.github}
                    {/* <span>↗</span> */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="relative w-4 h-4 md:w-5 md:h-5 group-hover:rotate-12 transition-transform">
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                      <path d="M9 18c-4.51 2-5-2-7-2"></path>
                    </svg>
                  </a>
                )}
              </div>
            </motion.section>

            {/* Imagen */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, x: 25 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.7,
                delay: shouldReduceMotion ? 0 : 0.15,
                ease: "easeOut",
              }}
            >
              <ProjectImage />
            </motion.div>
          </div>

          {/* Información inferior */}
          <div className="mt-24 grid grid-cols-2 gap-16">

            {/* Tecnologías */}
            <motion.section
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={animationTransition}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-highlight">
                {text.technologies}
              </p>

              <h2 className="mt-3 text-2xl font-bold text-white">
                Tech Stack
              </h2>

              <TechnologyList />
            </motion.section>

            {/* Características */}
            <motion.section
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                ...animationTransition,
                delay: shouldReduceMotion ? 0 : 0.1,
              }}
              className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-accent-highlight">
                {text.overview}
              </p>

              <h2 className="mt-3 text-2xl font-bold text-white">
                {text.features}
              </h2>

              <FeaturesList />
            </motion.section>

          </div>
        </div>

        {/* ================================================== */}
        {/* DISEÑO MÓVIL */}
        {/* ================================================== */}

        <div className="mt-10 lg:hidden">

          {/* Título y descripción */}
          <motion.section
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={animationTransition}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-highlight sm:text-xs">
              {project.category}
            </p>

            <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">
              {project.title}
            </h1>

            <div className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-accent to-accent-highlight" />

            <p className="mt-6 text-sm leading-7 text-muted sm:text-base sm:leading-8">
              {project.fullDescription[language]}
            </p>

            {/* Botones */}
            <div className="mt-7 flex flex-wrap gap-3">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-xs font-semibold text-white transition-colors hover:bg-accent-highlight"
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
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-semibold text-white transition-colors hover:border-accent-highlight/50"
                >
                  {text.github}
                  <span>↗</span>
                </a>
              )}
            </div>
          </motion.section>

          {/* Tecnologías primero */}
          <motion.section
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.5,
              delay: shouldReduceMotion ? 0 : 0.15,
            }}
            className="mt-12"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-highlight sm:text-xs">
              {text.technologies}
            </p>

            <h2 className="mt-3 text-xl font-bold text-white sm:text-2xl">
              Tech Stack
            </h2>

            <TechnologyList />
          </motion.section>

          {/* Imagen después de la información */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.6,
              delay: shouldReduceMotion ? 0 : 0.2,
            }}
            className="mt-12"
          >
            <ProjectImage />
          </motion.div>

          {/* Características */}
          <motion.section
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={animationTransition}
            className="mt-14"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-accent-highlight sm:text-xs">
              {text.overview}
            </p>

            <h2 className="mt-3 text-xl font-bold text-white sm:text-2xl">
              {text.features}
            </h2>

            <FeaturesList />
          </motion.section>
        </div>

        {/* Volver al portafolio */}
        <div className="mt-20 border-t border-white/[0.08] pt-10 text-center">
          <Link
            href={`/?lang=${language}#portfolio`}
            className="inline-flex items-center gap-3 text-sm font-semibold text-muted transition-colors hover:text-accent-highlight"
          >
            <span>←</span>
            {text.back}
          </Link>
        </div>

      </div>
    </main>
  );
}
