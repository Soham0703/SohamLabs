import type {
  SentinelPredictionResponse,
  SentinelPreset,
  SentinelTransactionInput,
} from "@/types/sentinelai";

const DEFAULT_SENTINELAI_API_URL = "https://sentinelai-deploy.onrender.com";

export const SENTINELAI_REQUEST_TIMEOUT_MS = 65000;

export function getSentinelApiBaseUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SENTINELAI_API_URL?.trim();
  const base =
    configured && configured.length > 0
      ? configured
      : DEFAULT_SENTINELAI_API_URL;
  return base.replace(/\/+$/, "");
}

export class SentinelApiError extends Error {
  status?: number;
  isTimeout: boolean;

  constructor(message: string, options?: { status?: number; isTimeout?: boolean }) {
    super(message);
    this.name = "SentinelApiError";
    this.status = options?.status;
    this.isTimeout = Boolean(options?.isTimeout);
  }
}

async function fetchJsonWithTimeout<T>(
  url: string,
  init: RequestInit,
  timeoutMs: number = SENTINELAI_REQUEST_TIMEOUT_MS
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...init,
      signal: controller.signal,
    });

    if (!response.ok) {
      let detail = `Request failed with status ${response.status}.`;
      try {
        const errPayload = (await response.json()) as { detail?: unknown };
        if (typeof errPayload?.detail === "string") {
          detail = errPayload.detail;
        } else if (Array.isArray(errPayload?.detail) && errPayload.detail.length > 0) {
          detail = JSON.stringify(errPayload.detail);
        }
      } catch {
        // Keep fallback HTTP status error message
      }
      throw new SentinelApiError(detail, { status: response.status });
    }

    return (await response.json()) as T;
  } catch (err) {
    if (err instanceof SentinelApiError) {
      throw err;
    }
    if (err instanceof DOMException && err.name === "AbortError") {
      throw new SentinelApiError(
        "Request timed out while waiting for the SentinelAI Render server to wake up. Please retry.",
        { isTimeout: true }
      );
    }
    throw new SentinelApiError(
      err instanceof Error
        ? err.message
        : "Network error communicating with the SentinelAI API."
    );
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchSentinelPresets(
  timeoutMs: number = SENTINELAI_REQUEST_TIMEOUT_MS
): Promise<SentinelPreset[]> {
  const url = `${getSentinelApiBaseUrl()}/api/v1/presets`;
  return fetchJsonWithTimeout<SentinelPreset[]>(
    url,
    {
      method: "GET",
      headers: { Accept: "application/json" },
    },
    timeoutMs
  );
}

export async function predictSentinelTransaction(
  payload: SentinelTransactionInput,
  timeoutMs: number = SENTINELAI_REQUEST_TIMEOUT_MS
): Promise<SentinelPredictionResponse> {
  const url = `${getSentinelApiBaseUrl()}/api/v1/predict`;
  return fetchJsonWithTimeout<SentinelPredictionResponse>(
    url,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    },
    timeoutMs
  );
}
