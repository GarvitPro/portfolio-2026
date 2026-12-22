// Use exactly one provider. A timeout can occur after acceptance.
export async function submitQuestion(
  question: string,
  email: string,
  accessKey?: string,
) {
  const res = await fetch(
    accessKey ? "https://api.web3forms.com/submit" : "/api/contact",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      redirect: "error",
      body: JSON.stringify(
        accessKey
          ? {
              access_key: accessKey,
              from_name: "Punch",
              subject: "Punch · New question from garvitarora.me",
              email,
              message: question,
            }
          : { email, question, website: "" },
      ),
      signal: AbortSignal.timeout(18000),
    },
  );
  if (!accessKey || !res.ok) return res.status;
  const data = await res.json();
  return data?.success === true ? 202 : 502;
}
