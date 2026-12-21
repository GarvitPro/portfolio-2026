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
function Forward({
  q,
  enabled,
  collapsed = false,
}: {
  q: string;
  enabled: boolean;
  collapsed?: boolean;
}) {
  const [show, reveal] = useState(!collapsed);
  const [status, set] = useState("idle");
  const href =
    "mailto:" +
    profileData.email +
    "?subject=Portfolio%20question&body=" +
    encodeURIComponent("Hi Garvit,\n\n" + q + "\n\nThanks!");
  if (!show)
    return (
      <button className="forward" onClick={() => reveal(true)}>
        <Mail size={14} /> Ask Garvit directly
      </button>
    );
  if (status === "sent") return <strong>Question sent to Garvit.</strong>;
  return (
    <>
      {enabled && status !== "failed" ? (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const email = new FormData(e.currentTarget).get("email");
            set("sending");
            try {
              const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, question: q }),
              });
              set(res.ok ? "sent" : "failed");
            } catch {
              set("failed");
            }
          }}
        >
          <input
            type="email"
            name="email"
            placeholder="Your reply email"
            aria-label="Your reply email"
            required
            maxLength={254}
          />
          <button disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send"}
          </button>
        </form>
      ) : (
        <>
          {status === "failed" && <p>Sending failed. Try your email app.</p>}
          <a href={href}>
            <Mail size={15} /> Open email draft
          </a>
          <small>{profileData.email}</small>
        </>
      )}
    </>
  );
}
export default function Buddy({ enabled }: { enabled: boolean }) {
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
      {open && (
        <div role="dialog" aria-label="Pip, résumé assistant" className="chat">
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
                  {(a.unknown || i === turns.length - 1) && (
                    <Forward q={q} enabled={enabled} collapsed={!a.unknown} />
                  )}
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
      )}
    </aside>
  );
}
