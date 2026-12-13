"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
  AlertCircle,
} from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FadeUp } from "@/components/ui/MotionPrimitives";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { profileData } from "@/data/profile";
import { isConfiguredUrl } from "@/lib/utils";

type FormStatus = "idle" | "submitting" | "success" | "error";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");

  const formEndpoint = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT?.trim() || "";
  const hasEmail = Boolean(profileData.email);
  const hasGithub = isConfiguredUrl(profileData.githubUrl);
  const hasLinkedin = isConfiguredUrl(profileData.linkedinUrl);

  async function handleCopyEmail() {
    if (!profileData.email) return;
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback("");

    // Honeypot anti-spam check
    if (honeypot.trim().length > 0) {
      return;
    }

    if (name.trim().length < 2) {
      setStatus("error");
      setFeedback("Please enter your name (at least 2 characters).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(senderEmail.trim())) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    if (message.trim().length < 10) {
      setStatus("error");
      setFeedback("Please enter a message of at least 10 characters.");
      return;
    }

    if (formEndpoint) {
      try {
        setStatus("submitting");
        const res = await fetch(formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: senderEmail.trim(),
            message: message.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error("Submission failed");
        }

        setStatus("success");
        setFeedback("Message sent successfully. Thank you for reaching out.");
        setName("");
        setSenderEmail("");
        setMessage("");
      } catch {
        setStatus("error");
        setFeedback(
          "Unable to send via the form endpoint. Please try direct email instead."
        );
      }
      return;
    }

    if (profileData.email) {
      const subject = encodeURIComponent(
        `[SohamLabs Inquiry] From ${name.trim()}`
      );
      const body = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
      );
      window.location.href = `mailto:${profileData.email}?subject=${subject}&body=${body}`;
      setStatus("success");
      setFeedback("Opening your email client with a pre-filled draft.");
      return;
    }

    setStatus("error");
    setFeedback(
      "Contact endpoint and email address are not configured yet in src/data/profile.ts or .env."
    );
  }

  return (
    <section id="contact" className="scroll-mt-16 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="07"
          eyebrow="Contact"
          title="Connect for AI/ML engineering roles & collaborations."
          description="Direct channels for technical recruiters, engineering managers, and collaborators."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <FadeUp className="space-y-4 lg:col-span-5">
            <div className="surface-card rounded-2xl p-6">
              <div className="font-mono text-xs uppercase tracking-wider text-[#38BDF8]">
                Direct Channels
              </div>

              <div className="mt-5 space-y-3.5">
                {/* Email */}
                <div className="rounded-xl border border-slate-400/12 bg-[#06080F]/70 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 text-sm font-medium text-[#F8FAFC]">
                      <Mail className="h-4 w-4 text-[#38BDF8]" />
                      <span>Email</span>
                    </div>
                    {hasEmail ? (
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-400/20 bg-[#111829] px-2.5 py-1 font-mono text-[11px] text-[#94A3B8] transition-colors hover:border-[#38BDF8]/40 hover:text-[#F8FAFC]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3 w-3 text-[#10B981]" />
                            <span className="text-[#10B981]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    ) : null}
                  </div>
                  {hasEmail ? (
                    <a
                      href={`mailto:${profileData.email}`}
                      className="mt-2 block break-all font-mono text-xs text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
                    >
                      {profileData.email}
                    </a>
                  ) : (
                    <p className="mt-2 font-mono text-xs text-[#64748B]">
                      Not configured yet — set <code>email</code> in{" "}
                      <code>src/data/profile.ts</code>
                    </p>
                  )}
                </div>

                {/* GitHub */}
                <div className="rounded-xl border border-slate-400/12 bg-[#06080F]/70 p-4">
                  <div className="flex items-center gap-2.5 text-sm font-medium text-[#F8FAFC]">
                    <Github className="h-4 w-4 text-[#38BDF8]" />
                    <span>GitHub</span>
                  </div>
                  {hasGithub ? (
                    <a
                      href={profileData.githubUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block break-all font-mono text-xs text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
                    >
                      {profileData.githubUrl}
                    </a>
                  ) : (
                    <p className="mt-2 font-mono text-xs text-[#64748B]">
                      Not configured yet — set <code>githubUrl</code> in{" "}
                      <code>src/data/profile.ts</code>
                    </p>
                  )}
                </div>

                {/* LinkedIn */}
                <div className="rounded-xl border border-slate-400/12 bg-[#06080F]/70 p-4">
                  <div className="flex items-center gap-2.5 text-sm font-medium text-[#F8FAFC]">
                    <Linkedin className="h-4 w-4 text-[#38BDF8]" />
                    <span>LinkedIn</span>
                  </div>
                  {hasLinkedin ? (
                    <a
                      href={profileData.linkedinUrl!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block break-all font-mono text-xs text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
                    >
                      {profileData.linkedinUrl}
                    </a>
                  ) : (
                    <p className="mt-2 font-mono text-xs text-[#64748B]">
                      Not configured yet — set <code>linkedinUrl</code> in{" "}
                      <code>src/data/profile.ts</code>
                    </p>
                  )}
                </div>

                {/* Location */}
                <div className="rounded-xl border border-slate-400/12 bg-[#06080F]/70 p-4">
                  <div className="flex items-center gap-2.5 text-sm font-medium text-[#F8FAFC]">
                    <MapPin className="h-4 w-4 text-[#38BDF8]" />
                    <span>Location</span>
                  </div>
                  <p className="mt-2 font-mono text-xs text-[#94A3B8]">
                    {profileData.location}
                  </p>
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Inquiry Form */}
          <FadeUp delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-2xl p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[#F8FAFC]">
                  Send a Message
                </h3>
                <span className="font-mono text-[11px] text-[#64748B]">
                  {formEndpoint
                    ? "Form endpoint active"
                    : hasEmail
                      ? "Opens mailto draft"
                      : "Awaiting contact config"}
                </span>
              </div>

              {/* Honeypot field hidden from users */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  aria-hidden="true"
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs text-[#94A3B8]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or Engineer Name"
                    className="w-full rounded-lg border border-slate-400/20 bg-[#06080F] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs text-[#94A3B8]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full rounded-lg border border-slate-400/20 bg-[#06080F] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-[#94A3B8]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, project questions, or interview availability..."
                  className="w-full resize-y rounded-lg border border-slate-400/20 bg-[#06080F] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:outline-none"
                />
              </div>

              {feedback ? (
                <div
                  role="status"
                  className={`mt-4 flex items-start gap-2 rounded-lg border px-3.5 py-2.5 text-xs ${
                    status === "success"
                      ? "border-[#10B981]/30 bg-[#10B981]/10 text-[#10B981]"
                      : "border-amber-400/30 bg-amber-400/10 text-amber-300"
                  }`}
                >
                  <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>{feedback}</span>
                </div>
              ) : null}

              <div className="mt-6 flex items-center justify-between gap-4">
                <MagneticButton
                  type="submit"
                  variant="primary"
                  disabled={status === "submitting"}
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {status === "submitting"
                      ? "Sending..."
                      : formEndpoint
                        ? "Send Message"
                        : "Compose Email"}
                  </span>
                </MagneticButton>
              </div>
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
