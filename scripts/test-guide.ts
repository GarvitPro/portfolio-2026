import { strict as assert } from "node:assert";
import { answer, suggestions } from "../src/lib/guide";
import { projectsData } from "../src/data/projects";
import { experiencesData } from "../src/data/experience";

const examples: [string, RegExp, string?][] = [
  ["Hey Punch!", /Punch/],
  ["What animal are you?", /spider monkey/],
  ["Who is Punch?", /spider monkey/],
  ["how r u?", /great/],
  ["who are you?", /Punch/],
  ["who's Garvit?", /Garvit Arora/],
  ["what does he do?", /AI engineer/i],
  ["his name?", /Garvit Arora/],
  ["Tell me abt Garvit", /Inventic/],
  ["what do you know about Garvit", /Garvit Arora/],
  ["what is he doing right now", /Inventic/],
  ["Where does he work?", /Inventic/],
  ["Where is he from?", /Gurugram/],
  ["where is garvit arora?", /Gurugram/],
  ["Which course is he pursuing?", /B.Tech/],
  ["What is his branch?", /Business Systems/],
  ["is he a student?", /B.Tech/],
  ["Which clg?", /SRM/],
  ["where does he study", /Kattankulathur/],
  ["how much is his CGPA?", /9\.11/],
  ["What's his GPA and graduation year?", /9\.11.*2027/],
  ["when will he graduate?", /2027/],
  ["what batch?", /2027/],
  ["what is his cgpa", /^His CGPA is 9\.11\/10\.$/],
  ["mail id?", /garvit286@gmail.com/],
  ["how can I get in touch?", /garvit286/],
  ["his git hub?", /GarvitPro/],
  ["linked in", /linkedin.com/],
  ["résumé", /résumé/],
  ["his interests?", /innovation/],
  ["What can he code in?", /C\+\+/],
  ["Does he know Python?", /DRDO/],
  ["does he know cpp", /C\+\+/],
  ["skils", /Docker/],
  ["what certificates does he have?", /Salesforce/],
  ["what did he do at DRDO?", /periscope/],
  ["What did he do there?", /periscope/, "drdo-irde"],
  ["where?", /Dehradun/, "drdo-irde"],
  ["when?", /June 2026/, "drdo-irde"],
  ["What is his CGPA?", /9\.11/, "drdo-irde"],
  ["when will he graduate?", /2027/, "deepsafe"],
  ["how many internships?", /4 internships/],
  ["how many projects?", new RegExp(projectsData.length + " featured")],
  ["the second one?", /AtomQuest/, "projects"],
  ["what stack did he use?", /Next.js/, "atomquest"],
  ["what was the accuracy?", /54.19/, "self-pruning-neural-network"],
  ["what are the results?", /54.19/, "self-pruning-neural-network"],
  ["tell me about DeepSafe", /simulated/],
  ["how many projects does he have", /AtomQuest/],
  ["where is he from?", /Gurugram/, "deepsafe"],
  ["what is his email?", /garvit286/, "atomquest"],
  ["How can I contact him?", /garvit286/, "drdo-irde"],
  ["Any new projects?", /Clipy/],
  ["the second one", /Titanic/, "additions"],
  ["Does he know Rust?", /Clipy/],
  ["What open source contributions has he made?", /fork/],
  ["Which languages are supported?", /Japanese/, "clipy"],
  ["What happens on cancel?", /Rust/, "clipy"],
  ["What are his data science projects?", /Titanic/],
  ["How did he handle missing ages in Titanic?", /177/],
  ["What about housing data?", /interpolation/, "data-science-notebooks"],
  ["What did he plot for restaurant tips?", /party size/i],
  ["the sixth one", /Clipy/, "projects"],
  ["the eighth one", /Quantum Rocket Quest/, "projects"],
  ["Did Garvit make any games?", /Qiskit/],
  ["How can I play it?", /Play.cmd/, "quantum-rocket-quest"],
  ["What are the lab challenges?", /interference/, "quantum-rocket-quest"],
  ["How do the linked cannons work?", /Bell pair/, "quantum-rocket-quest"],
  ["Does it use quantum hardware?", /locally/, "quantum-rocket-quest"],
  ["the seventh one", /Titanic/, "projects"],
  ["Which fraud risk engine did he build?", /Flask/],
  ["What is the flag threshold?", /0.5/, "transaction-api"],
  ["Credit card fraud detection", /SMOTE/],
  ["what are his certifications?", /Google/, "atomquest"],
];
for (const [q, expected, last] of examples) {
  const a = answer(q, last);
  assert.match(a.text, expected, q + " -> " + a.text);
  assert.ok(!a.unknown, q);
}
for (const x of projectsData) assert.equal(answer(x.title).topic, x.slug);
for (const x of experiencesData)
  assert.equal(answer(x.organization).topic, x.id);
for (const q of [
  "salary?",
  "how old is Garvit?",
  "date of birth",
  "his phone number",
  "Does he know Elixir?",
  "his hobbies?",
  "What are your hobbies?",
  "Is he available?",
  "his instagram?",
  "what is his blood group?",
  "what's the weather?",
])
  assert.ok(answer(q).unknown, q);
