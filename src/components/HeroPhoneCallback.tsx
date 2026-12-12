"use client";

import { ArrowRight, Phone } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function HeroPhoneCallback() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = phone.trim();
    if (!/^[+\d\s()-]{8,18}$/.test(cleaned)) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    setError("");
    router.push(`/contact?phone=${encodeURIComponent(cleaned)}`);
  }

  return (
    <div className="mt-7 max-w-md mx-auto">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex items-center gap-1.5 sm:gap-2 rounded-full bg-[#ffffff] border border-[#e1e1e1] p-1.5 pl-3.5 sm:pl-4 shadow-[var(--shadow-xl)] focus-within:border-[#030302] craft-transition"
      >
        <Phone className="w-4 h-4 text-[#41413f] shrink-0" aria-hidden="true" />
        <input
          type="tel"
          inputMode="tel"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            if (error) setError("");
          }}
          placeholder="Enter phone number"
          aria-label="Enter your phone number"
          className="flex-1 min-w-0 bg-transparent py-2 text-[16px] text-[#030302] placeholder:text-[#bebbba] focus:outline-none"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#030302] text-[#ffffff] px-4 sm:px-6 py-2.5 text-sm font-semibold hover:bg-[#41413f] hover:shadow-[var(--shadow-sm)] craft-transition cursor-pointer shrink-0 min-h-[40px]"
        >
          <span>Go</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </form>
      {error && (
        <p role="alert" className="mt-2 text-xs font-medium text-[#ff4500]">
          {error}
        </p>
      )}
    </div>
  );
}
