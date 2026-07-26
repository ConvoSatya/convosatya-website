"use client";

import React, { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function RequestAccessModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    useCase: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
      setIsSuccess(false);
      setFormData({ name: "", email: "", useCase: "" });
      setError("");
      document.body.style.overflow = "hidden";
    };

    window.addEventListener("open-access-modal", handleOpen);
    return () => window.removeEventListener("open-access-modal", handleOpen);
  }, []);

  const closeViaEsc = (e: KeyboardEvent) => {
    if (e.key === "Escape") closeModal();
  };

  useEffect(() => {
    if (isOpen) {
      window.addEventListener("keydown", closeViaEsc);
    } else {
      window.removeEventListener("keydown", closeViaEsc);
    }
    return () => window.removeEventListener("keydown", closeViaEsc);
  }, [isOpen]);

  const closeModal = () => {
    setIsOpen(false);
    document.body.style.overflow = "unset";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const res = await fetch("/api/request-access", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setIsSuccess(true);
      } else {
        const data = await res.json();
        setError(data.error || "Something went wrong.");
      }
    } catch (err) {
      setError("Failed to submit request. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={closeModal}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-[22.5rem] rounded-[26px] bg-gradient-to-b from-white/15 via-white/5 to-transparent p-px animate-in zoom-in-95 duration-300">
      <div className="rounded-[25px] bg-[#17161d]/95 px-6 py-10 text-center shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        <button
          onClick={closeModal}
          aria-label="Close"
          className="absolute right-4 top-4 cursor-pointer p-1.5 text-white/40 transition-colors hover:text-white"
        >
          <X size={18} />
        </button>

        {isSuccess ? (
          <>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10">
              <svg className="h-7 w-7 text-emerald-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="mt-5 text-[26px] font-bold tracking-[-0.02em] text-white">
              Request sent
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/60">
              We&apos;ll email you soon.
            </p>
          </>
        ) : (
          <>
            <h2 className="text-[26px] font-bold tracking-[-0.02em] text-white">
              Request access
            </h2>
            <p className="mt-2 text-sm leading-6 text-white/60">
              We&apos;ll email you when you&apos;re approved.
            </p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-3 text-left">
              <input
                required
                type="text"
                aria-label="Name"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-[#2EC4B6]/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-[#2EC4B6]/10"
              />
              <input
                required
                type="email"
                aria-label="Email"
                placeholder="Your email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-[#2EC4B6]/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-[#2EC4B6]/10"
              />
              <input
                type="text"
                aria-label="Use case (optional)"
                placeholder="What will you use it for? (optional)"
                value={formData.useCase}
                onChange={(e) => setFormData({ ...formData, useCase: e.target.value })}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-3 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-[#2EC4B6]/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-[#2EC4B6]/10"
              />

              {error && (
                <div className="rounded-xl border border-red-400/40 bg-red-500/10 p-2.5 text-xs leading-5 text-red-100">
                  {error}
                </div>
              )}

              <button
                disabled={isSubmitting}
                type="submit"
                className="mt-1 w-full cursor-pointer rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 shadow-[0_10px_30px_-8px_rgba(255,255,255,0.25)] transition hover:-translate-y-0.5 hover:bg-slate-100 hover:shadow-[0_14px_36px_-8px_rgba(255,255,255,0.3)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Request access"}
              </button>
            </form>
          </>
        )}
      </div>
      </div>
    </div>
  );
}
