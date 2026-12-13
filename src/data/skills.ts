import type { SkillCategory } from "@/types/portfolio";

/**
 * Technical skills strictly synchronized with Soham Akre's resume
 * and verified project implementations.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    description:
      "Core programming foundation for machine learning pipelines, APIs, and data workflows.",
    skills: [
      {
        name: "Python",
        context: "ML modeling, data pipelines & FastAPI services",
      },
    ],
  },
  {
    id: "ml-ai",
    title: "ML/AI",
    description:
      "Supervised learning, gradient boosting, deep neural architectures, and computer vision.",
    skills: [
      {
        name: "Scikit-learn",
        context: "Classification, regression, Random Forest & Isolation Forest",
      },
      {
        name: "XGBoost",
        context: "Fraud scoring & turbofan RUL gradient boosting",
      },
      {
        name: "PyTorch",
        context: "Bipartite GNN, multi-task LSTM & PatchCore features",
      },
      {
        name: "OpenCV",
        context: "Defect visualization, thermal heatmaps & image processing",
      },
    ],
  },
  {
    id: "data",
    title: "Data",
    description:
      "Data manipulation, exploratory visualization, and relational persistence.",
    skills: [
      {
        name: "Pandas",
        context: "Tabular preprocessing, rolling windows & lag features",
      },
      {
        name: "NumPy",
        context: "Vectorized numerical transformations & array pipelines",
      },
      {
        name: "Matplotlib",
        context: "Exploratory analysis & evaluation visualizations",
      },
      {
        name: "PostgreSQL",
        context: "Relational audit logs, telemetry & metadata storage",
      },
    ],
  },
  {
    id: "backend-frontend",
    title: "Backend/Frontend",
    description:
      "Full-stack application layers exposing model inference and diagnostics.",
    skills: [
      {
        name: "FastAPI",
        context: "Typed REST inference endpoints & OpenAPI services",
      },
      {
        name: "React",
        context: "Interactive dashboards for fraud, CV, RAG & prognostics",
      },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    description:
      "Version control, containerized environments, and cloud notebook experimentation.",
    skills: [
      {
        name: "Git",
        context: "Branching, commits & repository management",
      },
      {
        name: "GitHub",
        context: "Project hosting & collaborative workflows",
      },
      {
        name: "Docker",
        context: "Multi-container service packaging via Docker Compose",
      },
      {
        name: "Google Colab",
        context: "Notebook prototyping & ML model experimentation",
      },
    ],
  },
];
