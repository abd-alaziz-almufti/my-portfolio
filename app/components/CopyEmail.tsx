"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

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

  const Icon = copied ? Check : Copy;
  return (
    <button type="button" onClick={copy} className="btn btn-line cursor-pointer">
      <Icon aria-hidden="true" size={17} strokeWidth={2.4} />
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
