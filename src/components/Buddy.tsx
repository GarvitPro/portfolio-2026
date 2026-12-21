"use client";
import { useState, useRef, useEffect } from "react";
import { ArrowUp, ArrowUpRight, X, Mail } from "lucide-react";
import { answer, Answer } from "@/lib/guide";
import { profileData } from "@/data/profile";

function Pip() {
  return (
    <svg viewBox="0 0 90 84" aria-hidden="true" className="pip">
      <g
        stroke="#211910"
        strokeWidth="3.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path
          fill="#ff943c"
          d="M10 36Q7 15 13 7Q17 2 34 18Q45 15 56 18Q75 1 79 8Q84 17 80 36C94 65 73 76 45 76S-4 65 10 36Z"
        />
        <path
          fill="#ffb5a3"
          stroke="none"
          d="M15 29L16 14 26 22ZM64 22L75 14 76 29Z"
        />
        <path
          fill="#fff2d9"
          stroke="none"
          d="M9 54Q17 47 26 51 Q38 55 40 47Q45 41 50 47 Q54 55 64 51Q75 47 81 54 Q79 74 45 74Q11 74 9 54"
        />
        <path
          fill="none"
          d="M35 19l2 7M45 18v10M55 19l-2 7M36 53q4 7 9 0q5 7 9 0M43 49h4l-2 3Z M3 46l12 3M3 60l11 -4M87 46l-12 3M87 60l-11 -4"
        />
        <g className="eyes" stroke="none">
          <g fill="#211910">
            <ellipse cx="28" cy="42" rx="5" ry="6.5" />
            <ellipse cx="62" cy="42" rx="5" ry="6.5" />
          </g>
          <g fill="white">
            <circle cx="29" cy="40" r="2" />
            <circle cx="63" cy="40" r="2" />
          </g>
        </g>
        <g fill="#ff866c" stroke="none">
          <ellipse cx="24" cy="53" rx="5" ry="3" />
          <ellipse cx="66" cy="53" rx="5" ry="3" />
        </g>
        <path
          fill="#fff2d9"
          d="M17 74a10 10 0 0 1 20 0Q37 81 27 81T17 74M53 74a10 10 0 0 1 20 0Q73 81 63 81T53 74"
        />
      </g>
    </svg>
  );
}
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
        aria-label="Ask Pip about Garvit"
        aria-expanded={open}
        ref={trigger}
        onClick={() => set(!open)}
      >
        <Pip />
      </button>
      <div
        role="dialog"
        aria-label="Pip, résumé assistant"
        className="chat"
        hidden={!open}
      >
        <div className="chatTop">
          <Pip />
          <div>
            <strong>Pip</strong>
            <small>Garvit’s résumé assistant</small>
          </div>
          <button onClick={close} aria-label="Close chat">
            <X />
          </button>
        </div>
        <div className="log" ref={log} role="log" aria-live="polite">
          <div className="reply">
            Hi, I’m Pip! Ask me about Garvit’s work, skills or education.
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
