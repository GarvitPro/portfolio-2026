import { profileData } from "@/data/profile";

// This is an instance-local backstop. The provider also filters spam.
const recent = new Map<string, number>();
export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (
    !origin ||
    origin !== new URL(request.url).origin ||
    request.headers.get("content-type")?.split(";")[0].trim() !==
      "application/json"
  )
    return new Response(null, { status: 403 });

  const size = Number(request.headers.get("content-length") ?? Infinity);
  if (!Number.isFinite(size) || size > 4096)
    return new Response(null, { status: 413 });
  const { email, question, website } =
    (await request.json().catch(() => null)) ?? {};
  if (
    website ||
    typeof email !== "string" ||
    email.length > 254 ||
    !/^[a-zA-Z0-9._%+'-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email) ||
    typeof question !== "string" ||
    !question.trim() ||
    question.length > 500
  )
    return new Response(null, { status: 400 });

  const now = Date.now();
  for (const [id, time] of recent) if (now - time >= 60000) recent.delete(id);
  const id = request.headers.get("x-real-ip") || email.toLowerCase();
  if (recent.has(id) || recent.size >= 8)
    return new Response(null, {
      status: 429,
      headers: { "Retry-After": "60" },
    });
  recent.set(id, now);

  try {
    const res = await fetch("https://formsend.co/functions/handleSubmission", {
      method: "POST",
      redirect: "error",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _email: profileData.email,
        _subject: "Punch · New question from garvitarora.me",
        email,
        message: question.trim(),
      }),
      signal: AbortSignal.timeout(12000),
    });
    if (res.ok) {
      const data = await res.json();
      if (
        data?.success === true &&
        data.is_spam === false &&
        data.email?.queued === 1
      )
        return new Response(null, { status: 202 });
      if (data?.is_spam === true) return new Response(null, { status: 422 });
    }
  } catch {
    // Never retry automatically. Delivery may already be queued.
  }
  return new Response(null, { status: 502 });
}
