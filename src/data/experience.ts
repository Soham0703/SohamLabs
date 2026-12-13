import type { ExperienceItem } from "@/types/portfolio";

/**
 * Verified internship and practical engineering experience synchronized with resume.
 */
export const experienceData: ExperienceItem[] = [
  {
    id: "codsoft-python-intern",
    role: "Python Programming Intern",
    organization: "CodSoft",
    mode: "Virtual",
    period: "1 June 2026 – 30 June 2026",
    summary:
      "Built three end-to-end supervised machine learning projects covering data preprocessing, model training, and test-set evaluation using Python and Scikit-learn.",
    highlights: [
      "Built end-to-end ML workflows for Titanic survival prediction, Iris species classification, and advertising sales prediction.",
      "Handled data cleaning, exploratory visualization with Matplotlib and Seaborn, model evaluation, and version control in Google Colab and Git/GitHub.",
    ],
    outcomes: [
      {
        project: "Titanic Survival Prediction",
        result: "82.12% Test Accuracy",
        detail: "Random Forest classifier",
      },
      {
        project: "Iris Species Classification",
        result: "45 / 45 Test Samples",
        detail: "Decision Tree classifier",
      },
      {
        project: "Advertising Sales Prediction",
        result: "R² 0.91 • RMSE 1.71",
        detail: "Linear Regression model",
      },
    ],
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Google Colab",
      "Git",
      "GitHub",
    ],
  },
];
