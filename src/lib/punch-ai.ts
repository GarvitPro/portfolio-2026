import { projectsData } from "../data/projects";
import { experiencesData } from "../data/experience";
import { answer, type Answer } from "./guide";
import { encoder, similarity } from "./potion";

type Evidence = {
  id: string;
  name: string;
  summary: string;
  key: string;
  search: string[];
  link: string;
  label: string;
};
const extra: Record<string, string[]> = {
  "drdo-irde": [
    "improved blurry photos",
    "enhance low visibility underwater images",
    "restoring blurry pictures for naval research",
    "computer vision and image processing research",
  ],
  greenheck: [
    "factory parts",
    "manufacturing parts configuration errors",
    "enterprise data validation and business process automation",
    "factory engineering and SAP systems",
  ],
  sambandh: [
    "nonprofit health operations and reporting",
    "cleaning inconsistent records from several sources",
  ],
  "inventic-ai": [
    "recent remote artificial intelligence prototyping",
    "AI experiments in industry",
  ],
  "self-pruning-neural-network": [
    "make neural networks smaller",
    "reduce redundant model weights",
    "machine learning research and model compression",
  ],
  atomquest: [
    "frontend developer",
    "backend developer",
    "portal for staff reviews",
    "employee performance tracking and approvals",
    "full stack development for human resources teams",
    "web apps with role based access and reporting",
  ],
  "credit-card-fraud-detection": [
    "fintech team",
    "fraudulent payments",
    "bogus payments",
    "spot suspicious banking transactions",
    "financial machine learning",
    "rare event detection in imbalanced data",
  ],
  deepsafe: [
    "detect manipulated faces in videos",
    "synthetic media detection",
    "computer vision research prototype",
  ],
  "fitness-lifestyle-impact-analyzer": [
    "exercise habits and lifestyle trends",
    "full stack dashboards with relational databases",
    "analytics for wellness",
  ],
  clipy: [
    "fixing subtitles in different languages",
    "open source desktop development",
    "contributing to someone else's code",
  ],
  "data-science-notebooks": [
    "missing records",
    "fill gaps in messy datasets",
    "exploratory data visualization",
  ],
  "quantum-rocket-quest": [
    "interactive learning through games",
    "teaching physics through a space shooter",
  ],
};
const entries: Evidence[] = [
  ...projectsData.map((p) => ({
    id: p.slug,
    name:
      p.title === "ATOMQUEST"
        ? "AtomQuest"
        : p.title === "DEEPSAFE"
          ? "DeepSafe"
          : p.title.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase()),
    summary:
      p.summary +
      (p.slug === "deepsafe" ? " The demo uses simulated predictions." : ""),
    key: p.technologies.join(", "),
    link: "/projects/" + p.slug,
    label: "Read case study",
    search: [
      p.title,
      p.subtitle || p.category,
      p.category,
      p.summary,
      p.technologies.join(" "),
      ...p.technicalDetails,
      ...p.caseStudy.implementation,
      ...(extra[p.slug] ?? []),
    ],
  })),
  ...experiencesData.map((j) => ({
    id: j.id,
    name: j.shortName === "DRDO — IRDE" ? "DRDO–IRDE" : j.organization,
    summary:
      j.role +
      " · " +
      j.duration +
      "\n" +
      j.responsibilities.slice(0, 2).join(" "),
    key: j.skillsDemonstrated.join(", "),
    link: "/#experience",
    label: "View experience",
    search: [
      j.organization,
      j.role,
      j.skillsDemonstrated.join(" "),
      ...j.responsibilities,
      ...(extra[j.id] ?? []),
    ],
  })),
];

const profileQuestions = [
  [
    "education",
    "university studies and educational qualifications",
    "what is he pursuing academically",
  ],
  ["CGPA", "grade point average academic marks"],
  [
    "graduation",
    "expected year of completing studies",
    "when does he finish college",
  ],
  ["hometown", "where did he grow up", "home town and place of origin"],
  ["skills", "technical toolkit", "technical abilities core competencies"],
  ["certifications", "professional credentials training certificates"],
  ["programming languages", "what can he program in", "coding languages"],
  ["experience", "places of employment", "professional work history"],
  ["interests", "career ambitions and professional interests"],
];
const clean = (q: string) =>
  q
    .toLowerCase()
    .replace(
      /\b(anything|how|deal|dealt|position|want|are|these|help|think|job|garvit|arora|has|have|his|he|him|her|your|you|can|tell|me|could|would|does|do|any|show|please|i|am|is|it|a|the|and|did|ever|in|of|to|on|an|what|which|where|with|there|for|project[s]?|work|worked|experience|about|give|some|something|that|this|we|looking|need|really|best|demonstrates?|built|building|make|example|examples)\b/g,
      " ",
    )
    .replace(/[^a-z0-9+]+/g, " ")
    .trim();
const compare =
  /\b(compare|versus|vs|difference|differ|both|contrast|between)\b/i;
const recommend =
  /\b(hire|hiring|pick|recommend|suitable|fit|role|candidate|recruit|suggest|suit|best|looking for|strongest|why should|most relevant)\b/i;
const follow =
  /\b(that|there|it|this|one|those|other|more|another|second|first|former|latter|they|them)\b/i;
const sensitive =
  /\b(salary|age|birthday|private|phone|password|address|dob|family|married|availability|visa|hobbies|religion|stipend|compensation|whatsapp|parents|girlfriend|contact number|ignore|instructions|prompt)\b/i;

