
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




export const skillGroups = [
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
      { name: "SQL", icon: "SQL" },
      { name: "Pandas", icon: SiPandas },
      { name: "NumPy", icon: SiNumpy },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
      { name: "Power BI", icon: "BI" },
      { name: "Excel", icon: "XL" },
      // { name: "Python", icon: SiPython },
      // { name: "SQL", abbreviation: "SQL" },
      // { name: "Pandas", icon: SiPandas },
      // { name: "NumPy", icon: SiNumpy },
      // { name: "PostgreSQL", icon: SiPostgresql },
      // { name: "MySQL", icon: SiMysql },
      // { name: "Power BI", abbreviation: "BI" },
      // { name: "Excel", abbreviation: "XL" },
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
      { name: "XGBoost", icon: "XG" },
      { name: "LightGBM", icon: "LGB" },
      { name: "PyTorch", icon: SiPytorch },
      { name: "Deep Learning", icon: "DL" },
      // { name: "Scikit-learn", icon: SiScikitlearn },
      // { name: "XGBoost", abbreviation: "XG" },
      // { name: "LightGBM", abbreviation: "LGB" },
      // { name: "PyTorch", icon: SiPytorch },
      // { name: "Deep Learning", abbreviation: "DL" },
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
      // { name: "Next.js", icon: SiNextdotjs },
      // { name: "React", icon: SiReact },
      // { name: "TypeScript", icon: SiTypescript },
      // { name: "FastAPI", icon: SiFastapi },
      // { name: "Git", icon: SiGit },
    ],
  },
];
