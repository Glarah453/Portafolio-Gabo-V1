
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  SiPython,
  SiPandas,
  SiNumpy,
  SiPostgresql,
  SiMysql,
  SiScikitlearn,
  SiPytorch,
  SiNextdotjs,
  SiReact,
  SiTypescript,
  SiFastapi,
  SiGit,
} from "react-icons/si";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import WelcomeScreen from "@/components/portfolio/welcome-screen";
// import Reveal from "@/components/portfolio/reveal";
import Reveal, {
  RevealGroup,
  RevealItem,
} from "@/components/portfolio/reveal";
import { content } from "@/data/content";
import { projects } from "@/data/projects";


interface PortfolioHomeProps {
  currentYear: number;
}

type Language = "es" | "en";

type PortfolioTab = "projects" | "certificates" | "skills";

// const content = {
//   es: {
//     navigation: [
//       { label: "Inicio", href: "#home" },
//       { label: "Sobre mí", href: "#about" },
//       { label: "Portafolio", href: "#portfolio" },
//       { label: "Publicaciones", href: "#publications" },
//       { label: "Contacto", href: "#contact" },
//     ],
//     availability: "Disponible para oportunidades",
//     greeting: "Hola, soy",
//     name: "Gabriel Lara Hormazábal",
//     role: "Data Scientist & Machine Learning Engineer",
//     secondaryRole: "Data Analyst · Full Stack Developer",
//     description:
//       "Desarrollo soluciones basadas en datos, inteligencia artificial y software, conectando investigación científica con aplicaciones reales.",
//     projectsButton: "Explorar proyectos",
//     contactButton: "Contactar conmigo",
//     aboutLabel: "01 / SOBRE MÍ",
//     aboutTitle: "Transformando datos en soluciones reales.",
//     // aboutDescription:
//     //   "Mi trabajo combina ciencia de datos, aprendizaje automático, investigación científica y desarrollo de software. Me interesa construir soluciones tecnológicas que permitan resolver problemas reales mediante el análisis y la aplicación de inteligencia artificial.",
//     aboutDescription:
//       "Soy Ingeniero Civil Informático y trabajo en la intersección entre ciencia de datos, aprendizaje automático y desarrollo de software. He participado en proyectos de investigación científica y desarrollo de soluciones tecnológicas, desde el procesamiento y análisis de datos hasta la implementación de plataformas web y modelos predictivos.",
//     aboutHighlights: [
//       "Ingeniería Civil Informática",
//       "Ciencia de datos e inteligencia artificial",
//       "Desarrollo de aplicaciones web",
//     ],
//     cvButton: "Descargar CV",
//     experienceLabel: "02 / EXPERIENCIA",
//     experienceTitle: "Experiencia profesional",
//     experienceDescription:
//       "Experiencia en análisis de datos, investigación científica, desarrollo de software y soporte de infraestructura tecnológica.",
//     skillsLabel: "03 / HABILIDADES",
//     skillsTitle: "Tecnologías y herramientas",
//     projectsButton: "Explorar portafolio",
//     projectsLabel: "02 / PORTAFOLIO",
//     projectsTitle: "Proyectos, certificaciones y habilidades",
//     projectsDescription:
//       "Explora mis proyectos, certificaciones y tecnologías que utilizo para desarrollar soluciones basadas en datos y software.",
//     publicationsLabel: "03 / PUBLICACIONES",
//     publicationsTitle: "Investigación y publicaciones científicas",
//     publicationsDescription:
//       "Contribuciones a investigaciones científicas que integran aprendizaje automático, química computacional y análisis de interacciones proteína-ligando.",
//     contactLabel: "04 / CONTACTO",
//     contactTitle: "Construyamos algo interesante.",
//     contactDescription:
//       "Estoy abierto a oportunidades laborales, colaboraciones y proyectos relacionados con tecnología, datos e inteligencia artificial.",
//     footer: "Diseñado y desarrollado por Gabriel Lara.",
//   },
//   en: {
//     navigation: [
//       { label: "Home", href: "#home" },
//       { label: "About", href: "#about" },
//       { label: "Portfolio", href: "#portfolio" },
//       { label: "Publications", href: "#publications" },
//       { label: "Contact", href: "#contact" },
//     ],
//     availability: "Open to opportunities",
//     greeting: "Hello, I'm",
//     name: "Gabriel Lara Hormazábal",
//     role: "Data Scientist & Machine Learning Engineer",
//     secondaryRole: "Data Analyst · Full Stack Developer",
//     description:
//       "I build data-driven solutions through artificial intelligence, scientific research and software development, connecting research with real-world applications.",
//     projectsButton: "Explore projects",
//     contactButton: "Get in touch",
//     aboutLabel: "01 / ABOUT ME",
//     aboutTitle: "Turning data into real-world solutions.",
//     // aboutDescription:
//     //   "My work combines data science, machine learning, scientific research and software development. I am interested in building technological solutions that address real-world problems through data analysis and artificial intelligence.",
//     aboutDescription:
//       "I am a Computer Engineer working at the intersection of data science, machine learning and software development. I have contributed to scientific research and technology projects, from data processing and analysis to the implementation of web platforms and predictive models.",
//     aboutHighlights: [
//       "Computer Engineering",
//       "Data science and artificial intelligence",
//       "Web application development",
//     ],
//     cvButton: "Download CV",
//     experienceLabel: "02 / EXPERIENCE",
//     experienceTitle: "Professional experience",
//     experienceDescription:
//       "Experience in data analysis, scientific research, software development and IT infrastructure support.",
//     skillsLabel: "03 / SKILLS",
//     skillsTitle: "Technologies and tools",
//     projectsButton: "Explore portfolio",
//     projectsLabel: "02 / PORTFOLIO",
//     projectsTitle: "Projects, certifications and skills",
//     projectsDescription:
//       "Explore my projects, certifications and the technologies I use to build data-driven and software solutions.",
//     publicationsLabel: "03 / PUBLICATIONS",
//     publicationsTitle: "Scientific research and publications",
//     publicationsDescription:
//       "Contributions to scientific research integrating machine learning, computational chemistry and protein-ligand interaction analysis.",
//     contactLabel: "04 / CONTACT",
//     contactTitle: "Let's build something interesting.",
//     contactDescription:
//       "I am open to job opportunities, collaborations and projects related to technology, data and artificial intelligence.",
//     footer: "Designed and developed by Gabriel Lara.",
//   },
// };

// const skillGroups = [
//   {
//     category: "Programming & Data",
//     skills: ["Python", "SQL", "Pandas", "NumPy", "PostgreSQL"],
//   },
//   {
//     category: "Machine Learning & AI",
//     skills: [
//       "Scikit-learn",
//       "XGBoost",
//       "LightGBM",
//       "PyTorch",
//       "Deep Learning",
//     ],
//   },
//   {
//     category: "Development",
//     skills: ["Next.js", "React", "TypeScript", "FastAPI", "Git"],
//   },
// ];

const skillGroups = [
  {
    number: "01",
    category: {
      es: "Programación y datos",
      en: "Programming & Data",
    },
    description: {
      es: "Procesamiento, consulta, análisis y gestión de datos.",
      en: "Data processing, querying, analysis and management.",
    },
    skills: [
      { name: "Python", icon: SiPython },
      { name: "SQL", abbreviation: "SQL" },
      { name: "Pandas", icon: SiPandas },
      { name: "NumPy", icon: SiNumpy },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
      { name: "Power BI", abbreviation: "BI" },
      { name: "Excel", abbreviation: "XL" },
    ],
  },
  {
    number: "02",
    category: {
      es: "Machine Learning e IA",
      en: "Machine Learning & AI",
    },
    description: {
      es: "Modelado predictivo, aprendizaje automático y análisis inteligente.",
      en: "Predictive modeling, machine learning and intelligent analysis.",
    },
    skills: [
      { name: "Scikit-learn", icon: SiScikitlearn },
      { name: "XGBoost", abbreviation: "XG" },
      { name: "LightGBM", abbreviation: "LGB" },
      { name: "PyTorch", icon: SiPytorch },
      { name: "Deep Learning", abbreviation: "DL" },
    ],
  },
  {
    number: "03",
    category: {
      es: "Desarrollo de software",
      en: "Software Development",
    },
    description: {
      es: "Desarrollo web, aplicaciones y herramientas de backend.",
      en: "Web development, applications and backend technologies.",
    },
    skills: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "FastAPI", icon: SiFastapi },
      { name: "Git", icon: SiGit },
    ],
  },
];


