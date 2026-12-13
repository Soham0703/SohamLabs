import type { ProfileData } from "@/types/portfolio";

/**
 * Centralized profile configuration for SohamLabs (Soham Akre).
 * Synchronized with verified resume details.
 */
export const profileData: ProfileData = {
  brandName: "SohamLabs",
  ownerName: "Soham Akre",
  roleTitle: "AI/ML Engineer | Computer Engineering Student",
  headline:
    "Engineering interpretable AI systems from data pipelines to FastAPI services.",
  subheadline:
    "I am Soham Akre, a Computer Engineering student based in Nagpur, India, building applied machine learning, computer vision, hybrid RAG, and predictive maintenance applications with PyTorch, Scikit-learn, XGBoost, FastAPI, and React.",
  location: "Nagpur, Maharashtra, India",
  isAvailable: false,
  availabilityText: null,
  aboutIntro:
    "I design and build end-to-end AI/ML applications where model evaluation, explainability, and full-stack software delivery work together.",
  aboutDetails: [
    "My projects span tabular fraud detection, dual-stage industrial computer vision, hybrid retrieval-augmented generation, and turbofan Remaining Useful Life forecasting—combining Python ML workflows with FastAPI REST backends, PostgreSQL/SQLite persistence, and React dashboards.",
    "Alongside independent engineering builds, I completed a Python Programming Internship at CodSoft delivering supervised classification and regression pipelines across Titanic, Iris, and advertising sales datasets.",
  ],
  focusAreas: [
    {
      title: "Applied ML & Evaluation",
      description:
        "Supervised classification and regression, causal rolling feature pipelines, and honest reporting across synthetic and benchmark test splits.",
      icon: "shield",
    },
    {
      title: "Explainable & Grounded AI",
      description:
        "Local TreeSHAP attributions, compliance audit narratives, PatchCore thermal anomaly heatmaps, and citation-parsed RAG guardrails.",
      icon: "layers",
    },
    {
      title: "Deep Learning & Vision",
      description:
        "PyTorch Graph Neural Networks, stacked multi-task LSTMs, YOLOv8 defect localization, and ResNet18 PatchCore memory banks.",
      icon: "cpu",
    },
    {
      title: "Full-Stack ML Delivery",
      description:
        "FastAPI inference APIs, PostgreSQL storage, React interfaces, Docker containers, and reproducible Git/GitHub workflows.",
      icon: "terminal",
    },
  ],
  heroHighlights: [
    {
      label: "Core Systems",
      value: "4 End-to-End",
      detail: "Fraud, CV, RAG & Prognostics",
    },
    {
      label: "ML Stack",
      value: "PyTorch + XGBoost",
      detail: "Scikit-learn, YOLOv8, OpenCV",
    },
    {
      label: "Experience",
      value: "CodSoft Intern",
      detail: "Python & ML Pipelines (Jun 2026)",
    },
    {
      label: "Delivery",
      value: "FastAPI + React",
      detail: "PostgreSQL, Docker & GitHub",
    },
  ],
  email: "sohamakre2005@gmail.com",
  githubUrl: "https://github.com/Soham0703",
  linkedinUrl: "https://www.linkedin.com/in/soham-akre-947841454",
  resumePublicPath: "/resume/Soham_Resume.pdf",
  resumeFileName: "Soham_Resume.pdf",
  qualificationSummary: [
    "B.Tech in Computer Engineering (2023–2027) at St. Vincent Pallotti College of Engineering, Nagpur.",
    "Python Programming Intern at CodSoft (June 2026), building end-to-end Scikit-learn classification and regression workflows.",
    "Four full-stack AI/ML systems built with PyTorch, XGBoost, Scikit-learn, OpenCV, FastAPI, PostgreSQL, React, and Docker.",
  ],
};
