"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { fastTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  external?: boolean;
  download?: boolean | string;
  className?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}

const variantClasses = {
  primary:
    "bg-[#38BDF8] text-[#06080F] font-medium hover:bg-[#5ccbfa] shadow-[0_0_24px_rgba(56,189,248,0.2)]",
  secondary:
    "border border-slate-400/20 bg-[#111829] text-[#F8FAFC] hover:border-[#38BDF8]/50 hover:bg-[#151e34]",
  ghost:
    "border border-transparent text-[#94A3B8] hover:text-[#F8FAFC] hover:bg-[#111829]/70",
};

export function MagneticButton({
  href,
  onClick,
  children,
  variant = "primary",
  external = false,
  download,
  className,
  disabled = false,
  type = "button",
  ariaLabel,
}: MagneticButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm transition-colors disabled:pointer-events-none disabled:opacity-50",
    variantClasses[variant],
    className
  );

  if (href && !disabled) {
    if (external || download) {
      return (
        <motion.a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          download={download}
          aria-label={ariaLabel}
          whileHover={{ y: -1.5 }}
          whileTap={{ scale: 0.985 }}
          transition={fastTransition}
          className={classes}
        >
          {children}
        </motion.a>
      );
    }

    return (
      <motion.div
        whileHover={{ y: -1.5 }}
        whileTap={{ scale: 0.985 }}
        transition={fastTransition}
        className="inline-flex"
      >
        <Link href={href} aria-label={ariaLabel} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      whileHover={disabled ? undefined : { y: -1.5 }}
      whileTap={disabled ? undefined : { scale: 0.985 }}
      transition={fastTransition}
      className={classes}
    >
      {children}
    </motion.button>
  );
}