// const projects = [
//   {
//     number: "01",
//     category: "Scientific Machine Learning",
//     title: "MolPAI – Molecular Affinity Prediction",
//     image: "/images/projects/molpai.png",
//     description: {
//       es: "Plataforma web de aprendizaje automático orientada a predecir la afinidad de interacción entre proteínas odorantes y compuestos orgánicos volátiles, apoyando la investigación y el descubrimiento de semioquímicos.",
//       en: "Machine learning web platform designed to predict binding affinity between odorant-binding proteins and volatile organic compounds, supporting research and semiochemical discovery.",
//     },
//     technologies: ["Python", "XGBoost", "LightGBM", "FastAPI", "PostgreSQL"],
//     demoUrl: "https://molpai-ki-prediction.up.railway.app/",
//     githubUrl: "",
//   },
//   {
//     number: "02",
//     category: "Data Science & Customer Analytics",
//     title: "Customer Intelligence",
//     image: "/images/projects/customer-intelligence.png",
//     description: {
//       es: "Plataforma de inteligencia de clientes que integra segmentación RFM, clustering K-Means, análisis de cohortes, Customer Lifetime Value (CLV) y análisis de Churn.",
//       en: "Customer intelligence platform integrating RFM segmentation, K-Means clustering, cohort analysis, Customer Lifetime Value (CLV) and Churn analysis.",
//     },
//     technologies: ["Python", "Machine Learning", "RFM", "K-Means", "Next.js"],
//     demoUrl: "https://customer-intelligence-sigma.vercel.app/",
//     githubUrl: "https://github.com/Glarah453/customer-intelligence",
//   },
//   {
//     number: "03",
//     category: "Full Stack Development",
//     title: "Acme – Financial Dashboard",
//     image: "/images/projects/acme-dashboard.png",
//     description: {
//       es: "Dashboard financiero desarrollado para visualizar información empresarial mediante indicadores y componentes de análisis de datos.",
//       en: "Financial dashboard developed to visualize business information through key indicators and data analysis components.",
//     },
//     technologies: ["Next.js 14", "TypeScript", "Tailwind CSS", "PostgreSQL"],
//     demoUrl:
//       "https://extreme-routes-1fudgqf7c-gabriel-laras-projects-3e146784.vercel.app/",
//     githubUrl: "https://github.com/Glarah453/extreme-routes",
//   },
// ];


const publications = [
  {
    number: "01",
    year: "2025",
    journal: "International Journal of Molecular Sciences",
    volume: "26(5), 2302",
    title:
      "Insight into the Relationships Between Chemical, Protein and Functional Variables in the PBP/GOBP Family in Moths Based on Machine Learning",
    contribution: {
      es: "Contribución al desarrollo de modelos de aprendizaje automático, análisis de datos químicos, optimización de hiperparámetros y visualización de resultados.",
      en: "Contributed to machine learning model development, chemical data analysis, hyperparameter optimization and results visualization.",
    },
    doi: "https://doi.org/10.3390/ijms26052302",
  },
  {
    number: "02",
    year: "2026",
    journal: "Computational Biology and Chemistry",
    volume: "120, Part 1, 108794",
    title:
      "Accelerating VOC-OBP interaction screening via machine learning and molecular docking: Towards semiochemicals discovery for moth pests",
    contribution: {
      es: "Contribución al análisis de datos, caracterización química, validación de resultados y procesamiento de información experimental.",
      en: "Contributed to data analysis, chemical characterization, results validation and experimental data processing.",
    },
    doi: "https://doi.org/10.1016/j.compbiolchem.2025.108794",
  },
];


// const experience = [
//   {
//     number: "01",
//     role: {
//       es: "Analista de Datos / Desarrollador Full Stack",
//       en: "Data Analyst / Full Stack Developer",
//     },
//     organization: "Proyecto Fondecyt Regular N°1240459",
//     institution: "Universidad de La Frontera",
//     period: "Nov 2025 – Sep 2026",
//     description: {
//       es: [
//         "Desarrollo y despliegue de una plataforma web de Machine Learning para predecir afinidades de interacción proteína-ligando (Ki), integrando modelos XGBoost y LightGBM.",
//         "Automatización de procesos de carga, validación y limpieza de datos científicos mediante Python y Excel, reduciendo procesos de hasta 3 días a aproximadamente 1 hora.",
//         "Desarrollo de dashboards en Power BI para facilitar el análisis de resultados y reducir los tiempos de toma de decisiones de una semana a 1–2 días o menos.",
//         "Mantenimiento y optimización de bases de datos PostgreSQL y Oracle, junto con documentación técnica y manuales de usuario.",
//       ],
//       en: [
//         "Developed and deployed a Machine Learning web platform for predicting protein-ligand binding affinity (Ki), integrating XGBoost and LightGBM models.",
//         "Automated scientific data loading, validation and cleaning processes using Python and Excel, reducing workflows from up to 3 days to approximately 1 hour.",
//         "Developed Power BI dashboards to support results analysis and reduce decision-making time from one week to 1–2 days or less.",
//         "Maintained and optimized PostgreSQL and Oracle databases, while preparing technical documentation and user manuals.",
//       ],
//     },
//     technologies: [
//       "Python",
//       "XGBoost",
//       "LightGBM",
//       "PostgreSQL",
//       "Oracle SQL",
//       "Power BI",
//       "FastAPI",
//     ],
//   },
//   {
//     number: "02",
//     role: {
//       es: "Investigador Asistente",
//       en: "Research Assistant",
//     },
//     organization: "Proyecto Fondecyt Regular N°1240459",
//     institution: "Universidad Católica del Maule",
//     period: "Mar 2024 – Dic 2024",
//     description: {
//       es: [
//         "Depuración y validación de bases de datos químicas y estructurales 1D, 2D y 3D para investigaciones sobre interacciones entre proteínas odorantes y compuestos orgánicos volátiles.",
//         "Análisis de afinidades Ki e identificación de patrones mediante Python, Pandas, NumPy y Scikit-learn.",
//         "Preparación de visualizaciones y reportes para apoyar el análisis de resultados y publicaciones científicas.",
//       ],
//       en: [
//         "Cleaned and validated 1D, 2D and 3D chemical and structural datasets for research on odorant-binding protein and volatile organic compound interactions.",
//         "Analyzed Ki affinities and identified patterns using Python, Pandas, NumPy and Scikit-learn.",
//         "Prepared visualizations and reports to support results analysis and scientific publications.",
//       ],
//     },
//     technologies: [
//       "Python",
//       "Pandas",
//       "NumPy",
//       "Scikit-learn",
//       "SQL",
//       "Data Analysis",
//     ],
//   },
//   {
//     number: "03",
//     role: {
//       es: "Practicante de Infraestructura TI",
//       en: "IT Infrastructure Intern",
//     },
//     organization: "Práctica profesional",
//     institution: "Universidad Católica del Maule",
//     period: "Dic 2023 – Abr 2024",
//     description: {
//       es: [
//         "Monitoreo de infraestructura y servicios tecnológicos mediante Zabbix y Nagios.",
//         "Mejora en la detección y notificación de incidentes, pasando de revisiones manuales de aproximadamente una hora a notificaciones inmediatas mediante Microsoft Teams.",
//         "Apoyo en administración de Windows Server y Active Directory.",
//       ],
//       en: [
//         "Monitored IT infrastructure and services using Zabbix and Nagios.",
//         "Improved incident detection and notification, moving from manual checks taking approximately one hour to immediate Microsoft Teams notifications.",
//         "Supported Windows Server and Active Directory administration.",
//       ],
//     },
//     technologies: [
//       "Zabbix",
//       "Nagios",
//       "GLP",
//       "AWS",
//       "Windows Server",
//       "Active Directory",
//       "Microsoft Teams",
//     ],
//   },
// ];


