import { profileData } from "@/data/profile";
const recent = new Map<string, number>();
export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY,
    from = process.env.PORTFOLIO_FROM;
  if (!key || !from) return new Response(null, { status: 503 });
  if (
    request.headers.get("origin") !== new URL(request.url).origin ||
    !request.headers.get("content-type")?.startsWith("application/json")
  )
    return new Response(null, { status: 403 });
  if (Number(request.headers.get("content-length") ?? Infinity) > 4096)
    return new Response(null, { status: 413 });
  const { email, question } = (await request.json().catch(() => null)) ?? {};
  if (
    typeof email !== "string" ||
    email.length > 254 ||
    !/^[^\s@<>,;]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email) ||
    typeof question !== "string" ||
    !question.trim() ||
    question.length > 500
  )
    return new Response(null, { status: 400 });
  const now = Date.now();
  for (const [id, time] of recent) if (now - time >= 60000) recent.delete(id);
  const id = request.headers.get("x-real-ip") || email.toLowerCase();
  if (recent.has(id) || recent.size >= 8)
    return new Response(null, { status: 429 });
  recent.set(id, now);
  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + key,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [profileData.email],
        subject: "Question from your portfolio",
        reply_to: email,
        text: question + "\n\nReply to " + email,
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (result.ok) return new Response(null, { status: 204 });
  } catch {}
  return new Response(null, { status: 502 });
}