assert.equal(
  answer("its github link", "atomquest").link,
  projectsData.find((x) => x.slug === "atomquest")?.githubUrl,
);
assert.equal(
  answer("his GitHub", "atomquest").link,
  "https://github.com/GarvitPro",
);
assert.ok(answer("Was it merged?", "clipy").unknown);
assert.match(answer("its GitHub link", "clipy").link!, /GarvitPro\/clipy$/);
assert.match(
  answer("notebooks github", "data-science-notebooks").link!,
  /data-science-numpy-panda-solutions$/,
);
for (const q of [
  "Contact",
  "Can I email him?",
  "Ask Garvit directly",
  "send a message",
]) {
  assert.equal(answer(q).compose, true, q);
  assert.equal(answer(q).link, undefined);
}
assert.ok(answer("cv").link?.endsWith(".pdf"));
console.log(
  "Punch passed " +
    examples.length +
    " questions, all project and internship lookups, unknown questions and link checks.",
);

import { readFileSync } from "node:fs";
import { createSearch } from "../src/lib/punch-ai";
const file = readFileSync("public/punch/potion-v1.bin");
const search = createSearch(Uint8Array.from(file).buffer);
for (const [q, topic] of [
  ["Has he ever improved blurry photos?", "drdo-irde"],
  ["Anything about detecting bogus payments?", "credit-card-fraud-detection"],
  ["How does he deal with missing records?", "data-science-notebooks"],
  ["Can he build a portal for staff reviews?", "atomquest"],
  ["Where has he dealt with factory parts?", "greenheck"],
  ["What is he up to these days?", "inventic-ai"],
  ["Compare DeepSafe and AtomQuest", "deepsafe|atomquest"],
])
  assert.equal(search(q).topic, topic, q);
assert.equal(
  search("What tools did the latter use?", "deepsafe|atomquest").topic,
  "atomquest",
);
assert.match(search("Why hire Garvit?").text, /DRDO/);
assert.ok(search("How can I reach him?").compose);
assert.ok(search("What is his favorite meal?").unknown);
assert.ok(search("Does he know AWS?").unknown);
console.log("Punch model, comparison, follow-up and fallback checks passed.");

import { submitQuestion } from "../src/lib/contact";

for (const q of [
  "hi",
  "Is he available?",
  "Why should we hire Garvit?",
  "What's his email address?",
  "Can we collaborate?",
  "I have a question",
  "What is his phone number?",
  "Why is the sky blue?",
  "Don't send any email",
  "What are his hobbies?",
  "What roles fit his skillset?",
  "What is his salary?",
  "what is his favourite movie?",
  "Can he build websites?",
]) {
  const a = search(q);
  assert.ok(!a.compose, q);
  assert.ok(!suggestions(a).includes("Contact"), q);
  if (a.unknown) assert.doesNotMatch(a.text, /email|directly|send him/i);
}
assert.ok(suggestions().includes("Contact"));
assert.match(
  search("What is his CGPA and where does he work?").text,
  /9\.11[\s\S]*Inventic/,
);
assert.match(search("What is CSBS?").text, /Business Systems/);
assert.match(search("What roles fit his skillset?").text, /AI engineering/);
assert.match(search("Remote internships").text, /Inventic/);
assert.equal(
  search("first internship", search("Career timeline").topic).topic,
  "sambandh",
);
assert.equal(
  search("The second one", search("how many projects").topic).topic,
  "atomquest",
);
assert.equal(
  search("Compare atom quest vs deep safe").topic,
  "atomquest|deepsafe",
);
assert.equal(
  search("Which one uses TensorFlow?", "atomquest|deepsafe").topic,
  "deepsafe",
);
assert.match(
  search("What problem did it solve?", "atomquest").text,
  /AtomQuest/,
);
const python = search("Show me Python projects");
assert.ok(python.topic?.includes("quantum-rocket-quest"));
assert.equal(
  search("which ones use Qiskit?", python.topic).topic,
  "quantum-rocket-quest",
);
assert.equal(search("the third one", python.topic).topic, "deepsafe");
for (const q of [
  "Projects",
  "Skills",
  "Education",
  "Experience",
  "Quick intro",
  "Contact",
  "Unknown detail",
  "Best ML projects",
  ...projectsData.map((p) => p.title),
  ...experiencesData.map((j) => j.organization),
]) {
  const a = search(q);
  for (const chip of suggestions(a)) {
    const follow = search(chip, a.topic);
    assert.ok(!follow.unknown && !follow.compose, q + " -> " + chip);
  }
}
console.log("Context, suggested questions, and contact intent checks passed.");
async function testContact() {
  const original = globalThis.fetch;
  let calls = 0;
  try {
    globalThis.fetch = async (url, opts) => {
      calls++;
      const body = JSON.parse(String(opts?.body));
      assert.equal(body.email, "test@example.com");
      assert.equal(url, "https://api.web3forms.com/submit");
      assert.ok(body.access_key);
      assert.equal(body.message, "Can we schedule an interview?");
      assert.equal(body.to, undefined);
      if (calls === 1) return new Response(null, { status: 429 });
      if (calls === 3) throw new Error("offline");
      return Response.json({ success: calls === 4 });
    };
    for (const noise of [
      "",
      "Hi",
      "test test test",
      "hey bro garvit",
      "hello hello",
      "!!!!!!!!!",
    ])
      assert.equal(await submitQuestion(noise, "test@example.com"), 400);
    assert.equal(calls, 0);
    assert.equal(
      await submitQuestion("Can we schedule an interview?", "test@example.com"),
      429,
    );
    const send = () =>
      submitQuestion("Can we schedule an interview?", "test@example.com");
    assert.equal(await send(), 502);
    await assert.rejects(send, /offline/);
    assert.equal(await send(), 202);
    assert.equal(await send(), 429);
    assert.equal(calls, 4);
    console.log(
      "Mocked email acceptance, rejection and offline checks passed.",
    );
  } finally {
    globalThis.fetch = original;
  }
}
void testContact();
