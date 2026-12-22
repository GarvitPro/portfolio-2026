"use client";
import { useState, useRef, useEffect } from "react";
import { ArrowUp, ArrowUpRight, X, Mail } from "lucide-react";
import { answer, Answer } from "@/lib/guide";
import { loadSearch, needsSearch } from "@/lib/punch-ai";
import { profileData } from "@/data/profile";

import { Punch } from "./Punch";
import { submitQuestion } from "@/lib/contact";
function Forward({ q, expanded }: { q: string; expanded: boolean }) {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  const [draft, setDraft] = useState(q);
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
  const sendable = status !== "sent";
  return (
    <form
      className="direct"
      onSubmit={async (e) => {
        e.preventDefault();
        if (!sendable || busy) return;
        const form = new FormData(e.currentTarget);
        const question = String(form.get("question") ?? "").trim();
        if (!question || form.get("website")) {
          set("invalid");
          field.current?.focus();
          return;
        }
        set("sending");
        try {
          const email = String(form.get("email")).trim();
          const result = await submitQuestion(question, email, accessKey);
          set(
            result === 202
              ? "sent"
              : result === 429
                ? "limited"
                : result === 400 || result === 422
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
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          readOnly={status === "sent"}
          disabled={busy}
          placeholder="What would you like to ask Garvit?"
        />
      </label>
      {!accessKey && (
        <small>
          Delivery is unreliable right now. Please use the email link below for
          important questions.
        </small>
      )}
      {sendable && (
        <>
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
            {accessKey ? "Web3Forms" : "FormSend"} processes your question and
            reply address.
          </small>
          <button disabled={busy}>
            <Mail size={16} />
            {busy ? "Sending…" : "Send to Garvit"}
          </button>
        </>
      )}
      {status === "sent" && (
        <small className="queued" role="status">
          The email service accepted your question. Inbox delivery is
          unconfirmed.
        </small>
      )}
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
          I couldn’t confirm submission. Your question is still here.
        </small>
      )}
      {(!accessKey ||
        !sendable ||
        status === "failed" ||
        status === "limited") && (
        <a
          href={
            "mailto:" +
            profileData.email +
            "?subject=Portfolio%20question&body=" +
            encodeURIComponent(draft)
          }
        >
          Email {profileData.email} <ArrowUpRight size={15} />
        </a>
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
  const [thinking, setThinking] = useState(false);
  async function ask(question: string) {
    const q = question.trim();
    if (!q || thinking) return;
    const last = turns.at(-1)?.a.topic;
    let a = answer(q, last?.split("|")[0]);
    if (input.current) input.current.value = "";
    if (needsSearch(q, a, last)) {
      setThinking(true);
      try {
        const search = await loadSearch();
        a = search(q, last);
      } catch {
        // The built-in guide still works if the model cannot load.
      } finally {
        setThinking(false);
      }
    }
    add((prev) => [...prev, { q, a }]);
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
            <small>Résumé guide · On-device AI</small>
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
              "Why hire Garvit?",
              "Compare AtomQuest and DeepSafe",
              "Experience",
              "Projects",
              "Skills",
              "Education",
              "Contact",
            ].map((s) => (
              <button disabled={thinking} key={s} onClick={() => ask(s)}>
                {s}
              </button>
            ))}
          </div>
        </div>
        {thinking && (
          <small role="status" className="px-4 py-1">
            Searching the portfolio on your device…
          </small>
        )}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            ask(input.current?.value || "");
          }}
        >
          <input
            ref={input}
            placeholder={
              thinking ? "Searching Garvit’s work…" : "Ask about Garvit…"
            }
            aria-label="Ask about Garvit"
            maxLength={500}
          />
          <button disabled={thinking} aria-label="Send question">
            <ArrowUp size={19} />
          </button>
        </form>
      </div>
    </aside>
  );
}
