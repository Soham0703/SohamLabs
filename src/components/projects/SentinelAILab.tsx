"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import {
  Activity,
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  FlaskConical,
  Loader2,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  fetchSentinelPresets,
  getSentinelApiBaseUrl,
  predictSentinelTransaction,
  SentinelApiError,
} from "@/lib/sentinelai-api";
import type {
  SentinelPredictionResponse,
  SentinelPreset,
  SentinelTransactionInput,
  SentinelTransactionType,
} from "@/types/sentinelai";

const DEFAULT_FORM_VALUES: SentinelTransactionInput = {
  step: 12,
  type: "TRANSFER",
  amount: 25000,
  nameOrig: "C10042",
  oldbalanceOrg: 25000,
  newbalanceOrig: 0,
  nameDest: "MULE_001",
  oldbalanceDest: 0,
  newbalanceDest: 0,
};

const TRANSACTION_TYPES: SentinelTransactionType[] = [
  "PAYMENT",
  "TRANSFER",
  "CASH_OUT",
  "DEBIT",
  "CASH_IN",
];

function getTierBadgeClasses(tier: string): string {
  switch (tier.toUpperCase()) {
    case "CRITICAL":
      return "border-rose-500/40 bg-rose-500/15 text-rose-300";
    case "HIGH":
      return "border-orange-400/40 bg-orange-400/15 text-orange-300";
    case "MEDIUM":
      return "border-amber-400/40 bg-amber-400/15 text-amber-300";
    default:
      return "border-[#10B981]/40 bg-[#10B981]/15 text-[#10B981]";
  }
}

function getRiskBarClasses(score: number): string {
  if (score >= 85) return "bg-rose-500";
  if (score >= 60) return "bg-orange-400";
  if (score >= 25) return "bg-amber-400";
  return "bg-[#10B981]";
}

function getRuleSeverityClasses(severity: string): string {
  switch (severity.toUpperCase()) {
    case "CRITICAL":
      return "border-rose-500/35 bg-rose-500/10 text-rose-300";
    case "HIGH":
      return "border-orange-400/35 bg-orange-400/10 text-orange-300";
    default:
      return "border-amber-400/35 bg-amber-400/10 text-amber-300";
  }
}

