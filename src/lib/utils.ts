import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function isConfiguredUrl(url: string | null | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  return (
    trimmed.length > 0 &&
    !trimmed.includes("YOUR_") &&
    !trimmed.includes("example.com") &&
    (trimmed.startsWith("https://") || trimmed.startsWith("http://"))
  );
}
