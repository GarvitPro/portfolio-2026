// Web3Forms public form ID. This alias only accepts submissions for Punch.
const formId =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
  "5d6a65e8-e7f4-44a0-9d44-cd54ba1c263d";

export async function submitQuestion(question: string, email: string) {
  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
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
  return data?.success === true ? 202 : 502;
}