export function SentinelAILab() {
  const [presets, setPresets] = useState<SentinelPreset[]>([]);
  const [presetsLoading, setPresetsLoading] = useState<boolean>(true);
  const [presetsSlow, setPresetsSlow] = useState<boolean>(false);
  const [presetsError, setPresetsError] = useState<string | null>(null);
  const [activePresetName, setActivePresetName] = useState<string | null>(null);

  const [form, setForm] = useState<SentinelTransactionInput>(DEFAULT_FORM_VALUES);
  const [validationError, setValidationError] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [coldStartNotice, setColdStartNotice] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [prediction, setPrediction] =
    useState<SentinelPredictionResponse | null>(null);

  const slowPresetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const slowPredictTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const loadPresets = useCallback(async () => {
    setPresetsLoading(true);
    setPresetsSlow(false);
    setPresetsError(null);

    if (slowPresetTimerRef.current) clearTimeout(slowPresetTimerRef.current);
    slowPresetTimerRef.current = setTimeout(() => {
      setPresetsSlow(true);
    }, 4000);

    try {
      const data = await fetchSentinelPresets();
      setPresets(data);
    } catch (err) {
      const message =
        err instanceof SentinelApiError
          ? err.message
          : "Unable to load presets from the SentinelAI API.";
      setPresetsError(message);
    } finally {
      if (slowPresetTimerRef.current) clearTimeout(slowPresetTimerRef.current);
      setPresetsLoading(false);
      setPresetsSlow(false);
    }
  }, []);

  useEffect(() => {
    void loadPresets();
    return () => {
      if (slowPresetTimerRef.current) clearTimeout(slowPresetTimerRef.current);
      if (slowPredictTimerRef.current) clearTimeout(slowPredictTimerRef.current);
    };
  }, [loadPresets]);

  function handleSelectPreset(preset: SentinelPreset) {
    setActivePresetName(preset.name);
    setForm({ ...preset.data });
    setValidationError(null);
    setSubmitError(null);
  }

  function handleReset() {
    setActivePresetName(null);
    setForm(DEFAULT_FORM_VALUES);
    setValidationError(null);
    setSubmitError(null);
    setPrediction(null);
  }

  function validateForm(): string | null {
    if (!Number.isFinite(form.amount) || form.amount <= 0) {
      return "Amount must be greater than 0.";
    }
    if (!Number.isInteger(form.step) || form.step < 0) {
      return "Step must be a non-negative integer.";
    }
    if (
      !Number.isFinite(form.oldbalanceOrg) ||
      form.oldbalanceOrg < 0 ||
      !Number.isFinite(form.newbalanceOrig) ||
      form.newbalanceOrig < 0 ||
      !Number.isFinite(form.oldbalanceDest) ||
      form.oldbalanceDest < 0 ||
      !Number.isFinite(form.newbalanceDest) ||
      form.newbalanceDest < 0
    ) {
      return "All account balances must be zero or positive numbers.";
    }
    if (!form.nameOrig.trim() || !form.nameDest.trim()) {
      return "Origin and destination account identifiers are required.";
    }
    return null;
  }

  async function executePrediction() {
    const errMsg = validateForm();
    if (errMsg) {
      setValidationError(errMsg);
      return;
    }

    setValidationError(null);
    setSubmitError(null);
    setSubmitting(true);
    setColdStartNotice(false);

    if (slowPredictTimerRef.current) clearTimeout(slowPredictTimerRef.current);
    slowPredictTimerRef.current = setTimeout(() => {
      setColdStartNotice(true);
    }, 4000);

    try {
      const payload: SentinelTransactionInput = {
        step: Math.trunc(form.step),
        type: form.type,
        amount: Number(form.amount),
        nameOrig: form.nameOrig.trim(),
        oldbalanceOrg: Number(form.oldbalanceOrg),
        newbalanceOrig: Number(form.newbalanceOrig),
        nameDest: form.nameDest.trim(),
        oldbalanceDest: Number(form.oldbalanceDest),
        newbalanceDest: Number(form.newbalanceDest),
      };
      const result = await predictSentinelTransaction(payload);
      setPrediction(result);
    } catch (err) {
      const message =
        err instanceof SentinelApiError
          ? err.message
          : "Failed to score transaction against the SentinelAI API.";
      setSubmitError(message);
    } finally {
      if (slowPredictTimerRef.current) clearTimeout(slowPredictTimerRef.current);
      setSubmitting(false);
      setColdStartNotice(false);
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    void executePrediction();
  }

  const modelRows = prediction
    ? [
        {
          label: "XGBoost",
          value: prediction.model_breakdown.xgboost_probability,
        },
        {
          label: "Random Forest",
          value: prediction.model_breakdown.random_forest_probability,
        },
        {
          label: "PyTorch GNN",
          value: prediction.model_breakdown.pytorch_gnn_probability,
        },
        {
          label: "Logistic Regression",
          value: prediction.model_breakdown.logistic_regression_probability,
        },
        {
          label: "Isolation Forest Anomaly",
          value: prediction.model_breakdown.isolation_forest_anomaly_score,
        },
      ]
    : [];

  const maxShapAbs = prediction
    ? Math.max(
        0.01,
        ...prediction.explainability.top_positive_features.map(
          (f) => f.abs_value
        ),
        ...prediction.explainability.top_negative_features.map(
          (f) => f.abs_value
        )
      )
    : 1;

  const derivedHour = Number.isFinite(form.step)
    ? ((Math.trunc(form.step) % 24) + 24) % 24
    : 0;

  return (
    <div className="space-y-6">
      {/* Live Presets Selector */}
      <div className="surface-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs text-[#38BDF8]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>SYNTHETIC DEMO PRESETS</span>
            </div>
            <p className="mt-1 text-xs text-[#94A3B8]">
              Load a synthetic scenario from{" "}
              <code className="text-[#F8FAFC]">GET /api/v1/presets</code>{" "}
              (nothing is submitted until you click Analyze Transaction).
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full border border-slate-400/20 bg-[#06080F] px-2.5 py-1 font-mono text-[11px] text-[#94A3B8]">
              API:{" "}
              <span className="text-[#38BDF8]">
                {getSentinelApiBaseUrl().replace(/^https?:\/\//, "")}
              </span>
            </span>
            <button
              type="button"
              onClick={() => void loadPresets()}
              disabled={presetsLoading}
              aria-label="Reload presets"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-[#111829] px-2.5 py-1.5 font-mono text-[11px] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/40 hover:text-[#F8FAFC] disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3 w-3 ${presetsLoading ? "animate-spin" : ""}`}
              />
              <span>Reload</span>
            </button>
          </div>
        </div>

        {presetsLoading ? (
          <div className="mt-4 flex items-center gap-2.5 rounded-xl border border-slate-400/15 bg-[#06080F]/70 p-3.5 font-mono text-xs text-[#94A3B8]">
            <Loader2 className="h-4 w-4 animate-spin text-[#38BDF8]" />
            <span>
              {presetsSlow
                ? "Waking up Render server for live presets (cold start can take 30–60s)... You can also enter values manually below."
                : "Fetching synthetic attack presets from SentinelAI API..."}
            </span>
          </div>
        ) : presetsError ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3.5 text-xs text-amber-200">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-amber-300" />
              <span>
                Could not fetch remote presets ({presetsError}). You can still
                edit and submit synthetic inputs manually below.
              </span>
            </div>
            <button
              type="button"
              onClick={() => void loadPresets()}
              className="rounded-md border border-amber-300/40 bg-[#06080F]/60 px-2.5 py-1 font-mono text-[11px] text-amber-200 hover:bg-[#06080F]"
            >
              Retry Presets
            </button>
          </div>
        ) : (
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {presets.map((preset) => {
              const selected = activePresetName === preset.name;
              return (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() => handleSelectPreset(preset)}
                  aria-pressed={selected}
                  className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors ${
                    selected
                      ? "border-[#38BDF8]/60 bg-[#38BDF8]/10"
                      : "border-slate-400/15 bg-[#06080F]/70 hover:border-[#38BDF8]/35 hover:bg-[#111829]"
                  }`}
                >
                  <span className="rounded border border-slate-400/20 bg-[#111829] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#818CF8]">
                    {preset.category}
                  </span>
                  <span className="mt-2 font-[family-name:var(--font-display)] text-sm font-semibold text-[#F8FAFC]">
                    {preset.name}
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    {preset.description}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Split: Form + Live Results */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Input Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="surface-card flex flex-col rounded-2xl p-5 sm:p-6 lg:col-span-5"
        >
          <div className="flex items-center justify-between gap-2 border-b border-slate-400/12 pb-4">
            <div className="flex items-center gap-2">
              <FlaskConical className="h-4 w-4 text-[#38BDF8]" />
              <h3 className="font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                Synthetic Transaction Payload
              </h3>
            </div>
            <span className="rounded-full border border-[#38BDF8]/25 bg-[#38BDF8]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#38BDF8]">
              DEMO ONLY
            </span>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="sentinel-type"
                className="mb-1.5 block font-mono text-xs text-[#94A3B8]"
              >
                Transaction Type
              </label>
              <select
                id="sentinel-type"
                value={form.type}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, type: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-400/20 bg-[#06080F] px-3 py-2 text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              >
                {TRANSACTION_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="sentinel-amount"
                className="mb-1.5 block font-mono text-xs text-[#94A3B8]"
              >
                Amount ($)
              </label>
              <input
                id="sentinel-amount"
                type="number"
                min="0.01"
                step="0.01"
                required
                value={Number.isNaN(form.amount) ? "" : form.amount}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    amount: parseFloat(e.target.value),
                  }))
                }
                className="w-full rounded-lg border border-slate-400/20 bg-[#06080F] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="sentinel-step"
                className="mb-1.5 block font-mono text-xs text-[#94A3B8]"
              >
                Hour Step ({String(derivedHour).padStart(2, "0")}:00 UTC)
              </label>
              <input
                id="sentinel-step"
                type="number"
                min="0"
                step="1"
                required
                value={Number.isNaN(form.step) ? "" : form.step}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    step: parseInt(e.target.value, 10),
                  }))
                }
                className="w-full rounded-lg border border-slate-400/20 bg-[#06080F] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="sentinel-orig"
                className="mb-1.5 block font-mono text-xs text-[#94A3B8]"
              >
                Origin Account (nameOrig)
              </label>
              <input
                id="sentinel-orig"
                type="text"
                required
                value={form.nameOrig}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, nameOrig: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-400/20 bg-[#06080F] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="sentinel-old-orig"
                className="mb-1.5 block font-mono text-xs text-[#94A3B8]"
              >
                Origin Old Balance ($)
              </label>
              <input
                id="sentinel-old-orig"
                type="number"
                min="0"
                step="0.01"
                required
                value={
                  Number.isNaN(form.oldbalanceOrg) ? "" : form.oldbalanceOrg
                }
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    oldbalanceOrg: parseFloat(e.target.value),
                  }))
                }
                className="w-full rounded-lg border border-slate-400/20 bg-[#06080F] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="sentinel-new-orig"
                className="mb-1.5 block font-mono text-xs text-[#94A3B8]"
              >
                Origin New Balance ($)
              </label>
              <input
                id="sentinel-new-orig"
                type="number"
                min="0"
                step="0.01"
                required
                value={
                  Number.isNaN(form.newbalanceOrig) ? "" : form.newbalanceOrig
                }
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    newbalanceOrig: parseFloat(e.target.value),
                  }))
                }
                className="w-full rounded-lg border border-slate-400/20 bg-[#06080F] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="sentinel-dest"
                className="mb-1.5 block font-mono text-xs text-[#94A3B8]"
              >
                Destination Account (nameDest)
              </label>
              <input
                id="sentinel-dest"
                type="text"
                required
                value={form.nameDest}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, nameDest: e.target.value }))
                }
                className="w-full rounded-lg border border-slate-400/20 bg-[#06080F] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="sentinel-old-dest"
                className="mb-1.5 block font-mono text-xs text-[#94A3B8]"
              >
                Dest. Old Balance ($)
              </label>
              <input
                id="sentinel-old-dest"
                type="number"
                min="0"
                step="0.01"
                required
                value={
                  Number.isNaN(form.oldbalanceDest) ? "" : form.oldbalanceDest
                }
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    oldbalanceDest: parseFloat(e.target.value),
                  }))
                }
                className="w-full rounded-lg border border-slate-400/20 bg-[#06080F] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="sentinel-new-dest"
                className="mb-1.5 block font-mono text-xs text-[#94A3B8]"
              >
                Dest. New Balance ($)
              </label>
              <input
                id="sentinel-new-dest"
                type="number"
                min="0"
                step="0.01"
                required
                value={
                  Number.isNaN(form.newbalanceDest) ? "" : form.newbalanceDest
                }
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    newbalanceDest: parseFloat(e.target.value),
                  }))
                }
                className="w-full rounded-lg border border-slate-400/20 bg-[#06080F] px-3 py-2 font-mono text-sm text-[#F8FAFC] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>
          </div>

          {validationError ? (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2 rounded-lg border border-amber-400/35 bg-amber-400/10 px-3 py-2.5 text-xs text-amber-200"
            >
              <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-300" />
              <span>{validationError}</span>
            </div>
          ) : null}

          <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2.5 text-sm font-medium text-[#06080F] transition-colors hover:bg-[#5ccbfa] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Activity className="h-4 w-4" />
                  <span>Analyze Transaction</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={submitting}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/20 bg-[#111829] px-3.5 py-2.5 font-mono text-xs text-[#94A3B8] transition-colors hover:border-[#38BDF8]/40 hover:text-[#F8FAFC] disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </form>

        {/* Results Panel */}
        <div className="surface-card flex flex-col rounded-2xl p-5 sm:p-6 lg:col-span-7">
          {submitting ? (
            <div className="flex flex-1 flex-col items-center justify-center py-14 text-center">
              <Loader2 className="h-8 w-8 animate-spin text-[#38BDF8]" />
              <p className="mt-4 font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                Running Multi-Model Inference & TreeSHAP...
              </p>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-[#94A3B8]">
                {coldStartNotice
                  ? "The Render free-tier server is waking up from sleep. First cold-start inference may take 30–60 seconds."
                  : "Sending synthetic transaction to POST /api/v1/predict..."}
              </p>
            </div>
          ) : submitError ? (
            <div className="flex flex-1 flex-col items-center justify-center py-12 text-center">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-rose-500/35 bg-rose-500/10 text-rose-300">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <p className="mt-4 font-[family-name:var(--font-display)] text-base font-semibold text-[#F8FAFC]">
                Inference Request Failed
              </p>
              <p className="mt-2 max-w-md text-xs leading-relaxed text-[#94A3B8]">
                {submitError}
              </p>
              <button
                type="button"
                onClick={() => void executePrediction()}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-4 py-2 font-mono text-xs text-[#38BDF8] transition-colors hover:bg-[#38BDF8] hover:text-[#06080F]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Retry Analysis</span>
              </button>
            </div>
          ) : !prediction ? (
            <div className="flex flex-1 flex-col justify-center py-8">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-400/20 bg-[#06080F] px-3 py-1 font-mono text-[11px] text-[#38BDF8]">
                <Cpu className="h-3.5 w-3.5" />
                <span>READY FOR INFERENCE</span>
              </div>
              <h3 className="mt-4 font-[family-name:var(--font-display)] text-xl font-semibold text-[#F8FAFC]">
                Inspect live ensemble scoring and explainability.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                Select a synthetic preset above or customize the transaction
                payload on the left, then click{" "}
                <strong className="text-[#F8FAFC]">Analyze Transaction</strong>{" "}
                to query the live FastAPI backend.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-400/12 bg-[#06080F]/70 p-3.5 text-xs text-[#94A3B8]">
                  <div className="font-mono text-[11px] text-[#38BDF8]">
                    01 // DECISION ENGINE
                  </div>
                  <p className="mt-1">
                    Composite risk score (0–100%), risk tier, recommendation, and
                    all 5 individual model probabilities.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-400/12 bg-[#06080F]/70 p-3.5 text-xs text-[#94A3B8]">
                  <div className="font-mono text-[11px] text-[#818CF8]">
                    02 // RULES & TREESHAP
                  </div>
                  <p className="mt-1">
                    Triggered compliance rules, local Shapley feature impacts,
                    and plain-English audit narratives.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Verdict Summary */}
              <div className="rounded-xl border border-slate-400/15 bg-[#06080F]/80 p-4 sm:p-5">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[#64748B]">
                      <span>COMPOSITE RISK SCORE</span>
                      {prediction.id !== null ? (
                        <span className="rounded border border-slate-400/20 px-1.5 py-0.5 text-[10px] text-[#94A3B8]">
                          RECORD #{prediction.id}
                        </span>
                      ) : null}
                    </div>
                    <div className="mt-1 flex items-baseline gap-3">
                      <span className="font-[family-name:var(--font-display)] text-3xl font-bold text-[#F8FAFC] sm:text-4xl">
                        {prediction.risk_score.toFixed(2)}%
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs font-medium ${getTierBadgeClasses(prediction.risk_tier)}`}
                      >
                        {prediction.is_fraud_flagged ? (
                          <ShieldAlert className="h-3.5 w-3.5" />
                        ) : (
                          <ShieldCheck className="h-3.5 w-3.5" />
                        )}
                        <span>{prediction.risk_tier}</span>
                      </span>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <div className="font-mono text-[11px] text-[#64748B]">
                      RECOMMENDATION
                    </div>
                    <div className="mt-1 inline-flex rounded-lg border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-3 py-1 font-mono text-xs font-semibold text-[#38BDF8]">
                      {prediction.recommendation}
                    </div>
                  </div>
                </div>

                <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#111829]">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${getRiskBarClasses(prediction.risk_score)}`}
                    style={{
                      width: `${Math.min(100, Math.max(0, prediction.risk_score))}%`,
                    }}
                  />
                </div>
              </div>

              {/* 5-Model Breakdown */}
              <div>
                <div className="mb-3 font-mono text-xs uppercase tracking-wider text-[#F8FAFC]">
                  Multi-Model Breakdown
                </div>
                <div className="space-y-2.5 rounded-xl border border-slate-400/12 bg-[#06080F]/60 p-4">
                  {modelRows.map((row) => {
                    const pct = Math.min(100, Math.max(0, row.value * 100));
                    return (
                      <div key={row.label} className="space-y-1">
                        <div className="flex items-center justify-between font-mono text-xs">
                          <span className="text-[#94A3B8]">{row.label}</span>
                          <span className="text-[#F8FAFC]">
                            {(row.value * 100).toFixed(2)}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#111829]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] to-[#818CF8]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Triggered Rules */}
              <div>
                <div className="mb-3 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-[#F8FAFC]">
                  <span>Triggered Heuristic Rules</span>
                  <span className="text-[#64748B]">
                    {prediction.rules_triggered.length} triggered
                  </span>
                </div>
                {prediction.rules_triggered.length === 0 ? (
                  <div className="flex items-center gap-2 rounded-xl border border-[#10B981]/25 bg-[#10B981]/10 p-3.5 text-xs text-[#10B981]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>No heuristic compliance rules triggered.</span>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {prediction.rules_triggered.map((rule) => (
                      <div
                        key={rule.rule_id}
                        className="rounded-xl border border-slate-400/15 bg-[#06080F]/70 p-3.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[#F8FAFC]">
                            {rule.rule_id}
                          </span>
                          <div className="flex items-center gap-2">
                            <span
                              className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${getRuleSeverityClasses(rule.severity)}`}
                            >
                              {rule.severity}
                            </span>
                            <span className="font-mono text-[11px] text-[#38BDF8]">
                              +{rule.score_impact.toFixed(2)} impact
                            </span>
                          </div>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                          {rule.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* TreeSHAP Explainability & Compliance Narrative */}
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#F8FAFC]">
                    TreeSHAP Explainability & Narrative
                  </span>
                  <span className="font-mono text-[11px] text-[#64748B]">
                    Base Value: {prediction.explainability.base_value.toFixed(4)}
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Positive risk drivers */}
                  <div className="rounded-xl border border-slate-400/12 bg-[#06080F]/60 p-4">
                    <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-rose-300">
                      Risk-Increasing Features
                    </div>
                    {prediction.explainability.top_positive_features.length ===
                    0 ? (
                      <p className="text-xs text-[#64748B]">
                        None reported for this payload.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {prediction.explainability.top_positive_features.map(
                          (f) => (
                            <div key={f.feature} className="space-y-1">
                              <div className="flex items-center justify-between font-mono text-[11px]">
                                <span className="truncate text-[#94A3B8]">
                                  {f.feature}
                                </span>
                                <span className="text-rose-300">
                                  +{f.shap_value.toFixed(4)}
                                </span>
                              </div>
                              <div className="h-1 w-full overflow-hidden rounded-full bg-[#111829]">
                                <div
                                  className="h-full rounded-full bg-rose-400"
                                  style={{
                                    width: `${Math.min(100, (f.abs_value / maxShapAbs) * 100)}%`,
                                  }}
                                />
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    )}
                  </div>

                  {/* Negative risk drivers */}
                  <div className="rounded-xl border border-slate-400/12 bg-[#06080F]/60 p-4">
                    <div className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-[#10B981]">
                      Risk-Reducing Features
                    </div>
                    {prediction.explainability.top_negative_features.length ===
                    0 ? (
                      <p className="text-xs text-[#64748B]">
                        None reported for this payload.
                      </p>
                    ) : (
                      <div className="space-y-2">
                        {prediction.explainability.top_negative_features.map(
                          (f) => (
                            <div key={f.feature} className="space-y-1">
                              <div className="flex items-center justify-between font-mono text-[11px]">
                                <span className="truncate text-[#94A3B8]">
                                  {f.feature}
                                </span>
                                <span className="text-[#10B981]">
                                  {f.shap_value.toFixed(4)}
                                </span>
                              </div>
                              <div className="h-1 w-full overflow-hidden rounded-full bg-[#111829]">
                                <div
                                  className="h-full rounded-full bg-[#10B981]"
                                  style={{
                                    width: `${Math.min(100, (f.abs_value / maxShapAbs) * 100)}%`,
                                  }}
                                />
                              </div>
                            </div>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Narrative Statements */}
                {prediction.explainability.narrative.length > 0 ? (
                  <div className="rounded-xl border border-slate-400/12 bg-[#06080F]/70 p-4">
                    <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">
                      Compliance Narrative
                    </div>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-[#94A3B8]">
                      {prediction.explainability.narrative.map((line) => (
                        <li key={line}>• {line}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
