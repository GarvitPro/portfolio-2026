"use client";
import { useState, useRef, useEffect } from "react";
import { ArrowUp, ArrowUpRight, X, Mail } from "lucide-react";
import { answer, Answer } from "@/lib/guide";
import { profileData } from "@/data/profile";

import { Punch } from "./Punch";
function Forward({ q, expanded }: { q: string; expanded: boolean }) {
  const [show, reveal] = useState(expanded);
  const [status, set] = useState<
    "idle" | "sending" | "sent" | "invalid" | "limited" | "failed"
  >("idle");
  const busy = status === "sending";
  const field = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    if (show && !expanded) field.current?.focus();
  }, [show, expanded]);
  if (!show)
    return (
      <button className="forward" onClick={() => reveal(true)}>
        <Mail size={15} /> Ask Garvit directly
      </button>
    );
  if (status === "sent")
    return (
      <strong className="queued" role="status">
        Your question is queued for Garvit. He can reply to your email.
      </strong>
    );
  return (
    <form
      className="direct"
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy) return;
        const form = new FormData(e.currentTarget);
        const question = String(form.get("question") ?? "").trim();
        if (!question) {
          set("invalid");
          field.current?.focus();
          return;
        }
        set("sending");
        try {
          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              email: String(form.get("email")).trim(),
              question,
              website: form.get("website"),
            }),
            signal: AbortSignal.timeout(18000),
          });
          set(
            res.status === 202
              ? "sent"
              : res.status === 429
                ? "limited"
                : res.status === 400 || res.status === 422
                  ? "invalid"
                  : "failed",
          );
        } catch {
          set("failed");
        }
      }}
    >
      <label>
        Your question
        <textarea
          ref={field}
          name="question"
          rows={3}
          maxLength={500}
          required
          defaultValue={q}
          disabled={busy}
          placeholder="What would you like to ask Garvit?"
        />
      </label>
      <label>
        Your reply email
        <input
          type="email"
          name="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="you@example.com"
          disabled={busy}
        />
      </label>
      <input
        type="text"
        hidden
        tabIndex={-1}
        name="website"
        autoComplete="off"
        aria-hidden="true"
      />
      <small>
        FormSend forwards only this question and your email to Garvit.
      </small>
      <button disabled={busy}>
        <Mail size={16} />
        {busy ? "Sending…" : "Send to Garvit"}
      </button>
      {status === "limited" && (
        <small role="alert">Please wait a minute before sending again.</small>
      )}
      {status === "invalid" && (
        <small role="alert">
          Check your email address and question, then try again.
        </small>
      )}
      {status === "failed" && (
        <small role="alert">
          I couldn’t confirm delivery. Try again later or contact{" "}
          {profileData.email}.
        </small>
      )}
    </form>
  );
}
export default function Buddy() {
  const [open, set] = useState(false),
    [turns, add] = useState<{ q: string; a: Answer }[]>([]);
  const log = useRef<HTMLDivElement>(null),
    input = useRef<HTMLInputElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) {
      input.current?.focus({ preventScroll: true });
      const panel = log.current;
      if (panel) {
        const turn =
          panel.querySelectorAll<HTMLElement>(".turn")[turns.length - 1];
        panel.scrollTop = turn ? turn.offsetTop - 16 : 0;
      }
    }
  }, [open, turns]);
  function ask(question: string) {
    const q = question.trim();
    if (!q) return;
    add((prev) => [...prev, { q, a: answer(q, prev.at(-1)?.a.topic) }]);
    if (input.current) input.current.value = "";
  }
  function close() {
    set(false);
    trigger.current?.focus();
  }
  return (
    <aside
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <button
        className="pet"
        aria-label="Ask Punch about Garvit"
        aria-expanded={open}
        ref={trigger}
        onClick={() => set(!open)}
      >
        <Punch />
        <span className="ask-punch">Ask Punch</span>
      </button>
      <div
        role="dialog"
        aria-label="Punch, résumé assistant"
        className="chat"
        hidden={!open}
      >
        <div className="chatTop">
          <Punch avatar />
          <div>
            <strong>Punch</strong>
            <small>Garvit’s résumé assistant</small>
          </div>
          <button onClick={close} aria-label="Close chat">
            <X />
          </button>
        </div>
        <div className="log" ref={log} role="log" aria-live="polite">
          <div className="reply">
            Hi, I’m Punch, Garvit’s spider monkey! Ask me about his work, skills
            or education.
          </div>
          {turns.map(({ q, a }, i) => (
            <div key={i} className="turn">
              <div className="question">{q}</div>
              <div className="reply">
                {a.text}
                {a.link && (
                  <a
                    onClick={() => {
                      if (a.link?.startsWith("/#")) close();
                    }}
                    href={a.link}
                  >
                    {a.label}
                    <ArrowUpRight size={16} />
                  </a>
                )}
                <Forward
                  q={a.compose ? "" : q}
                  expanded={Boolean(a.unknown || a.compose)}
                />
              </div>
            </div>
          ))}
          <div className="chips">
            {[
              "About Garvit",
              "Experience",
              "Projects",
              "Skills",
              "Education",
              "Contact",
            ].map((s) => (
              <button key={s} onClick={() => ask(s)}>
                {s}
              </button>
            ))}
          </div>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input.current?.value || "");
          }}
        >
          <input
            ref={input}
            placeholder="Ask about Garvit…"
            aria-label="Ask about Garvit"
            maxLength={500}
          />
          <button aria-label="Send question">
            <ArrowUp size={19} />
          </button>
        </form>
      </div>
    </aside>
  );
}
