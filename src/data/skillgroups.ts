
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
      { name: "Python", icon: "/images/technologies/python.png", url: "https://www.python.org/" },
      { name: "SQL", icon: "/images/technologies/sql-database.png", url: "https://www.python.org/" },
      { name: "Pandas", icon: "/images/technologies/pandas-iconlogo.png", url: "https://www.python.org/" },
      { name: "NumPy", icon: "/images/technologies/numpy-logo.png", url: "https://www.python.org/" },
      { name: "PostgreSQL", icon: "/images/technologies/postgresql.png", url: "https://www.python.org/" },
      { name: "MySQL", icon: "/images/technologies/mysql.png", url: "https://www.python.org/" },
      { name: "Power BI", icon: "/images/technologies/powerbi.png", url: "https://www.python.org/" },
      { name: "Excel", icon: "/images/technologies/excel.png", url: "https://www.python.org/" },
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
      { name: "Scikit-learn", icon: "/images/technologies/python.png", url: "https://www.python.org/" },
      { name: "XGBoost", icon: "/images/technologies/xgboost.png", url: "https://xgboost.ai/" },
      { name: "LightGBM", icon: "/images/technologies/lightgbm.png", url: "https://lightgbm.readthedocs.io/" },
      { name: "PyTorch", icon: "/images/technologies/python.png", url: "https://www.python.org/" },
      { name: "Deep Learning", icon: "/images/technologies/python.png", url: "https://www.python.org/" },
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
      { name: "Next.js", icon: "/images/technologies/nextjs.png", url: "https://nextjs.org/" },
      { name: "React", icon: "/images/technologies/python.png", url: "https://www.python.org/" },
      { name: "TypeScript", icon: "/images/technologies/typescript.png", url: "https://www.python.org/" },
      { name: "FastAPI", icon: "/images/technologies/fastapi-logo.png", url: "https://www.python.org/" },
      { name: "Git", icon: "/images/technologies/python.png", url: "https://www.python.org/" },
      // { name: "Next.js", icon: SiNextdotjs },
      // { name: "React", icon: SiReact },
      // { name: "TypeScript", icon: SiTypescript },
      // { name: "FastAPI", icon: SiFastapi },
      // { name: "Git", icon: SiGit },
    ],
  },
];
