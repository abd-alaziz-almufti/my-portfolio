"use client";

import { useEffect, useRef, useState } from "react";

/** Copies the address, for visitors whose browser has no mail app behind mailto links. */
export default function CopyEmail({ email, label, done }: { email: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return; // the mail link beside this button still works
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button type="button" onClick={copy} className="inline-link min-h-11 cursor-pointer">
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
