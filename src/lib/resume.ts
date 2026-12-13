import fs from "node:fs";
import path from "node:path";

/**
 * Checks on the server whether `/public/resume/Soham_Resume.pdf` exists.
 * Ensures the UI never renders a broken download button if the PDF has not been added yet.
 */
export function isResumeFileAvailable(): boolean {
  try {
    const resumePath = path.join(
      process.cwd(),
      "public",
      "resume",
      "Soham_Resume.pdf"
    );
    return fs.existsSync(resumePath);
  } catch {
    return false;
  }
}
