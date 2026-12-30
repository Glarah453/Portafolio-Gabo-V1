


export type LocalizedText = {
  es: string;
  en: string;
};


export type Technology = {
  name: string;
  logo: string;
  url: string;
};


export type Project = {
  number: string;
  slug: string;
  category: string;
  title: string;
  image: string;
  description: LocalizedText;
  fullDescription: LocalizedText;
  technologies: Technology[];
  features: LocalizedText[];
  demoUrl: string;
  githubUrl: string;
};

export const projects: Project[] = [
  {
    number: "01",
    slug: "molpai",
    category: "Scientific Machine Learning",
    title: "MolPAI – Molecular Affinity Prediction",
    image: "/images/projects/molpai.png",

    description: {
      es: "Plataforma de aprendizaje automático para predecir la afinidad de interacción entre proteínas odorantes y compuestos orgánicos volátiles.",
      en: "Machine learning platform for predicting binding affinity between odorant-binding proteins and volatile organic compounds.",
    },

    fullDescription: {
      es: "MolPAI es una plataforma web de aprendizaje automático orientada a predecir la afinidad de interacción entre proteínas odorantes y compuestos orgánicos volátiles. Su objetivo es apoyar la investigación científica y el descubrimiento de semioquímicos mediante modelos predictivos.",
      en: "MolPAI is a machine learning web platform designed to predict binding affinity between odorant-binding proteins and volatile organic compounds. Its goal is to support scientific research and semiochemical discovery through predictive models.",
    },

    technologies: [
      {
        name: "Python",
        logo: "/images/technologies/python.png",
        url: "https://www.python.org/",
      },
      {
        name: "Machine Learning",
        logo: "/images/technologies/machine-learning.png",
        url: "https://es.wikipedia.org/wiki/Aprendizaje_autom%C3%A1",
      },
      {
        name: "XGBoost",
        logo: "/images/technologies/xgboost.png",
        url: "https://xgboost.ai/",
      },
      {
        name: "LightGBM",
        logo: "/images/technologies/lightgbm.png",
        url: "https://lightgbm.readthedocs.io/",
      },
      {
        name: "FastAPI",
        logo: "/images/technologies/fastapi-logo.png",
        url: "https://fastapi.tiangolo.com/",
      },
      {
        name: "PostgreSQL",
        logo: "/images/technologies/postgresql.png",
        url: "https://www.postgresql.org/",
      },
      {
        name: "HTML5",
        logo: "/images/technologies/html5.png",
        url: "https://openwebinars.net/blog/que-es-html5/",
      },
      {
        name: "Tailwind CSS",
        logo: "/images/technologies/tailwindcss.png",
        url: "https://tailwindcss.com/",
      },
    ],


    features: [
      {
        es: "Predicción de afinidad molecular mediante modelos de Machine Learning.",
        en: "Molecular affinity prediction using Machine Learning models.",
      },
      {
        es: "Integración de información molecular y secuencias proteicas.",
        en: "Integration of molecular information and protein sequences.",
      },
      {
        es: "Plataforma web para consultar predicciones.",
        en: "Web platform for querying predictions.",
      },
    ],

    demoUrl: "https://molpai-ki-prediction.up.railway.app/",
    githubUrl: "",
  },

  {
    number: "02",
    slug: "customer-intelligence",
    category: "Data Science & Customer Analytics",
    title: "Customer Intelligence",
    image: "/images/projects/customer-intelligence.png",

    description: {
      es: "Plataforma de inteligencia de clientes con segmentación RFM, clustering K-Means, análisis de cohortes, CLV y Churn.",
      en: "Customer intelligence platform featuring RFM segmentation, K-Means clustering, cohort analysis, CLV and Churn analysis.",
    },

    fullDescription: {
      es: "Customer Intelligence es una plataforma de análisis de datos orientada a transformar información de clientes en conocimiento útil para la toma de decisiones. Integra técnicas de segmentación, clustering y análisis del comportamiento de los clientes.",
      en: "Customer Intelligence is a data analytics platform designed to transform customer information into actionable insights. It combines segmentation, clustering and customer behavior analysis techniques.",
    },

    technologies: [
      {
        name: "Next.js 14",
        logo: "/images/technologies/nextjs.png",
        url: "https://nextjs.org/",
      },
      {
        name: "TypeScript",
        logo: "/images/technologies/typescript.png",
        url: "https://www.typescriptlang.org/",
      },
      {
        name: "PostgreSQL",
        logo: "/images/technologies/postgresql.png",
        url: "https://www.postgresql.org/",
      },
      {
        name: "Machine Learning",
        logo: "/images/technologies/machine-learning.png",
        url: "https://es.wikipedia.org/wiki/Aprendizaje_autom%C3%A1",
      },
      {
        name: "RFM",
        logo: "/images/technologies/rfm.png",
        url: "https://mailchimp.com/es/resources/rfm-analysis/",
      },
      {
        name: "K-Means",
        logo: "/images/technologies/kmeansclustering.png",
        url: "https://www.ibm.com/mx-es/think/topics/k-means-clustering",
      },
      {
        name: "Tailwind CSS",
        logo: "/images/technologies/tailwindcss.png",
        url: "https://tailwindcss.com/",
      },
      {
        name: "Vercel",
        logo: "/images/technologies/vercel.png",
        url: "https://vercel.com/",
      },
      {
        name: "Neon ",
        logo: "/images/technologies/neon-icon.png",
        url: "https://neon.com/",
      },
    ],

    features: [
      {
        es: "Segmentación de clientes mediante análisis RFM.",
        en: "Customer segmentation through RFM analysis.",
      },
      {
        es: "Agrupación de clientes mediante K-Means.",
        en: "Customer clustering using K-Means.",
      },
      {
        es: "Análisis de cohortes y Customer Lifetime Value.",
        en: "Cohort analysis and Customer Lifetime Value.",
      },
      {
        es: "Análisis de abandono o Churn.",
        en: "Customer churn analysis.",
      },
    ],

    demoUrl: "https://customer-intelligence-sigma.vercel.app/",
    githubUrl: "https://github.com/Glarah453/customer-intelligence",
  },

  {
    number: "03",
    slug: "acme-financial-dashboard",
    category: "Full Stack Development",
    title: "Acme – Financial Dashboard",
    image: "/images/projects/acme-dashboard.png",

    description: {
      es: "Dashboard financiero desarrollado para visualizar información empresarial mediante indicadores y componentes de análisis de datos.",
      en: "Financial dashboard developed to visualize business information through key indicators and data analysis components.",
    },

    fullDescription: {
      es: "Acme es un dashboard financiero desarrollado para presentar información empresarial de manera organizada mediante indicadores y componentes visuales de análisis de datos.",
      en: "Acme is a financial dashboard developed to present business information in an organized way through indicators and visual data analysis components.",
    },

    technologies: [
      {
        name: "Next.js 14",
        logo: "/images/technologies/nextjs.png",
        url: "https://nextjs.org/",
      },
      {
        name: "TypeScript",
        logo: "/images/technologies/typescript.png",
        url: "https://www.typescriptlang.org/",
      },
      {
        name: "PostgreSQL",
        logo: "/images/technologies/postgresql.png",
        url: "https://www.postgresql.org/",
      },
      {
        name: "Tailwind CSS",
        logo: "/images/technologies/tailwindcss.png",
        url: "https://tailwindcss.com/",
      },
      {
        name: "Vercel",
        logo: "/images/technologies/vercel.png",
        url: "https://vercel.com/",
      },
      {
        name: "Neon ",
        logo: "/images/technologies/neon-icon.png",
        url: "https://neon.com/",
      },
    ],

    features: [
      {
        es: "Visualización de indicadores financieros.",
        en: "Financial metrics visualization.",
      },
      {
        es: "Panel de información empresarial.",
        en: "Business information dashboard.",
      },
      {
        es: "Interfaz desarrollada con Next.js y Tailwind CSS.",
        en: "Interface developed with Next.js and Tailwind CSS.",
      },
    ],

    demoUrl:
      "https://extreme-routes-1fudgqf7c-gabriel-laras-projects-3e146784.vercel.app/",
    githubUrl: "https://github.com/Glarah453/extreme-routes",
  },


  {
    number: "04",
    slug: "portfolio-v1-glarah453",
    category: "Full Stack Development",
    title: "Acme – Financial Dashboard",
    image: "/images/projects/acme-dashboard.png",

    description: {
      es: "Dashboard financiero desarrollado para visualizar información empresarial mediante indicadores y componentes de análisis de datos.",
      en: "Financial dashboard developed to visualize business information through key indicators and data analysis components.",
    },

    fullDescription: {
      es: "Acme es un dashboard financiero desarrollado para presentar información empresarial de manera organizada mediante indicadores y componentes visuales de análisis de datos.",
      en: "Acme is a financial dashboard developed to present business information in an organized way through indicators and visual data analysis components.",
    },

    technologies: [
      {
        name: "Next.js 14",
        logo: "/images/technologies/nextjs.png",
        url: "https://nextjs.org/",
      },
      {
        name: "TypeScript",
        logo: "/images/technologies/typescript.png",
        url: "https://www.typescriptlang.org/",
      },
      {
        name: "PostgreSQL",
        logo: "/images/technologies/postgresql.png",
        url: "https://www.postgresql.org/",
      },
      {
        name: "Tailwind CSS",
        logo: "/images/technologies/tailwindcss.png",
        url: "https://tailwindcss.com/",
      },
      {
        name: "Vercel",
        logo: "/images/technologies/vercel.png",
        url: "https://vercel.com/",
      },
      {
        name: "Neon ",
        logo: "/images/technologies/neon-icon.png",
        url: "https://neon.com/",
      },
    ],

    features: [
      {
        es: "Visualización de indicadores financieros.",
        en: "Financial metrics visualization.",
      },
      {
        es: "Panel de información empresarial.",
        en: "Business information dashboard.",
      },
      {
        es: "Interfaz desarrollada con Next.js y Tailwind CSS.",
        en: "Interface developed with Next.js and Tailwind CSS.",
      },
    ],

    demoUrl:
      "https://extreme-routes-1fudgqf7c-gabriel-laras-projects-3e146784.vercel.app/",
    githubUrl: "https://github.com/Glarah453/Portafolio-Gabo-V1",
  },
];
