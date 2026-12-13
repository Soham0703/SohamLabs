"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { X, Download, ArrowUpRight } from "lucide-react";
import { NEURAL_EASE } from "@/lib/motion";
import { profileData } from "@/data/profile";

interface NavLinkItem {
  label: string;
  href: string;
  id: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  links: NavLinkItem[];
  activeSection: string;
  resumeAvailable: boolean;
}

export function MobileMenu({
  isOpen,
  onClose,
  links,
  activeSection,
  resumeAvailable,
}: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    closeButtonRef.current?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-50 md:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#06080F]/80 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: NEURAL_EASE }}
            className="fixed top-0 right-0 bottom-0 flex w-72 max-w-[85vw] flex-col border-l border-slate-400/15 bg-[#0C111E] p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-400/15 pb-4">
              <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[#F8FAFC]">
                Soham<span className="text-[#38BDF8]">Labs</span>
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="rounded-lg border border-slate-400/15 p-2 text-[#94A3B8] transition-colors hover:border-[#38BDF8]/40 hover:text-[#F8FAFC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <nav aria-label="Mobile Navigation links" className="mt-6 flex flex-1 flex-col gap-1.5">
              {links.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={onClose}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]"
                        : "text-[#94A3B8] hover:bg-[#111829] hover:text-[#F8FAFC]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-slate-400/15 pt-4">
              {resumeAvailable ? (
                <a
                  href={profileData.resumePublicPath}
                  download={profileData.resumeFileName}
                  onClick={onClose}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#38BDF8] px-4 py-2.5 text-sm font-medium text-[#06080F] transition-colors hover:bg-[#5ccbfa]"
                >
                  <Download className="h-4 w-4" />
                  <span>Download Resume</span>
                </a>
              ) : (
                <Link
                  href="/#resume"
                  onClick={onClose}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-400/20 bg-[#111829] px-4 py-2.5 text-sm font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/40"
                >
                  <span>Resume Setup</span>
                  <ArrowUpRight className="h-4 w-4 text-[#38BDF8]" />
                </Link>
              )}
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
