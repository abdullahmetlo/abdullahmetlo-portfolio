"use client";

import React, { useEffect, useRef, useState } from "react";
import { Mail, MapPin, Send, MessageSquare, AlertCircle, RefreshCw, Linkedin, Github } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

interface StatusMessage {
  code: number;
  type: "success" | "error";
  text: string;
}

export default function Contact() {
  const { profile } = portfolioData;
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<StatusMessage | null>(null);
  const successHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (submitted) successHeadingRef.current?.focus();
  }, [submitted]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setStatusMessage(null);

    // Never leave the visitor watching "Sending..." forever, and never
    // show success optimistically: only a genuine 200 confirms receipt.
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formState),
        signal: controller.signal,
      });

      const data = await response.json().catch(() => ({}));

      if (response.status === 200) {
        setSubmitted(true);
        setStatusMessage({
          code: 200,
          type: "success",
          text: data.message || "Message sent successfully!",
        });
        setFormState({ name: "", email: "", subject: "", message: "", honeypot: "" });
      } else if (response.status >= 400 && response.status < 500) {
        setStatusMessage({
          code: response.status,
          type: "error",
          text: data.message || `Client Error (${response.status}): Please verify your form inputs.`,
        });
      } else {
        setStatusMessage({
          code: response.status || 500,
          type: "error",
          text: data.message || `Server Error (${response.status || 500}): Unable to process message right now. Please email directly.`,
        });
      }
    } catch {
      setStatusMessage({
        code: 503,
        type: "error",
        text: controller.signal.aborted
          ? "Request timed out. Your message was not confirmed as sent. Please try again or contact via direct email."
          : "Service Unavailable (503): Network or connection failure. Please check your internet or contact via direct email.",
      });
    } finally {
      window.clearTimeout(timeout);
      setLoading(false);
    }
  };

  return (
    <section className="py-12 sm:py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#0072b1]/15 blur-[150px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Get In Touch
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-5xl mx-auto">
          {/* Contact Details (Left Column) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="bg-white/85 dark:bg-zinc-950/85 border border-slate-200/90 dark:border-zinc-800/90 rounded-2xl p-6 sm:p-8 shadow-lg dark:shadow-xl dark:shadow-black/80">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                Direct Communication
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#0072b1]/10 border border-[#0072b1]/30 flex items-center justify-center text-[#0072b1] dark:text-sky-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-zinc-500 font-mono">Direct Email</div>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-semibold text-slate-900 dark:text-white hover:text-[#0072b1] dark:hover:text-sky-400 transition-colors"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-600 dark:text-cyan-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-zinc-500 font-mono">Location</div>
                    <div className="text-sm font-semibold text-slate-900 dark:text-white">
                      {profile.location}
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="mt-8 pt-6 border-t border-slate-200 dark:border-zinc-900">
                <div className="text-xs text-slate-500 dark:text-zinc-500 font-mono mb-3">
                  Online Profiles
                </div>
                <div className="flex gap-3">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-[#0072b1]/60 text-xs font-medium text-slate-800 dark:text-zinc-200 hover:text-[#0072b1] dark:hover:text-white transition-all shadow-sm dark:shadow-none"
                  >
                    <Linkedin className="w-4 h-4 text-[#0072b1] dark:text-sky-400" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 text-xs font-medium text-slate-800 dark:text-zinc-200 hover:text-slate-900 dark:hover:text-white transition-all shadow-sm dark:shadow-none"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                </div>
                <a
                  href="https://www.linkedin.com/messaging/compose/?recipient=abdullahmetlo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 w-full inline-flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#0072b1] hover:bg-[#005f94] border border-[#0072b1] text-xs font-semibold text-white transition-all shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Message on LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form (Right Column) */}
          <div className="lg:col-span-7">
            <div className="bg-white/85 dark:bg-zinc-950/85 border border-slate-200/90 dark:border-zinc-800/90 rounded-2xl p-6 sm:p-8 shadow-lg dark:shadow-xl dark:shadow-black/80">
              {submitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-12 flex flex-col items-center justify-center text-center"
                >
                  <div className="contact-success-mark mb-4" aria-hidden="true">
                    <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none">
                      <circle cx="40" cy="40" r="34" className="contact-success-fill" />
                      <circle cx="40" cy="40" r="34" className="contact-success-track" />
                      <circle cx="40" cy="40" r="34" className="contact-success-circle" />
                      <path
                        d="M26 41.5 L36 51 L55 30"
                        className="contact-success-tick"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h4
                    ref={successHeadingRef}
                    tabIndex={-1}
                    className="contact-success-copy text-xl font-bold text-slate-900 dark:text-white mb-6 focus:outline-none"
                  >
                    Message Received!
                  </h4>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setStatusMessage(null);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs text-[#0072b1] dark:text-sky-400 hover:underline font-medium"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Send another message</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} aria-busy={loading} className="space-y-4">
                  {/* Status / Error Banner */}
                  {statusMessage && statusMessage.type === "error" && (
                    <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-700 dark:text-red-400 text-xs flex items-start gap-2.5 animate-fadeIn">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-500" />
                      <div className="flex-1">
                        <div className="font-semibold flex items-center gap-2 mb-0.5">
                          <span className="px-1.5 py-0.5 bg-red-500/20 rounded font-mono text-[11px]">
                            HTTP {statusMessage.code}
                          </span>
                          <span>{statusMessage.code >= 500 ? "Server Error" : "Validation Error"}</span>
                        </div>
                        <p className="text-slate-600 dark:text-zinc-300">{statusMessage.text}</p>
                      </div>
                    </div>
                  )}

                  {/* Anti-spam honeypot (hidden from human visitors) */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact_hp">Leave this empty</label>
                    <input
                      id="contact_hp"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formState.honeypot}
                      onChange={(e) => setFormState({ ...formState, honeypot: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                        Your Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={100}
                        value={formState.name}
                        onChange={(e) => {
                          setFormState({ ...formState, name: e.target.value });
                          if (statusMessage) setStatusMessage(null);
                        }}
                        placeholder="e.g. Alex Morgan"
                        className="w-full bg-slate-50 dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#0072b1] focus:ring-1 focus:ring-[#0072b1] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                        Your Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => {
                          setFormState({ ...formState, email: e.target.value });
                          if (statusMessage) setStatusMessage(null);
                        }}
                        placeholder="alex@company.com"
                        className="w-full bg-slate-50 dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#0072b1] focus:ring-1 focus:ring-[#0072b1] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      maxLength={150}
                      value={formState.subject}
                      onChange={(e) => {
                        setFormState({ ...formState, subject: e.target.value });
                        if (statusMessage) setStatusMessage(null);
                      }}
                      placeholder="Opportunity / Project Discussion"
                      className="w-full bg-slate-50 dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#0072b1] focus:ring-1 focus:ring-[#0072b1] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-700 dark:text-zinc-300 mb-1.5">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={5}
                      maxLength={5000}
                      value={formState.message}
                      onChange={(e) => {
                        setFormState({ ...formState, message: e.target.value });
                        if (statusMessage) setStatusMessage(null);
                      }}
                      placeholder="Tell me about the role, team, or project..."
                      className="w-full bg-slate-50 dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#0072b1] focus:ring-1 focus:ring-[#0072b1] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#0072b1] to-sky-600 hover:from-[#005f94] hover:to-sky-500 text-white font-bold py-3 px-6 rounded-xl shadow-md dark:shadow-lg dark:shadow-[#0072b1]/30 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                  >
                    {loading ? (
                      <span className="inline-flex items-center gap-2">
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Sending...</span>
                      </span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
