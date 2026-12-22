// Web3Forms public form ID. This alias only accepts submissions for Punch.
const formId =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
  "5d6a65e8-e7f4-44a0-9d44-cd54ba1c263d";

// Keep accidental repeats out of the inbox across all chat turns in this tab.
let nextSendAt = 0;
let inFlight = false;
export function isMeaningful(message: string) {
  const words = message.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  const content = words.filter(
    (w) =>
      !/^(hi+|hey+|hello|test(ing)?|thanks?|ok|okay|punch|garvit|bro|please|123+|lol)$/.test(
        w,
      ),
  );
  return (
    message.trim().length >= 10 &&
    new Set(content).size >= 2 &&
    content.some((w) => w.length >= 3)
  );
}

export async function submitQuestion(question: string, email: string) {
  if (!isMeaningful(question)) return 400;
  if (inFlight || Date.now() < nextSendAt) return 429;
  inFlight = true;
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      redirect: "error",
      body: JSON.stringify({
        access_key: formId,
        from_name: "Punch",
        subject: "Punch · New question from garvitarora.me",
        email,
        message: question,
      }),
      signal: AbortSignal.timeout(18000),
    });
    if (!res.ok) return res.status;
    const data = await res.json();
    if (data?.success !== true) return 502;
    nextSendAt = Date.now() + 60000;
    return 202;
  } finally {
    inFlight = false;
  }
}
