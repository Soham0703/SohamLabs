"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Download, Cpu } from "lucide-react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { profileData } from "@/data/profile";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "education", label: "Education", href: "/#education" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function Navbar({ resumeAvailable }: { resumeAvailable: boolean }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateActiveFromScroll = () => {
      setScrolled(window.scrollY > 16);

      if (pathname !== "/") {
        setActiveSection(pathname.startsWith("/projects") ? "projects" : "");
        return;
      }

      const sectionIds = NAV_LINKS.map((item) => item.id);
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;

      if (nearBottom) {
        setActiveSection(sectionIds[sectionIds.length - 1]);
        return;
      }

      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", updateActiveFromScroll, { passive: true });
    window.addEventListener("resize", updateActiveFromScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveFromScroll);
      window.removeEventListener("resize", updateActiveFromScroll);
    };
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full transition-all duration-300",
          scrolled
            ? "border-b border-slate-400/15 bg-[#06080F]/85 backdrop-blur-md"
            : "border-b border-transparent bg-[#06080F]/60 backdrop-blur-sm"
        )}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 focus-visible:rounded-md"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#38BDF8]/30 bg-[#0C111E] text-[#38BDF8] transition-colors group-hover:border-[#38BDF8]/60 group-hover:bg-[#38BDF8]/10">
              <Cpu className="h-4 w-4" />
            </span>
            <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-[#F8FAFC]">
              Soham<span className="text-[#38BDF8]">Labs</span>
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                    isActive
                      ? "text-[#38BDF8]"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  )}
                >
                  {item.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-0.5 left-3 h-0.5 rounded-full bg-[#38BDF8]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            {resumeAvailable ? (
              <a
                href={profileData.resumePublicPath}
                download={profileData.resumeFileName}
                className="hidden items-center gap-1.5 rounded-lg border border-[#38BDF8]/35 bg-[#38BDF8]/10 px-3.5 py-1.5 font-mono text-xs font-medium text-[#38BDF8] transition-colors hover:bg-[#38BDF8] hover:text-[#06080F] md:inline-flex"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Resume</span>
              </a>
            ) : (
              <Link
                href="/#resume"
                className="hidden items-center gap-1.5 rounded-lg border border-slate-400/20 bg-[#111829] px-3.5 py-1.5 font-mono text-xs font-medium text-[#F8FAFC] transition-colors hover:border-[#38BDF8]/40 hover:text-[#38BDF8] md:inline-flex"
              >
                <span>Resume</span>
              </Link>
            )}

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-400/15 bg-[#0C111E] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/40 hover:text-[#F8FAFC] md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => {
          setMobileOpen(false);
          requestAnimationFrame(() => menuButtonRef.current?.focus());
        }}
        links={NAV_LINKS}
        activeSection={activeSection}
        resumeAvailable={resumeAvailable}
      />
    </>
  );
}
