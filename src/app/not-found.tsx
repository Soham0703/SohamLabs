import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] items-center justify-center px-4 py-24 sm:px-6 lg:px-8">
      <div className="surface-card max-w-lg rounded-2xl p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
          <Terminal className="h-6 w-6" />
        </div>
        <div className="mt-4 font-mono text-xs tracking-widest uppercase text-[#38BDF8]">
          404 // Route Not Found
        </div>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold text-[#F8FAFC] sm:text-3xl">
          Target module does not exist.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
          The requested page or project route could not be located. Return to
          the main SohamLabs portfolio to inspect all four AI/ML case studies.
        </p>
        <div className="mt-7 flex justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2.5 text-sm font-medium text-[#06080F] transition-colors hover:bg-[#5ccbfa]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to SohamLabs</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
