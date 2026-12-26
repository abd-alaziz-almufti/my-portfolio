"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { MessageCircle, SendHorizontal, X } from "lucide-react";
import type { Content, Lang } from "../content";
import Logo from "./Logo";

type Message = { role: "user" | "assistant"; content: string };

function onScroll(callback: () => void) {
  window.addEventListener("scroll", callback, { passive: true });
  window.addEventListener("resize", callback);
  return () => {
    window.removeEventListener("scroll", callback);
    window.removeEventListener("resize", callback);
  };
}

/**
 * Floating assistant that answers visitors' questions from the site content.
 * The answers come from /api/assistant, which holds the API key on the server.
 */
export default function AssistantWidget({ lang, t }: { lang: Lang; t: Content["assistant"] }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // The button waits until the hero is behind, so it never covers the first screen.
  const pastHero = useSyncExternalStore(
    onScroll,
    () => window.scrollY > window.innerHeight * 0.5,
    () => false,
  );

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, busy, notice]);

  async function ask(question: string) {
    const text = question.trim();
    if (!text || busy) return;
    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setNotice(null);
    setBusy(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ lang, messages: next }),
      });
      if (res.status === 429) {
        setNotice(t.limit);
        return;
      }
      const data = (await res.json()) as { reply?: string };
      if (!res.ok || !data.reply) throw new Error("no reply");
      setMessages((m) => [...m, { role: "assistant", content: data.reply! }]);
    } catch {
      setNotice(t.error);
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  const answered = messages.some((m) => m.role === "assistant");

  return (
    <>
      {open && (
        <section
          id="site-assistant"
          role="dialog"
          aria-label={t.title}
          className="assistant-panel fixed bottom-24 end-4 z-50 flex w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl bg-mist shadow-2xl sm:end-6"
        >
          <div className="flex items-center gap-3.5 bg-deep px-5 py-4 text-on-deep">
            <Logo />
            <div className="min-w-0">
              <p className="strong leading-tight">{t.title}</p>
              <p className="mt-0.5 text-[0.8125rem] leading-tight text-muted-deep">{t.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                toggleRef.current?.focus();
              }}
              aria-label={t.close}
              className="-me-1 ms-auto grid h-10 w-10 cursor-pointer place-items-center rounded-xl transition-colors hover:bg-raised"
            >
              <X aria-hidden="true" size={18} />
            </button>
          </div>

          <div
            ref={listRef}
            data-lenis-prevent
            aria-live="polite"
            className="flex max-h-[min(420px,55vh)] min-h-[260px] flex-col gap-3 overflow-y-auto overscroll-contain px-4 py-4"
          >
            <p className="assistant-bubble assistant-bot">{t.greeting}</p>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {t.suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => ask(s)}
                    className="cursor-pointer rounded-full bg-paper px-3.5 py-1.5 text-start text-sm ring-1 ring-line transition-colors hover:bg-card hover:ring-ink"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) => (
              <p
                key={i}
                dir="auto"
                className={`assistant-bubble whitespace-pre-line ${m.role === "user" ? "assistant-user" : "assistant-bot"}`}
              >
                {m.content}
              </p>
            ))}

            {busy && (
              <p className="assistant-bubble assistant-bot assistant-typing" aria-label={t.thinking}>
                <span />
                <span />
                <span />
              </p>
            )}

            {notice && <p className="rounded-xl bg-apricot px-4 py-3 text-sm">{notice}</p>}

            {answered && !busy && (
              <a href="#contact" onClick={() => setOpen(false)} className="link self-start text-sm">
                {t.contactCta}
              </a>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="flex gap-2 border-t border-line p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.placeholder}
              maxLength={600}
              dir="auto"
              aria-label={t.placeholder}
              className="min-w-0 flex-1 rounded-xl border border-line bg-card px-4 py-2.5 text-base placeholder:text-muted focus:border-ink focus:outline-none sm:text-[0.9375rem]"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label={t.send}
              className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-xl bg-ink text-on-deep transition-opacity disabled:cursor-default disabled:opacity-40"
            >
              <SendHorizontal aria-hidden="true" size={18} className="rtl:-scale-x-100" />
            </button>
          </form>
          <p className="px-4 pb-3 text-center text-xs text-muted">{t.note}</p>
        </section>
      )}

      <button
        ref={toggleRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="site-assistant"
        aria-label={open ? t.close : t.open}
        className={`assistant-toggle fixed bottom-5 end-4 z-50 flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-raised px-4 text-on-deep shadow-lg ring-1 ring-white/20 transition-[opacity,visibility,translate,background-color] duration-300 hover:bg-edge sm:end-6 ${
          open || pastHero ? "visible opacity-100" : "invisible translate-y-3 opacity-0"
        }`}
      >
        {open ? <X aria-hidden="true" size={19} /> : <MessageCircle aria-hidden="true" size={19} />}
        <span className="hidden text-[0.9375rem] font-semibold sm:inline">{open ? t.close : t.open}</span>
      </button>
    </>
  );
}