const certificates = [
  {
    number: "01",
    name: "Curso completo de Machine Learning Data Science en Python",
    image: "/images/certificates/Certificado Curso completo de Machine Learning Data Science en Python.png",
  },
  {
    number: "02",
    name: "Curso completo de Inteligencia Artificial con Python",
    image: "/images/certificates/Curso completo de Inteligencia Artificial con Python.png",
  },
  {
    number: "03",
    name: "Aprende Javascript ES9, HTML, CSS3 y NodeJS desde cero",
    image: "/images/certificates/Certificado Aprende Javascript ES9, HTML, CSS3 y NodeJS desde cero.png",
  },
  {
    number: "04",
    name: "Python sin fronteras HTML, CSS, Flask y MySQL",
    image: "/images/certificates/Certificado Python sin fronteras HTML, CSS, Flask y MySQL.png",
  },
  // {
  //   number: "05",
  //   image: "/images/certificates/certificado-5.png",
  // },
];


export default function PortfolioHome({
  currentYear,
}: PortfolioHomeProps) {
  const [language, setLanguage] = useState<Language>("es");
  const [menuOpen, setMenuOpen] = useState(false);
  const [portfolioTab, setPortfolioTab] = useState<PortfolioTab>("projects");

  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllCertificates, setShowAllCertificates] = useState(false);

  const [selectedCertificate, setSelectedCertificate] =
    useState<(typeof certificates)[number] | null>(null);

  const t = content[language];
  const shouldReduceMotion = useReducedMotion();




  const heroTransition = {
    duration: shouldReduceMotion ? 0 : 0.7,
    ease: "easeOut" as const,
  };

  const hoverTransition = {
    duration: shouldReduceMotion ? 0 : 0.25,
    ease: "easeOut" as const,
  };


  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });

  const [contactErrors, setContactErrors] = useState<
    Record<string, string>
  >({});

  const [contactStatus, setContactStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");



  const handleContactSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const errors: Record<string, string> = {};

    if (contactForm.name.trim().length < 2) {
      errors.name =
        language === "es"
          ? "Ingresa un nombre válido."
          : "Enter a valid name.";
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email.trim())
    ) {
      errors.email =
        language === "es"
          ? "Ingresa un correo válido."
          : "Enter a valid email.";
    }

    if (contactForm.subject.trim().length < 3) {
      errors.subject =
        language === "es"
          ? "El asunto debe tener al menos 3 caracteres."
          : "Subject must contain at least 3 characters.";
    }

    if (contactForm.message.trim().length < 10) {
      errors.message =
        language === "es"
          ? "El mensaje debe tener al menos 10 caracteres."
          : "Message must contain at least 10 characters.";
    }

    if (contactForm.message.length > 5000) {
      errors.message =
        language === "es"
          ? "El mensaje no puede superar los 5000 caracteres."
          : "Message cannot exceed 5000 characters.";
    }

    setContactErrors(errors);

    if (Object.keys(errors).length > 0) {
      setContactStatus("idle");
      return;
    }

    setContactStatus("loading");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...contactForm,
          name: contactForm.name.trim(),
          email: contactForm.email.trim(),
          subject: contactForm.subject.trim(),
          message: contactForm.message.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        if (data.errors) {
          const serverErrors: Record<string, string> = {};

          Object.entries(data.errors).forEach(([key, value]) => {
            if (Array.isArray(value) && value[0]) {
              serverErrors[key] = String(value[0]);
            }
          });

          setContactErrors(serverErrors);
        }

        throw new Error(data.message || "Request failed");
      }

      setContactForm({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      });

      setContactErrors({});
      setContactStatus("success");
    } catch (error) {
      console.error("Contact form error:", error);
      setContactStatus("error");
    }
  };
  

  useEffect(() => {
    const restoreScroll = () => {
      const hash = window.location.hash;

      if (!hash) return;

      const targetId = decodeURIComponent(hash.slice(1));

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({
            behavior: "auto",
            block: "start",
          });
        });
      });
    };

    restoreScroll();

    window.addEventListener("popstate", restoreScroll);
    window.addEventListener("pageshow", restoreScroll);

    return () => {
      window.removeEventListener("popstate", restoreScroll);
      window.removeEventListener("pageshow", restoreScroll);
    };
  }, []);


  // useEffect(() => {
  //   const restorePortfolio = () => {
  //     if (sessionStorage.getItem("portfolio-return") !== "true") {
  //       return;
  //     }
  //
  //     sessionStorage.removeItem("portfolio-return");
  //
  //     requestAnimationFrame(() => {
  //       requestAnimationFrame(() => {
  //         document.getElementById("portfolio")?.scrollIntoView({
  //           behavior: "auto",
  //           block: "start",
  //         });
  //       });
  //     });
  //   };
  //
  //   window.addEventListener("popstate", restorePortfolio);
  //   window.addEventListener("pageshow", restorePortfolio);
  //
  //   return () => {
  //     window.removeEventListener("popstate", restorePortfolio);
  //     window.removeEventListener("pageshow", restorePortfolio);
  //   };
  // }, []);




  
  return (
    <main className="min-h-screen overflow-hidden bg-background">
      <WelcomeScreen language={language} />

      {/* Navigation */}
      <motion.header
        initial={shouldReduceMotion ? false : { opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.6, ease: "easeOut" }}
        className="fixed top-0 z-50 w-full border-b border-white/[0.06] bg-background/85 backdrop-blur-xl"
      >
      {/* <header className="fixed top-0 z-50 w-full border-b border-white/[0.06] bg-background/85 backdrop-blur-xl"> */}
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
          <a href="#home" className="text-2xl font-bold tracking-tight">
            GL<span className="text-accent-highlight">.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {t.navigation.map((item) => (
              <motion.a
                key={item.href}
                href={item.href}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                transition={hoverTransition}
                className="text-sm text-muted transition-colors hover:text-white"
              >
                {item.label}
              </motion.a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <motion.button
              onClick={() =>
                setLanguage(language === "es" ? "en" : "es")
              }
              className="rounded-lg border border-border px-3 py-2 text-xs font-semibold transition-colors hover:border-accent-highlight"
              aria-label="Change language"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              transition={hoverTransition}
            >
              {language === "es" ? "ES / EN" : "EN / ES"}
            </motion.button>

            <motion.button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-2xl text-white md:hidden"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
              transition={hoverTransition}
            >
              {menuOpen ? "×" : "☰"}
            </motion.button>
          </div>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
              className="overflow-hidden border-t border-border bg-background px-6 py-5 md:hidden"
            >
              <div className="mx-auto flex max-w-7xl flex-col gap-5">
                {t.navigation.map((item) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={(event) => {
                      event.preventDefault();

                      setMenuOpen(false);

                      window.setTimeout(() => {
                        const target = document.querySelector(item.href);

                        if (target) {
                          target.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });

                          window.history.pushState(null, "", item.href);
                        }
                      }, 100);
                    }}
                    whileHover={shouldReduceMotion ? undefined : { x: 5 }}
                    transition={hoverTransition}
                    // className="text-sm text-muted hover:text-white"
                    className="block py-2 text-sm text-muted hover:text-white"
                  >
                    {item.label}
                  </motion.a>
                ))}
              </div>
            </motion.div>
            )}
          </AnimatePresence>
      {/* </header> */}
      </motion.header>

      {/* Hero */}
      <section
        id="home"
        className="hero-glow portfolio-grid relative flex min-h-screen items-center px-5 pt-20 lg:px-10 lg:pt-24"
      >
        {/* <div className="mx-auto grid w-full max-w-7xl items-center gap-16 py-24 lg:grid-cols-[1.4fr_0.6fr]"> */}
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 py-16 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16 lg:py-24">
          {/* <div> */}
          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: shouldReduceMotion ? 0 : 0.13,
                },
              },
            }}
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={heroTransition}
              className="mb-4 lg:mb-8 inline-flex items-center gap-3 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 lg:px-4 lg:py-2"
            >
            {/* <div className="mb-4 lg:mb-8 inline-flex items-center gap-3 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 lg:px-4 lg:py-2"> */}
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent-highlight" />
              <span className="text-[10px] lg:text-xs font-medium tracking-wide text-rose-200">
                {t.availability}
              </span>
            {/* </div> */}
            </motion.div>


            <motion.p 
              variants={{
                hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={heroTransition}
              className="mb-2 text-sm lg:mb-3 lg:text-lg text-muted"
            >
              {t.greeting}
            </motion.p>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={heroTransition}
              className="max-w-4xl text-3xl font-bold tracking-tight sm:text-5xl lg:text-7xl"
            >
              Gabriel Lara
              <span className="text-gradient block">
                Hormazábal.
              </span>
            </motion.h1>

            <motion.h2
              variants={{
                hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={heroTransition}
              className="mt-5 text-base font-semibold leading-relaxed text-white sm:text-xl lg:mt-8 lg:text-2xl"
            >
              {t.role}
            </motion.h2>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={heroTransition}
              className="mt-2 text-xs tracking-wide text-accent-highlight lg:text-sm"
            >
              {t.secondaryRole}
            </motion.p>

            <motion.p 
              variants={{
                hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={heroTransition}
              className="mt-4 max-w-2xl text-sm leading-6 text-muted lg:mt-7 lg:text-base lg:leading-8"
            >
              {t.description}
            </motion.p>

            <motion.div
              variants={{
                hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 15 },
                visible: { opacity: 1, y: 0 },
              }}
              transition={heroTransition}
              className="mt-6 flex flex-wrap gap-3 lg:mt-10 lg:gap-4"
            >
{/* <div className="mt-6 flex flex-wrap gap-3 lg:mt-10 lg:gap-4"> */}
              <motion.a
                href="#portfolio"
                whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.03 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                transition={hoverTransition}
                className="rounded-lg bg-accent px-6 py-3.5 text-xs lg:text-sm font-semibold text-white transition-all hover:bg-accent-highlight hover:shadow-lg hover:shadow-accent/20"
              >
                {t.projectsButton} ↗
              </motion.a>

              <motion.a
                href="#contact"
                whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.03 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                transition={hoverTransition}
                className="rounded-lg border border-border px-6 py-3.5 text-xs lg:text-sm font-semibold text-white transition-colors hover:border-accent-highlight hover:bg-surface"
              >
                {t.contactButton}
              </motion.a>
            {/* </div> */}
            </motion.div>
          {/* </div> */}
          </motion.div>

          <div className="relative flex justify-center lg:justify-center">
            <div className="absolute inset-0 rounded-full bg-accent/10 blur-3xl" />

            {/* <div className="relative flex h-72 w-72 items-center justify-center rounded-full border border-accent/30 bg-gradient-to-br from-surface-elevated to-background shadow-2xl shadow-accent/10"> */}
            {/*   <div className="absolute inset-5 rounded-full border border-white/[0.06]" /> */}
            {/*   <div className="text-center"> */}
            {/*     <span className="text-8xl font-bold tracking-tighter text-gradient"> */}
            {/*       GL. */}
            {/*     </span> */}
            {/*     <p className="mt-3 text-xs uppercase tracking-[0.3em] text-muted"> */}
            {/*       Data & Technology */}
            {/*     </p> */}
            {/*   </div> */}
            {/* </div> */}

            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, scale: 0.92, y: 20 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              whileHover={
                shouldReduceMotion
                  ? undefined
                  : {
                      scale: 1.13,
                      y: -8,
                      rotate: 2.5,
                      filter: "drop-shadow(0px 0px 30px rgba(159, 18, 57, 0.45))",
                    }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.35,
                ease: "easeOut",
              }}
              className="relative flex items-center justify-center w-full min-w-0 shrink-0 overflow-visible"
            >
              <img
                src="/images/hero/hero-animation.gif"
                alt="Animación tecnológica del portafolio"
                width={582}
                height={582}
                className="block !w-[280px] !h-[280px] min-[400px]:!w-[356px] min-[400px]:!h-[356px] md:!w-[582px] md:!h-[582px] max-w-none object-contain"
              />

              <div className="absolute bottom-[5%] right-[5%] z-10">
                <div className="flex items-center justify-center w-14 h-14 rounded-xl border border-[#9F1239]/40 bg-[#121014]/90 backdrop-blur-md shadow-lg shadow-[#9F1239]/20">
                  <span className="text-xl font-bold tracking-tighter text-[#F4F0F1]">
                    GL.
                  </span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-muted md:block">
          Scroll to explore ↓
        </div>
      </section>

      {/* About */}
      {/* <section */}
      {/*   id="about" */}
      {/*   className="border-t border-border px-5 py-16 lg:px-10 lg:py-28" */}
      {/* > */}
      {/*   <Reveal> */}
      {/*     <div className="mx-auto max-w-7xl"> */}
      {/*       <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] lg:mb-5 lg:text-xs lg:tracking-[0.25em] text-accent-highlight"> */}
      {/*         {t.aboutLabel} */}
      {/*       </p> */}
      {/**/}
      {/*       <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-20"> */}
      {/*         <div> */}
      {/*           <h2 className="max-w-xl text-2xl font-bold leading-tight sm:text-3xl lg:text-5xl"> */}
      {/*             {t.aboutTitle} */}
      {/*           </h2> */}
      {/**/}
      {/*           <p className="mt-5 text-sm leading-7 text-muted lg:mt-7 lg:text-base lg:leading-9"> */}
      {/*             {t.aboutDescription} */}
      {/*           </p> */}
      {/**/}
      {/*           <a */}
      {/*             href="/files/cv-gabriel-lara-es.pdf" */}
      {/*             download */}
      {/*             className="mt-9 inline-flex items-center gap-3 rounded-lg bg-accent px-5 py-3 text-xs lg:px-6 lg:py-3.5 lg:text-sm font-semibold text-white transition-all hover:bg-accent-highlight hover:shadow-lg hover:shadow-accent/20" */}
      {/*           > */}
      {/*             <span>{t.cvButton}</span> */}
      {/*             <span>↓</span> */}
      {/*           </a> */}
      {/*         </div> */}
      {/**/}
      {/*         <div className="flex flex-col justify-center gap-4"> */}
      {/*           {t.aboutHighlights.map((highlight, index) => ( */}
      {/*             <div */}
      {/*               key={highlight} */}
      {/*               className="flex items-center gap-5 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent/60" */}
      {/*             > */}
      {/*               <span className="text-sm font-bold text-accent-highlight"> */}
      {/*                 0{index + 1} */}
      {/*               </span> */}
      {/**/}
      {/*               <p className="text-xs font-medium text-white lg:text-sm"> */}
      {/*                 {highlight} */}
      {/*               </p> */}
      {/*             </div> */}
      {/*           ))} */}
      {/*         </div> */}
      {/*       </div> */}
      {/*     </div> */}
      {/*   </Reveal> */}
      {/* </section> */}

      {/* About */}
      <section
        id="about"
        className="md:scroll-mt-24 border-t border-border px-5 py-16 lg:px-10 lg:py-28"
      >
        {/* <Reveal> */}
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-accent-highlight lg:mb-5 lg:text-xs lg:tracking-[0.25em]">
            {t.aboutLabel}
          </p>

          {/* About content + profile */}
          <div className="grid items-center gap-10 md:grid-cols-[1fr_auto] lg:gap-16">
            <Reveal>
              {/* Description */}
              <div>
                <h2 className="max-w-xl text-2xl font-bold leading-tight sm:text-3xl lg:text-5xl">
                  {t.aboutTitle}
                </h2>

                <p className="mt-5 text-sm leading-7 text-muted lg:mt-7 lg:text-base lg:leading-9">
                  {t.aboutDescription}
                </p>

                <a
                  href="/files/cv-gabriel-lara-es.pdf"
                  download
                  className="mt-7 inline-flex items-center gap-3 rounded-lg bg-accent px-5 py-3 text-xs font-semibold text-white transition-all hover:bg-accent-highlight hover:shadow-lg hover:shadow-accent/20 lg:mt-9 lg:px-6 lg:py-3.5 lg:text-sm"
                >
                  <span>{t.cvButton}</span>
                  <span>↓</span>
                </a>
              </div>
            </Reveal>

            {/* Profile image + highlights */}
            <Reveal>
              <div className="flex flex-col items-center gap-6">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-accent/25 blur-3xl" />

                  <motion.div
                    whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
                    transition={hoverTransition}
                    className="relative h-48 w-48 overflow-hidden rounded-full border border-accent/40 shadow-xl shadow-accent/20 sm:h-56 sm:w-56 lg:h-64 lg:w-64"
                  >
                  {/* <div className="relative h-48 w-48 overflow-hidden rounded-full border border-accent/40 shadow-xl shadow-accent/20 sm:h-56 sm:w-56 lg:h-64 lg:w-64"> */}
                    <Image
                      src="/images/perfil/logo-perfil.jpg"
                      alt={
                        language === "es"
                          ? "Fotografía de Gabriel Lara"
                          : "Portrait of Gabriel Lara"
                      }
                      fill
                      sizes="(max-width: 640px) 192px, (max-width: 1024px) 224px, 256px"
                      className="object-cover"
                    />
                  {/* </div> */}
                  </motion.div>
                </div>

                <div className="grid w-full max-w-sm gap-3">
                  {t.aboutHighlights.map((highlight, index) => (
                    <div
                      key={highlight}
                      className="flex items-center gap-4 rounded-xl border border-border bg-surface px-4 py-3 transition-colors hover:border-accent/60"
                    >
                      <span className="text-xs font-bold text-accent-highlight">
                        0{index + 1}
                      </span>

                      <p className="text-xs font-medium text-white lg:text-sm">
                        {highlight}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Statistics */}
          <RevealGroup className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-16">
          {/* <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-16"> */}
            {/* Projects */}
            <RevealItem>
              <motion.a
                href="#portfolio"
                onClick={() => setPortfolioTab("projects")}
                whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.02 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={hoverTransition}
                className="block w-full group rounded-xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-surface-elevated sm:p-6"
                // className="group rounded-xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-surface-elevated sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 text-lg text-accent-highlight">
                    &lt;/&gt;
                  </div>

                  <span className="text-3xl font-bold text-white">
                    {projects.length}
                  </span>
                </div>

                <p className="mt-5 text-[10px] font-semibold uppercase tracking-wider text-muted lg:text-xs">
                  {language === "es" ? "Proyectos realizados" : "Total projects"}
                </p>

                <div className="mt-2 flex items-center justify-between">
                  <p className="text-xs text-muted">
                    {language === "es"
                      ? "Soluciones desarrolladas"
                      : "Solutions developed"}
                  </p>
                  <span className="text-sm text-muted transition-colors group-hover:text-accent-highlight">
                    ↗
                  </span>
                </div>
              </motion.a>
            </RevealItem>

            {/* Certificates */}
            <RevealItem>
              <motion.a
                href="#portfolio"
                onClick={() => setPortfolioTab("certificates")}
                whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.02 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={hoverTransition}
                className="block w-full group rounded-xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-surface-elevated sm:p-6"
                // className="group rounded-xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-surface-elevated sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 text-lg text-accent-highlight">
                    ◇
                  </div>

                  <span className="text-3xl font-bold text-white">
                    {certificates.length}
                  </span>
                </div>

                <p className="mt-5 text-[10px] font-semibold uppercase tracking-wider text-muted lg:text-xs">
                  {language === "es" ? "Certificaciones" : "Certificates"}
                </p>

                <div className="mt-2 flex items-center justify-between">
                  <p className="text-xs text-muted">
                    {language === "es"
                      ? "Formación y aprendizaje"
                      : "Learning and development"}
                  </p>
                  <span className="text-sm text-muted transition-colors group-hover:text-accent-highlight">
                    ↗
                  </span>
                </div>
              </motion.a>
            </RevealItem>

            {/* Experience */}
            <RevealItem>
              <motion.a
                href="#portfolio"
                onClick={() => setPortfolioTab("projects")}
                whileHover={shouldReduceMotion ? undefined : { y: -5, scale: 1.02 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={hoverTransition}
                className="block w-full group rounded-xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-surface-elevated sm:p-6"
                // className="group rounded-xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-surface-elevated sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-accent/15 text-lg text-accent-highlight">
                    ◎
                  </div>

                  <span className="text-3xl font-bold text-white">
                    2+
                  </span>
                </div>

                <p className="mt-5 text-[10px] font-semibold uppercase tracking-wider text-muted lg:text-xs">
                  {language === "es" ? "Años de experiencia" : "Years of experience"}
                </p>

                <div className="mt-2 flex items-center justify-between">
                  <p className="text-xs text-muted">
                    {language === "es"
                      ? "Trayectoria profesional"
                      : "Professional journey"}
                  </p>
                  <span className="text-sm text-muted transition-colors group-hover:text-accent-highlight">
                    ↗
                  </span>
                </div>
              </motion.a>
            </RevealItem>
          {/* </div> */}
          </RevealGroup>
        </div>
        {/* </Reveal> */}
      </section>

      

      {/* Experience */}
      {/* <section */}
      {/*   id="experience" */}
      {/*   className="border-t border-border bg-surface/40 px-6 py-28 lg:px-10" */}
      {/* > */}
      {/*   <div className="mx-auto max-w-7xl"> */}
      {/*     <p className="mb-5 text-xs font-semibold tracking-[0.25em] text-accent-highlight"> */}
      {/*       {t.experienceLabel} */}
      {/*     </p> */}
      {/**/}
      {/*     <h2 className="text-4xl font-bold sm:text-5xl"> */}
      {/*       {t.experienceTitle} */}
      {/*     </h2> */}
      {/**/}
      {/*     <p className="mt-5 max-w-2xl leading-8 text-muted"> */}
      {/*       {t.experienceDescription} */}
      {/*     </p> */}
      {/**/}
      {/*     <div className="mt-14 space-y-6"> */}
      {/*       {experience.map((item) => ( */}
      {/*         <article */}
      {/*           key={item.number} */}
      {/*           className="rounded-xl border border-border bg-surface p-7 transition-colors duration-300 hover:border-accent/60 md:p-9" */}
      {/*         > */}
      {/*           <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start"> */}
      {/*             <div> */}
      {/*               <span className="text-sm font-semibold text-accent-highlight"> */}
      {/*                 {item.number} / EXPERIENCE */}
      {/*               </span> */}
      {/**/}
      {/*               <h3 className="mt-4 text-xl font-bold leading-relaxed sm:text-2xl"> */}
      {/*                 {item.role[language]} */}
      {/*               </h3> */}
      {/**/}
      {/*               <p className="mt-2 text-sm font-medium text-white"> */}
      {/*                 {item.organization} */}
      {/*               </p> */}
      {/**/}
      {/*               <p className="mt-1 text-sm text-muted"> */}
      {/*                 {item.institution} */}
      {/*               </p> */}
      {/*             </div> */}
      {/**/}
      {/*             <span className="w-fit shrink-0 rounded-md border border-border bg-background px-3 py-2 text-xs font-medium text-accent-highlight"> */}
      {/*               {item.period} */}
      {/*             </span> */}
      {/*           </div> */}
      {/**/}
      {/*           <ul className="mt-8 space-y-4"> */}
      {/*             {item.description[language].map((description, index) => ( */}
      {/*               <li */}
      {/*                 key={index} */}
      {/*                 className="flex gap-3 text-sm leading-7 text-muted" */}
      {/*               > */}
      {/*                 <span className="mt-1 text-accent-highlight">▹</span> */}
      {/*                 <span>{description}</span> */}
      {/*               </li> */}
      {/*             ))} */}
      {/*           </ul> */}
      {/**/}
      {/*           <div className="mt-8 flex flex-wrap gap-2"> */}
      {/*             {item.technologies.map((technology) => ( */}
      {/*               <span */}
      {/*                 key={technology} */}
      {/*                 className="rounded-md border border-border bg-background px-2.5 py-1.5 text-xs text-muted" */}
      {/*               > */}
      {/*                 {technology} */}
      {/*               </span> */}
      {/*             ))} */}
      {/*           </div> */}
      {/*         </article> */}
      {/*       ))} */}
      {/*     </div> */}
      {/*   </div> */}
      {/* </section> */}

      
      {/* Portfolio */}
      <section
        id="portfolio"
        className="md:scroll-mt-16 border-t border-border px-5 py-16 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <RevealGroup className="max-w-3xl">
            <RevealItem>
              <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] text-accent-highlight lg:mb-5 lg:text-xs lg:tracking-[0.25em]">
                {t.projectsLabel}
              </p>
            </RevealItem>

            <RevealItem>
              <h2 className="text-2xl font-bold sm:text-3xl lg:text-5xl">
                {t.projectsTitle}
              </h2>
            </RevealItem>

            <RevealItem>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-muted lg:mt-5 lg:text-base lg:leading-8">
                {t.projectsDescription}
              </p>
            </RevealItem>
          </RevealGroup>
          {/* <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] lg:mb-5 lg:text-xs lg:tracking-[0.25em] text-accent-highlight"> */}
          {/*   {t.projectsLabel} */}
          {/* </p> */}
          {/**/}
          {/* <h2 className="text-2xl font-bold sm:text-3xl lg:text-5xl"> */}
          {/*   {t.projectsTitle} */}
          {/* </h2> */}
          {/**/}
          {/* <p className="mt-4 max-w-2xl text-sm leading-6 text-muted lg:mt-5 lg:text-base lg:leading-8"> */}
          {/*   {t.projectsDescription} */}
          {/* </p> */}

          {/* Portfolio tabs */}
          <div className="mt-12 grid grid-cols-3 gap-2 rounded-xl border border-border bg-surface p-2">
            {[
              {
                id: "projects" as const,
                label: language === "es" ? "Proyectos" : "Projects",
                icon: "↗",
              },
              {
                id: "certificates" as const,
                label: language === "es" ? "Certificados" : "Certificates",
                icon: "◇",
              },
              {
                id: "skills" as const,
                label: "Tech Stack",
                icon: "⌘",
              },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setPortfolioTab(tab.id)}
                className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-lg px-1.5 py-2 text-[10px] font-semibold transition-all duration-300 sm:flex-row sm:gap-2 sm:text-xs lg:min-h-16 lg:px-2 lg:py-3 lg:text-sm ${
                  portfolioTab === tab.id
                    ? "bg-accent text-white shadow-lg shadow-accent/20 hover:bg-accent-highlight"
                    : "text-muted hover:bg-surface-elevated hover:text-white"
                }`}
                aria-pressed={portfolioTab === tab.id}
              >
                <span className="text-lg">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
          {/* <AnimatePresence mode="wait" initial={false}> */}
            {/* Projects */}
            {portfolioTab === "projects" && (
              <motion.div
                key="projects"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
                className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
              >
              {/* <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"> */}
                {projects.map((project, index) => (
                  // {/* <Reveal key={project.number} delay={index * 0.12} y={30}> */}
                  <Reveal
                    key={project.number}
                    delay={index * 0.10}
                    y={45}
                    scale={0.94}
                    spring
                    className={
                      showAllProjects
                        ? ""
                        : index >= 6
                          ? "hidden"
                          : index >= 3
                            ? "hidden md:block"
                            : ""
                    }
                  >
                    <motion.article
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : { y: -6, scale: 1.015 }
                      }
                      transition={hoverTransition}
                      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-surface transition-colors duration-300 hover:border-accent/60"
                    >
                      {/* Imagen */}
                      <div className="relative aspect-video overflow-hidden bg-background">
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-background/30 via-transparent to-transparent opacity-80" />
                      </div>

                      {/* Información */}
                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        <h3 className="text-lg font-bold leading-snug text-white transition-colors duration-300 group-hover:text-accent-highlight lg:text-xl">
                          {project.title}
                        </h3>

                        <p className="mt-3 line-clamp-2 min-h-[3rem] text-xs leading-6 text-muted sm:text-sm">
                          {project.description[language]}
                        </p>

                        {/* Botones */}
                        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-5">
                          {project.demoUrl ? (
                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-accent-highlight hover:shadow-lg hover:shadow-accent/20 active:scale-95"
                            >
                              Live Demo
                              <span>↗</span>
                            </a>
                          ) : (
                            <span className="rounded-lg border border-border px-4 py-2.5 text-xs text-muted">
                              {language === "es" ? "Investigación" : "Research"}
                            </span>
                          )}

                          <Link
                            href={`/projects/${project.slug}?lang=${language}`}
                            // onClick={() => {
                            //   sessionStorage.setItem("portfolio-return", "true");
                            // }}
                            className="group/details inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:border-accent-highlight hover:bg-accent/10"
                          >
                            {language === "es" ? "Detalles" : "Details"}
                            <span className="transition-transform duration-300 group-hover/details:translate-x-1">
                              →
                            </span>
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  </Reveal>
                ))}
                <div
                  className={`mt-10 text-center ${
                    projects.length > 3 ? "block" : "hidden"
                  } ${projects.length > 6 ? "md:block" : "md:hidden"}`}
                >
                  <motion.button
                    type="button"
                    onClick={() => setShowAllProjects((prev) => !prev)}
                    whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.03 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    transition={hoverTransition}
                    className="inline-flex items-center gap-3 rounded-lg border border-accent/40 bg-accent/10 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-accent-highlight hover:bg-accent/20 hover:shadow-lg hover:shadow-accent/10"
                  >
                    {showAllProjects
                      ? language === "es"
                        ? "Mostrar menos"
                        : "Show less"
                      : language === "es"
                        ? "Mostrar más proyectos"
                        : "Show more projects"}

                    <span className="transition-transform duration-300">
                      {showAllProjects ? "↑" : "↓"}
                    </span>
                  </motion.button>
                </div>
              {/* </div> */}
              </motion.div>
            )}

            {/* Certificates */}
            {portfolioTab === "certificates" && (
              <motion.div
                key="certificates"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
                className="mt-10 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
              {/* <div className="mt-10 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3"> */}
                {certificates.map((certificate, index) => (
                  // {/* <Reveal key={certificate.number} delay={index * 0.12} y={30}> */}
                  <Reveal
                    key={certificate.number}
                    delay={index * 0.10}
                    y={45}
                    scale={0.94}
                    spring
                    className={
                      showAllCertificates
                        ? ""
                        : index >= 6
                          ? "hidden"
                          : index >= 3
                            ? "hidden md:block"
                            : ""
                    }
                  >
                    <motion.button
                      // key={certificate.number}
                      type="button"
                      onClick={() => setSelectedCertificate(certificate)}
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : { y: -5, scale: 1.015 }
                      }
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                      transition={hoverTransition}
                      // className="group overflow-hidden rounded-xl border border-border bg-surface p-3 text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent/60"
                      className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-border bg-surface p-3 text-left transition-all duration-300 hover:-translate-y-1 hover:border-accent/60"
                    >
                      {/* <div className="relative aspect-[1.4/1] overflow-hidden rounded-lg bg-background"> */}
                      {/* <div className="relative aspect-[1.4/1] w-full shrink-0 overflow-hidden rounded-lg bg-background"> */}
                      <div className="relative h-52 w-full shrink-0 overflow-hidden rounded-lg bg-background sm:h-56 lg:h-60">
                        <Image
                          src={certificate.image}
                          alt={certificate.name}
                          fill
                          // sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          // className="object-contain transition-transform duration-500 group-hover:scale-105"
                          className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>

                      {/* <div className="flex items-center justify-between px-2 py-4"> */}
                      <div className="flex min-h-16 flex-1 items-center justify-between gap-2 px-2 py-4">
                        <span className="text-[11px] font-semibold text-muted lg:text-xs transition-colors group-hover:text-white">
                          {certificate.name}
                        </span>

                        <span className="text-sm text-accent-highlight">
                          ↗
                        </span>
                      </div>
                    </motion.button>
                  </Reveal>
                ))}
                <div
                  className={`mt-10 text-center ${
                    certificates.length > 3 ? "block" : "hidden"
                  } ${certificates.length > 6 ? "md:block" : "md:hidden"}`}
                >
                  <motion.button
                    type="button"
                    onClick={() => setShowAllCertificates((prev) => !prev)}
                    whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.03 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    transition={hoverTransition}
                    className="inline-flex items-center gap-3 rounded-lg border border-accent/40 bg-accent/10 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-accent-highlight hover:bg-accent/20 hover:shadow-lg hover:shadow-accent/10"
                  >
                    {showAllCertificates
                      ? language === "es"
                        ? "Mostrar menos"
                        : "Show less"
                      : language === "es"
                        ? "Mostrar más certificados"
                        : "Show more certificates"}

                    <span className="transition-transform duration-300">
                      {showAllCertificates ? "↑" : "↓"}
                    </span>
                  </motion.button>
                </div>
              {/* </div> */}
              </motion.div>
            )}

            {/* Tech Stack */}
            {portfolioTab === "skills" && (
              <motion.div
                key="skills"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
                className="mt-10 space-y-12"
              >
              {/* <div className="mt-10 space-y-12"> */}
                {skillGroups.map((group, index) => (
                  <Reveal
                    key={group.number}
                    delay={index * 0.10}
                    y={40}
                    scale={0.96}
                    spring
                  >
                  {/* <Reveal key={group.number} delay={index * 0.12} y={25}> */}
                    <div>
                    {/* <div key={group.number}> */}
                      <div className="mb-6 flex items-center gap-4">
                        <span className="text-sm font-semibold text-accent-highlight">
                          {group.number}
                        </span>

                        <h3 className="text-xl font-bold">
                          {group.category[language]}
                        </h3>

                        <div className="h-px flex-1 bg-border" />
                      </div>

                      <p className="mb-6 text-sm text-muted">
                        {group.description[language]}
                      </p>

                      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                        {group.skills.map((skill) => {
                          const Icon = skill.icon;

                          return (
                            <motion.div
                              key={skill.name}
                              whileHover={
                                shouldReduceMotion
                                  ? undefined
                                  : { y: -5, scale: 1.04 }
                              }
                              transition={hoverTransition}
                              className="group flex min-h-28 flex-col items-center justify-center gap-2 rounded-xl border border-border bg-surface p-3 lg:min-h-32 lg:gap-3 lg:p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:bg-surface-elevated"
                            >
                              <div className="flex h-12 w-12 items-center justify-center text-muted transition-colors group-hover:text-accent-highlight">
                                {Icon ? (
                                  <Icon size={38} />
                                ) : (
                                  <span className="text-base font-bold lg:text-xl tracking-tight">
                                    {skill.abbreviation}
                                  </span>
                                )}
                              </div>

                              <span className="text-center text-[11px] font-semibold text-muted lg:mb-6 lg:text-xs transition-colors group-hover:text-white">
                                {skill.name}
                              </span>
                            </motion.div>
                          );
                        })}
                      </div>
                    </div>
                  </Reveal>
                ))}
              {/* </div> */}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>


      {/* Publications */}
      <section
        id="publications"
        className="md:scroll-mt-4 border-t border-border bg-surface/40 px-5 py-16 lg:px-10 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <RevealGroup>
            <RevealItem>
              <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] lg:mb-5 lg:text-xs lg:tracking-[0.25em] text-accent-highlight">
                {t.publicationsLabel}
              </p>
            </RevealItem>

            <RevealItem>
              <h2 className="max-w-3xl text-2xl font-bold sm:text-3xl lg:text-5xl">
                {t.publicationsTitle}
              </h2>
            </RevealItem>

            <RevealItem>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-muted lg:mt-5 lg:text-base lg:leading-8">
                {t.publicationsDescription}
              </p>
            </RevealItem>
          </RevealGroup>
          {/* <p className="mb-4 text-[10px] font-semibold tracking-[0.2em] lg:mb-5 lg:text-xs lg:tracking-[0.25em] text-accent-highlight"> */}
          {/*   {t.publicationsLabel} */}
          {/* </p> */}
          {/**/}
          {/* <h2 className="max-w-3xl text-2xl font-bold sm:text-3xl lg:text-5xl"> */}
          {/*   {t.publicationsTitle} */}
          {/* </h2> */}
          {/**/}
          {/* <p className="mt-4 max-w-2xl text-sm leading-6 text-muted lg:mt-5 lg:text-base lg:leading-8"> */}
          {/*   {t.publicationsDescription} */}
          {/* </p> */}

          <div className="mt-14 space-y-5">
            {publications.map((publication, index) => (
              <Reveal
                key={publication.number}
                delay={index * 0.12}
                y={45}
                scale={0.96}
                spring
              >
              {/* <Reveal key={publication.number} delay={index * 0.15} y={30}> */}
                <motion.article
                  // key={publication.number}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { y: -4 }
                  }
                  transition={hoverTransition}
                  className="group rounded-xl border border-border bg-surface p-4 transition-all duration-300 hover:border-accent/60 md:p-9"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-accent-highlight">
                      PUBLICATION {publication.number}
                    </span>

                    <span className="rounded-md border border-border bg-background px-3 py-1.5 text-xs font-semibold text-muted">
                      {publication.year}
                    </span>
                  </div>

                  <h3 className="mt-5 max-w-5xl text-base font-bold leading-relaxed transition-colors group-hover:text-rose-200 md:mt-7 md:text-2xl">
                    {publication.title}
                  </h3>

                  <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-muted lg:text-sm">
                    <span className="font-medium text-white">
                      {publication.journal}
                    </span>
                    <span className="text-accent-highlight">·</span>
                    <span>{publication.volume}</span>
                  </div>

                  <div className="mt-7 border-l-2 border-accent pl-5">
                    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-accent-highlight">
                      {language === "es"
                        ? "Mi contribución"
                        : "My contribution"}
                    </p>

                    <p className="max-w-4xl text-xs leading-6 text-muted lg:text-sm lg:leading-7">
                      {publication.contribution[language]}
                    </p>
                  </div>

                  <a
                    href={publication.doi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center gap-2 text-xs font-semibold lg:text-sm text-rose-200 transition-colors hover:text-accent-highlight"
                  >
                    View publication <span>↗</span>
                  </a>
                </motion.article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="md:scroll-mt-4 hero-glow border-t border-border px-5 py-16 lg:px-10 lg:py-28"
      >
        <Reveal>
          <div className="mx-auto max-w-7xl">
            <p className="mb-5 text-xs font-semibold tracking-[0.25em] text-accent-highlight">
              {t.contactLabel}
            </p>

            <h2 className="max-w-3xl text-2xl font-bold leading-tight sm:text-3xl lg:text-6xl">
              {t.contactTitle}
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-6 text-muted lg:mt-7 lg:text-base lg:leading-8">
              {t.contactDescription}
            </p>
          </div>
          <form
            onSubmit={handleContactSubmit}
            noValidate
            className="relative mx-auto mt-12 w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8 lg:p-10"
          >
            {/* Decoración de fondo */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-rose-900/15 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-rose-950/20 blur-[100px]" />

            <div className="relative space-y-7">
              <div className="mb-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-highlight">
                  {language === "es" ? "Hablemos" : "Let's talk"}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                  {language === "es"
                    ? "Envíame un mensaje"
                    : "Send me a message"}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {language === "es"
                    ? "Completa el formulario y me pondré en contacto contigo."
                    : "Fill out the form and I'll get back to you."}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Nombre */}
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="text-sm font-medium text-white/80">
                    {language === "es" ? "Nombre" : "Name"}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    maxLength={100}
                    required
                    value={contactForm.name}
                    onChange={(e) => {
                      setContactForm((prev) => ({ ...prev, name: e.target.value }));
                      setContactErrors((prev) => ({ ...prev, name: "" }));
                      setContactStatus("idle");
                    }}
                    placeholder={language === "es" ? "Tu nombre" : "Your name"}
                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-muted/50 hover:border-white/20 focus:border-rose-700/70 focus:bg-rose-950/10 focus:ring-2 focus:ring-rose-900/20"
                  />
                  {contactErrors.name && (
                    <p className="text-xs text-red-400">{contactErrors.name}</p>
                  )}
                </div>

                {/* Correo */}
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="text-sm font-medium text-white/80">
                    {language === "es" ? "Correo electrónico" : "Email"}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    maxLength={254}
                    required
                    value={contactForm.email}
                    onChange={(e) => {
                      setContactForm((prev) => ({ ...prev, email: e.target.value }));
                      setContactErrors((prev) => ({ ...prev, email: "" }));
                      setContactStatus("idle");
                    }}
                    placeholder="correo@ejemplo.com"
                    className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-muted/50 hover:border-white/20 focus:border-rose-700/70 focus:bg-rose-950/10 focus:ring-2 focus:ring-rose-900/20"
                  />
                  {contactErrors.email && (
                    <p className="text-xs text-red-400">{contactErrors.email}</p>
                  )}
                </div>
              </div>

              {/* Asunto */}
              <div className="space-y-2">
                <label htmlFor="contact-subject" className="text-sm font-medium text-white/80">
                  {language === "es" ? "Asunto" : "Subject"}
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  maxLength={150}
                  required
                  value={contactForm.subject}
                  onChange={(e) => {
                    setContactForm((prev) => ({ ...prev, subject: e.target.value }));
                    setContactErrors((prev) => ({ ...prev, subject: "" }));
                    setContactStatus("idle");
                  }}
                  placeholder={
                    language === "es"
                      ? "¿Sobre qué quieres hablar?"
                      : "What would you like to discuss?"
                  }
                  className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm text-white outline-none transition-all duration-300 placeholder:text-muted/50 hover:border-white/20 focus:border-rose-700/70 focus:bg-rose-950/10 focus:ring-2 focus:ring-rose-900/20"
                />
                {contactErrors.subject && (
                  <p className="text-xs text-red-400">{contactErrors.subject}</p>
                )}
              </div>

              {/* Mensaje */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <label htmlFor="contact-message" className="text-sm font-medium text-white/80">
                    {language === "es" ? "Mensaje" : "Message"}
                  </label>
                  <span className="text-xs tabular-nums text-muted">
                    {contactForm.message.length}/5000
                  </span>
                </div>
                <textarea
                  id="contact-message"
                  rows={6}
                  maxLength={5000}
                  required
                  value={contactForm.message}
                  onChange={(e) => {
                    setContactForm((prev) => ({ ...prev, message: e.target.value }));
                    setContactErrors((prev) => ({ ...prev, message: "" }));
                    setContactStatus("idle");
                  }}
                  placeholder={
                    language === "es"
                      ? "Escribe tu mensaje..."
                      : "Write your message..."
                  }
                  className="w-full resize-y rounded-xl border border-white/10 bg-black/20 px-4 py-3.5 text-sm leading-6 text-white outline-none transition-all duration-300 placeholder:text-muted/50 hover:border-white/20 focus:border-rose-700/70 focus:bg-rose-950/10 focus:ring-2 focus:ring-rose-900/20"
                />
                {contactErrors.message && (
                  <p className="text-xs text-red-400">{contactErrors.message}</p>
                )}
              </div>

              {/* Honeypot */}
              <div
                className="absolute -left-[9999px] h-px w-px overflow-hidden"
                aria-hidden="true"
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={contactForm.website}
                  onChange={(e) =>
                    setContactForm((prev) => ({ ...prev, website: e.target.value }))
                  }
                />
              </div>

              {/* Resultado */}
              {contactStatus === "success" && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400"
                >
                  {language === "es"
                    ? "¡Mensaje enviado correctamente! Gracias por contactarme."
                    : "Message sent successfully! Thank you for contacting me."}
                </div>
              )}

              {contactStatus === "error" && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400"
                >
                  {language === "es"
                    ? "No pudimos procesar tu mensaje. Inténtalo nuevamente."
                    : "We couldn't process your message. Please try again."}
                </div>
              )}

              {/* Botón */}
              <div className="flex flex-col items-start gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-5 text-muted">
                  {language === "es"
                    ? "Responderé a tu mensaje lo antes posible."
                    : "I'll respond to your message as soon as possible."}
                </p>

                <button
                  type="submit"
                  disabled={contactStatus === "loading"}
                  className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-rose-900 to-rose-700 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-rose-950/30 transition-all duration-300 hover:-translate-y-1 hover:from-rose-800 hover:to-rose-600 hover:shadow-xl hover:shadow-rose-900/30 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {contactStatus === "loading" ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      {language === "es" ? "Enviando..." : "Sending..."}
                    </>
                  ) : (
                    <>
                      {language === "es" ? "Enviar mensaje" : "Send message"}
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-xs text-muted sm:flex-row">
          {/* <span>© {new Date().getFullYear()} Gabriel Lara Hormazábal.</span> */}
          <span>© {currentYear} Gabriel Lara Hormazábal.</span>
          <span>{t.footer}</span>
        </div>
      </footer>
      {/* Certificate Modal */}
      {selectedCertificate && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelectedCertificate(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedCertificate.name}
            className="relative w-full max-w-5xl rounded-xl border border-border bg-surface p-3 shadow-2xl sm:p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCertificate(null)}
              aria-label={language === "es" ? "Cerrar certificado" : "Close certificate"}
              className="absolute -right-2 -top-2 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface-elevated text-xl text-white transition-colors hover:border-accent-highlight hover:bg-accent"
            >
              ×
            </button>

            <div className="relative flex max-h-[85vh] min-h-[250px] items-center justify-center">
              <Image
                src={selectedCertificate.image}
                alt={selectedCertificate.name}
                width={1600}
                height={1100}
                className="max-h-[85vh] w-full rounded-lg object-contain"
                sizes="95vw"
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