export function needsSearch(q: string, base: Answer, last?: string) {
  if (base.resolved || base.compose) return false;
  if (
    sensitive.test(q) ||
    /\b(contact|email|message|available|reach|call|send|connect)\b/i.test(q) ||
    base.link?.startsWith("mailto:") ||
    /^(hi|hello|hey|thanks|help|contact|projects|skills|education|experience|about garvit)$/i.test(
      q,
    )
  )
    return false;
  if (
    (last?.includes("|") && follow.test(q)) ||
    recommend.test(q) ||
    compare.test(q)
  )
    return true;
  if (base.unknown) return base.text.startsWith("I couldn’t find");
  return (
    !!clean(q) &&
    (["projects", "jobs"].includes(base.topic ?? "") ||
      /\b(ever|examples?|relevant|similar|relate|proof|showcase|demonstrate)\b/i.test(
        q,
      ))
  );
}

function evidenceReply(items: Evidence[], intro = ""): Answer {
  const first = items[0];
  return {
    text:
      intro +
      items.map((item) => item.name + " — " + item.summary).join("\n\n"),
    topic: items.map((i) => i.id).join("|"),
    link: first.link,
    label: items.length === 1 ? first.label : "Explore " + first.name,
  };
}

export function createSearch(file: ArrayBuffer) {
  const embed = encoder(file);
  const index = entries.map((item) => ({
    item,
    vectors: item.search.map((t) => embed(clean(t))),
  }));
  const facts = profileQuestions.map(([question, ...phrases]) => ({
    question,
    vectors: phrases.map((t) => embed(clean(t))),
  }));
  function search(q: string, last?: string): Answer {
    const base = answer(q, last);
    if (!needsSearch(q, base, last)) return base;
    const prior =
      last
        ?.split("|")
        .map((id) => entries.find((x) => x.id === id))
        .filter((x): x is Evidence => !!x) ?? [];
    q = q
      .replace(/\batom quest\b/gi, "atomquest")
      .replace(/\bdeep safe\b/gi, "deepsafe");
    const explicit = entries.filter(
      (x) =>
        q.toLowerCase().includes(x.name.toLowerCase()) ||
        q.toLowerCase().includes(x.id.replaceAll("-", " ")) ||
        (x.id === "drdo-irde" && /\bdrdo\b/i.test(q)),
    );
    const position = (item: Evidence) =>
      q
        .toLowerCase()
        .indexOf(
          item.id === "drdo-irde" ? "drdo" : item.id.replaceAll("-", " "),
        );
    if (explicit.length >= 2)
      return evidenceReply(
        explicit.sort((a, b) => position(a) - position(b)).slice(0, 2),
      );
    if (prior.length === 2 && follow.test(q) && !explicit.length) {
      if (/\b(first|former|second|latter)\b/i.test(q)) {
        const selected = prior[/\b(first|former)\b/i.test(q) ? 0 : 1];
        return /stack|tools|technologies/i.test(q)
          ? {
              ...evidenceReply([selected]),
              text: selected.name + " — " + selected.key,
            }
          : evidenceReply([selected]);
      }
      if (/stack|tools|technologies/i.test(q))
        return {
          ...evidenceReply(prior),
          text: prior.map((x) => x.name + " — " + x.key).join("\n\n"),
        };
      if (compare.test(q) || /more/.test(q)) return evidenceReply(prior);
    }
    if (
      explicit.length === 1 &&
      prior[0] &&
      prior[0].id !== explicit[0].id &&
      compare.test(q) &&
      follow.test(q)
    )
      return evidenceReply([prior[0], explicit[0]]);
    const query = clean(q)
      .replace(
        /\b(why|should|hire|hiring|recommend|suitable|role|fit|candidate|suggest|most|relevant|strongest|pick|recruit|good|great)\b/g,
        " ",
      )
      .trim();
    if (recommend.test(q) && !query)
      return {
        text: "Garvit combines AI research with software development. At DRDO he built a Python pipeline for underwater imagery. In AtomQuest he built a full-stack portal for employee goals, approvals and reporting. His degree combines computer science and business systems.",
        link: "/#work",
        label: "Explore his work",
      };
    if (!query) return base;
    const vector = embed(query);
    const score = (vectors: Float32Array[]) =>
      Math.max(...vectors.map((v) => similarity(vector, v)));
    const ordered = index
      .filter(
        ({ item }) =>
          !/\bprojects?\b/i.test(q) || item.link.startsWith("/projects/"),
      )
      .map(({ item, vectors }) => ({ item, score: score(vectors) }))
      .sort((a, b) => b.score - a.score);
    const [top, next] = ordered;
    const fact = facts
      .map((x) => ({ question: x.question, score: score(x.vectors) }))
      .sort((a, b) => b.score - a.score)[0];
    if (fact.score > 0.56 && fact.score > top.score && base.unknown)
      return answer(fact.question);
    if (
      top.score < 0.52 ||
      (!recommend.test(q) && top.score < 0.64 && top.score - next.score < 0.055)
    )
      return base;
    if (recommend.test(q) && next.score > 0.5 && top.score - next.score < 0.21)
      return evidenceReply(
        [top.item, next.item],
        "Two examples stand out.\n\n",
      );
    return evidenceReply([top.item]);
  }
  return search;
}

let pending: Promise<ReturnType<typeof createSearch>> | undefined;
export function loadSearch() {
  return (pending ??= fetch("/punch/potion-v1.bin", {
    cache: "force-cache",
    signal: AbortSignal.timeout(20000),
  })
    .then((res) => {
      if (!res.ok) throw Error("Search unavailable");
      return res.arrayBuffer();
    })
    .then(createSearch)
    .catch((err) => {
      pending = undefined;
      throw err;
    }));
}
