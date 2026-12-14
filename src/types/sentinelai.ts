export type SentinelTransactionType =
  | "PAYMENT"
  | "TRANSFER"
  | "CASH_OUT"
  | "DEBIT"
  | "CASH_IN";

export interface SentinelTransactionInput {
  step: number;
  type: SentinelTransactionType | string;
  amount: number;
  nameOrig: string;
  oldbalanceOrg: number;
  newbalanceOrig: number;
  nameDest: string;
  oldbalanceDest: number;
  newbalanceDest: number;
}

export interface SentinelPreset {
  name: string;
  category: string;
  description: string;
  data: SentinelTransactionInput;
}

export interface SentinelModelBreakdown {
  xgboost_probability: number;
  random_forest_probability: number;
  pytorch_gnn_probability: number;
  logistic_regression_probability: number;
  isolation_forest_anomaly_score: number;
}

export interface SentinelRuleTrigger {
  rule_id: string;
  severity: string;
  score_impact: number;
  description: string;
}

export interface SentinelFeatureImpact {
  feature: string;
  shap_value: number;
  abs_value: number;
}

export interface SentinelExplainability {
  base_value: number;
  top_positive_features: SentinelFeatureImpact[];
  top_negative_features: SentinelFeatureImpact[];
  narrative: string[];
}

export interface SentinelPredictionResponse {
  id: number | null;
  transaction: Record<string, unknown>;
  risk_score: number;
  risk_tier: string;
  recommendation: string;
  is_fraud_flagged: boolean;
  model_breakdown: SentinelModelBreakdown;
  rules_triggered: SentinelRuleTrigger[];
  explainability: SentinelExplainability;
}
