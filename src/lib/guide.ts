import { transactionApi } from "../data/projects";
import { profileData as p } from "../data/profile";
import { projectsData as projects, type ProjectEntry } from "../data/projects";
import {
  experiencesData as jobs,
  type ExperienceEntry,
} from "../data/experience";
import { skillsData } from "../data/skills";
import { certificationsData } from "../data/certifications";

export type Answer = {
  text: string;
  topic?: string;
  link?: string;
  label?: string;
  unknown?: boolean;
  compose?: boolean;
};
const fallback: Answer = {
  text: "I couldn’t find that in Garvit’s résumé or portfolio. You can send him your question directly.",
  unknown: true,
};
const aliases: Record<string, string> = {
  whats: "what is",
  hii: "hi",
  hiii: "hi",
  heyy: "hey",
  kya: "what",
  naam: "name",
  kon: "who",
  kaun: "who",
  kahan: "where",
  kaha: "where",
  collg: "college",
  insta: "instagram",
  cg: "cgpa",
  cgpae: "cgpa",
  gradution: "graduation",
  qualifications: "qualification",
  whos: "who is",
  wheres: "where is",
  whens: "when is",
  wht: "what",
  wat: "what",
  abt: "about",
  ur: "your",
  u: "you",
  pls: "please",
  plz: "please",
  clg: "college",
  collage: "college",
  collge: "college",
  univ: "university",
  univeristy: "university",
  cgp: "cgpa",
  cgap: "cgpa",
  gpa: "cgpa",
  skils: "skills",
  experiance: "experience",
  exp: "experience",
  internshp: "internship",
  projets: "projects",
  projetcs: "projects",
  linkdin: "linkedin",
  linkedln: "linkedin",
  garvith: "garvit",
  garvitt: "garvit",
  gravit: "garvit",
  btech: "b tech",
  passout: "pass out",
  yr: "year",
  grad: "graduation",
  genai: "generative ai",
};
function normalize(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/\bgarvits\b/g, "garvit")
    .replace(/\baroras\b/g, "arora")
    .replace(/[^a-z0-9+]+/g, " ")
    .trim()
    .split(" ")
    .map((word) => (Object.hasOwn(aliases, word) ? aliases[word] : word))
    .join(" ")
    .replace(/\be mail\b/g, "email")
    .replace(/\bgit hub\b/g, "github")
    .replace(/\blinked in\b/g, "linkedin")
    .replace(/\bc g p a\b/g, "cgpa")
    .replace(/\b(?:c plus plus|cpp)\b/g, "c++");
}
const includes = (q: string, s: string) =>
  (" " + q + " ").includes(" " + normalize(s) + " ");
const current = jobs.find((x) => /present/i.test(x.duration));
const education =
  p.degree + " at " + p.institution + ", " + p.institutionLocation + ".";
const graduation = "He expects to graduate in " + p.expectedGraduation + ".";
const grade = "His CGPA is " + p.cgpa + ".";
const bio =
  p.name +
  " is an AI engineer and software developer from " +
  p.hometown +
  ". He’s pursuing a " +
  education +
  (current
    ? " He’s also an " + current.role + " at " + current.organization + "."
    : "");
const welcome =
  "I’m Punch, Garvit Arora’s spider monkey and résumé assistant. I can tell you about his education, skills, internships and projects, or help you contact him.";
const skills = skillsData.flatMap((g) => g.skills);
const list = (items: string[]) => items.join("\n\n");

// Extra keywords supplement the names in the portfolio. Reordering entries never changes the mapping.
const projectHints: Record<string, RegExp> = {
  "quantum-rocket-quest":
    /quantum|rocket quest|qiskit|pygame|qubits?|arcade|\bgames?\b|entanglement|bell pair/,
  clipy:
    /\bclipy\b|open source|transcri(pt|ption)|speech model|screen recorder|download cancellation|\brust\b|\btauri\b|deepgram|elevenlabs|assemblyai/,
  "data-science-notebooks":
    /\bnotebooks\b|data science (notebook|project|repo)|numpy panda|titanic|house pric|housing data|restaurant|tips dataset|missing (data|values)|seaborn|matplotlib|colab/,
  "self-pruning-neural-network":
    /prun|sparsity|cifar|sigmoid|neural network|lambda|gates|l1 penalty|gating/,
  atomquest:
    /atom quest|hackathon|goal (setting|tracking)|quarterly|manager approval/,
  "credit-card-fraud-detection":
    /fraud|credit card|imbalanc|roc auc|f1 score|confusion matr/,
  deepsafe: /deep safe|deep ?fake|facial|face extraction|cnn/,
  "fitness-lifestyle-impact-analyzer": /fitness|lifestyle/,
};
const jobHints: Record<string, RegExp> = {
  "inventic-ai": /\binventic\b/,
  "drdo-irde":
    /drdo|irde|defen[cs]e|periscope|underwater|restoration|super resolution|dehradun|image processing|image enhancement/,
  greenheck: /green heck|manufactur|sap erp|bill of materials|\bbom\b/,
  sambandh: /sambandh|health foundation|operations intern/,
};
const title = (x: ProjectEntry) =>
  x.slug === "atomquest"
    ? "AtomQuest"
    : x.slug === "deepsafe"
      ? "DeepSafe"
      : x.title.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
function projectAnswer(x: ProjectEntry, q: string): Answer {
  const c = x.caseStudy,
    name = title(x);
  const repo = /github|source code|code link|\brepo\b|repository|^source$/.test(
      q,
    ),
    demo = /demo|live link|live site/.test(q);
  if (x.slug === "quantum-rocket-quest" && !repo) {
    const play =
      /install|download|launch|\bplay\b|controls|how .*run|demo|browser|windows/.test(
        q,
      );
    const lab = /\blab\b|challenges|sample|experiment/.test(q);
    const flight = /cannons?|collision|gates?|bell pair|entangle|measure/.test(
      q,
    );
    if (play || lab || flight || /hardware|offline|simulat/.test(q))
      return {
        topic: x.slug,
        text: play
          ? "It’s a desktop game. With Python 3.11–3.13 installed, download the repo and open Play.cmd on Windows. Or run python -m pip install . in a fresh virtual environment, then python -m quest. Press Enter, steer with WASD or arrows and hold Space to fire."
          : lab
            ? x.technicalDetails[2]
            : flight
              ? x.technicalDetails[1]
              : x.caseStudy.outcomes[1],
        link: play ? x.githubUrl : "/projects/" + x.slug,
        label: play ? "Get the game on GitHub" : "Read case study",
      };
  }
  if (
    (repo && !x.githubUrl) ||
    (demo && !x.demoOperational && !/simulat|how|real/.test(q))
  )
    return { ...fallback, topic: x.slug };
  const metrics = x.metrics?.map((m) => m.label + " " + m.value).join(" · ");
  if (
    /accuracy|precision|recall|f1 score|roc auc/.test(q) &&
    !metrics &&
    x.slug !== "credit-card-fraud-detection"
  )
    return { ...fallback, topic: x.slug };
  if (!repo && x.slug === "clipy") {
    if (/merged|accepted|upstream/.test(q))
      return {
        ...fallback,
        topic: x.slug,
        text: "Garvit’s commits are in his Clipy fork. I can’t confirm an upstream merge.",
      };
    const spacing =
      /(?<!programming )languages|spacing|japanese|providers|transcri/.test(q);
    const cancel = /cancel|download/.test(q);
    if (spacing || cancel) {
      const index = spacing ? 0 : 1;
      const source = x.sources?.[index];
      return {
        text: x.technicalDetails[index],
        topic: x.slug,
        link: source?.url,
        label: "View commit",
      };
    }
  }
  if (!repo && x.slug === "data-science-notebooks") {
    const index = /titanic|missing age|passenger|cabin/.test(q)
      ? 0
      : /hous/.test(q)
        ? 1
        : /tips|restaurant|plots/.test(q)
          ? 2
          : -1;
    if (index >= 0) {
      const source = x.sources?.[index === 2 ? 1 : 0];
      return {
        text: x.technicalDetails[index],
        topic: x.slug,
        link: source?.url,
        label: "View notebook",
      };
    }
  }
  let detail = x.summary;
  if (
    /stack|tools|technologies|languages|framework|built with|tech used|what did .*use|built using/.test(
      q,
    )
  )
    detail = x.technologies.join(", ");
  else if (/challenge|problem/.test(q)) detail = c.problem;
  else if (/learned|reflection|takeaway/.test(q))
    detail = c.reflections.join(" ");
  else if (/architect|pipeline|steps/.test(q))
    detail = list(c.architectureSteps.map((s) => s.title + " — " + s.detail));
  else if (/result|outcome|metric|performance|accuracy|sparsity/.test(q))
    detail = metrics ?? c.outcomes.join(" ");
  else if (/how|approach|implementation|detail|more/.test(q))
    detail = x.technicalDetails.join(" ");
  else if (repo) detail = "Here’s the GitHub repository.";
  else if (demo && x.demoOperational) detail = "Here’s the live demo.";
  else
    detail +=
      "\n\n" + x.technologies.join(", ") + (metrics ? "\n\n" + metrics : "");
  if (x.slug === "deepsafe" && !detail.includes("simulated") && !repo)
    detail += "\n\nThe Streamlit demo uses simulated predictions.";
  return {
    text: name + " — " + detail,
    topic: x.slug,
    link: repo
      ? x.githubUrl
      : demo && x.demoOperational
        ? x.demoUrl
        : "/projects/" + x.slug,
    label: repo
      ? "View code"
      : demo && x.demoOperational
        ? "Open demo"
        : "Read case study",
  };
}
function jobAnswer(x: ExperienceEntry, q: string): Answer {
  const heading = x.role + " at " + x.organization;
  const info = x.duration + " · " + x.location;
  let text =
    heading + "\n" + info + "\n\n" + x.responsibilities.slice(0, 2).join(" ");
  if (
    /\b(when|dates?|duration|how long|since|where|location|remote|city)\b/.test(
      q,
    )
  )
    text = heading + "\n" + info;
  else if (/skills|tools|tech stack|technologies|languages/.test(q))
    text = x.shortName + " — " + x.skillsDemonstrated.join(", ");
  else if (
    /responsibilities|what did|what does|work on|more|details|tasks/.test(q)
  )
    text = list([heading, info, x.responsibilities.join(" ")]);
  return { topic: x.id, text };
}
function educationAnswer(q: string): Answer | undefined {
  const facts: string[] = [];
  const campus =
    /college|university|\bsrm|campus|where .*stud|where .*pursu|institute|institution|where .*enrolled/.test(
      q,
    );
  const degree =
    /degree|course\b|branch|major|stream|b tech|csbs|speciali[sz]ation|program of study|what .*stud|what .*pursu|student|undergrad|qualification/.test(
      q,
    );
  const grad =
    /\bgraduat|finish .*stud|complete .*degree|pass out|passing year|batch|class of/.test(
      q,
    );
  if (degree || campus)
    facts.push(
      degree
        ? "Garvit is pursuing a " + education
        : "Garvit studies at " +
            p.institution +
            " (" +
            p.institutionShort +
            ") in " +
            p.institutionLocation +
            ".",
    );
  if (/\bcgpa\b|grade point|academic score|grades?\b|marks\b/.test(q))
    facts.push(grade);
  if (grad) facts.push(graduation);
  if (!facts.length && /education|academic|stud(y|ies|ying|ied)|school/.test(q))
    facts.push("Garvit is pursuing a " + education, grade, graduation);
  if (facts.length) return { text: facts.join(" "), topic: "education" };
}

export function answer(question: string, last?: string): Answer {
  const q = normalize(question);
  if (!q) return fallback;
  if (
    /^(?:contact|ask garvit directly|email garvit|message garvit|send a question|send a message|talk to garvit|send garvit (?:a |an )?(?:email|message|question))$/.test(
      q,
    )
  )
    return {
      text: "Send your question here. Garvit can reply by email.",
      compose: true,
    };
  const related = (text: string) => ({ text, topic: last });
  if (
    /^(hi+|hey+|hello+|help|yo|hola|namaste|good (morning|afternoon|evening))( punch| there)?$/.test(
      q,
    )
  )
    return related("Hi! " + welcome);
  if (
    /^(ok(ay)?|cool|nice|awesome|great|thank(s| you)|thx|ty|bye|goodbye)( so much| punch| a lot)?$/.test(
      q,
    )
  )
    return related(
      "Anytime! I’m here if you’d like to know more about Garvit.",
    );
  if (
    /^(?:hey |hi |hello )?(?:punch )?(how are you|how are you doing|how r you|hows it going|what is up)( punch| today)?$/.test(
      q,
    )
  )
    return related(
      "Doing great, thanks! I’m ready to help you get to know Garvit.",
    );
  if (
    /who (are|r) you|who is punch|what is punch|what animal are you|your name|what can (i ask|you do)|what are you\b|about punch|are you (a )?(bot|monkey|spider monkey|ai)/.test(
      q,
    )
  )
    return related(welcome);
  if (
    /^(who|what) is (he|garvit|garvit arora) (dating|married to|related to)|where .*right now|current whereabouts/.test(
      q,
    )
  )
    return fallback;
  if (
    (last === "data-science-notebooks" &&
      /ages?|cabin|passenger|tips|plots/.test(q)) ||
    /titanic.*ages?|ages?.*titanic/.test(q)
  )
    return projectAnswer(
      projects.find((x) => x.slug === "data-science-notebooks")!,
      q,
    );
  if (
    /\b(age|dob|birthday|born on|birth date|date of birth|how old|when was .*born|birth year)\b/.test(
      q,
    )
  )
    return {
      ...fallback,
      text: "Garvit hasn’t shared his age or birth date in his portfolio. You can ask him directly.",
    };
  if (
    /phone|mobile|whatsapp|contact (no|number)|personal number|call him/.test(q)
  )
    return {
      ...fallback,
      text:
        "Garvit doesn’t list a public phone number. You can email him at " +
        p.email +
        ".",
    };
  if (
    /salary|pay rate|stipend|street address|home address|residential address|years? (of )?experience|total experience|graduated from high school|compensation|fees|work permit|school marks|10th|12th|high school|parents|weather|hobb|favorite|favourite|passport|notice period|visa|relocat|hourly|manager name|mentor|private|password|married|speak|spoken|semester|year of study|which year is .* in|blood group|relationship|net worth|nationality|gender|instagram|twitter|relationship|marital|blood type|siblings|religion|nationality|height|weight|personal life|girlfriend|exact location|current address/.test(
      q,
    )
  )
    return fallback;
  if (
    /availability|available|can (he|garvit|you) (join|start)|open to|looking for (a )?(job|work)|free to/.test(
      q,
    ) &&
    !/resume|source code|demo|github/.test(q)
  )
    return {
      ...fallback,
      text: "Garvit is interested in AI and software engineering opportunities. He hasn’t listed his availability or a start date. You can ask him directly.",
    };

  if (
    /github projects|projects (on|from) github|github repos|new projects|recent projects|new additions/.test(
      q,
    )
  ) {
    const additions = projects.filter((x) => x.sources?.length);
    return {
      text: list(additions.map((x) => title(x) + " — " + x.summary)),
      link: "/#work",
      label: "View all work",
      topic: "additions",
    };
  }
  const ordinal = q.match(
    /^(?:(?:tell me (?:more )?about|show me|and|what about|what is) )?(?:the )?(first|second|third|fourth|fifth|sixth|seventh|eighth|last|\d+)(?: (?:one|project|internship))?$/,
  )?.[1];
  if (ordinal) {
    const index =
      ordinal === "last"
        ? -1
        : /^\d+$/.test(ordinal)
          ? Number(ordinal) - 1
          : [
              "first",
              "second",
              "third",
              "fourth",
              "fifth",
              "sixth",
              "seventh",
              "eighth",
            ].indexOf(ordinal);
    if (ordinal === "0") return fallback;
    const entry =
      last === "additions"
        ? projects.filter((x) => x.sources?.length).at(index)
        : last === "projects" || q.includes("project")
          ? projects.at(index)
          : undefined;
    if (entry) return projectAnswer(entry, q);
    const role =
      last === "jobs" || q.includes("internship") ? jobs.at(index) : undefined;
    if (role) return jobAnswer(role, q);
  }
  if (
    /fraud risk|risk (scor|engine|api)|transaction (risk|api)|\bflask\b|backend api|ml engine/.test(
      q,
    ) ||
    (last === "transaction-api" &&
      /github|repo|model|flag|threshold|how|more|score|branch/.test(q))
  ) {
    return {
      text: transactionApi.summary,
      link: transactionApi.url,
      label: "View Flask code",
      topic: "transaction-api",
    };
  }
  const project = projects.find(
    (x) =>
      includes(q, x.slug) ||
      includes(q, x.title) ||
      projectHints[x.slug]?.test(q),
  );
  const job = jobs.find(
    (x) =>
      includes(q, x.organization) ||
      includes(q, x.shortName) ||
      jobHints[x.id]?.test(q),
  );
  if (project) return projectAnswer(project, q);
  if (job) return jobAnswer(job, q);
  const previousProject = projects.find((x) => x.slug === last);
  if (
    previousProject?.slug === "quantum-rocket-quest" &&
    /controls|install|play|launch|challenges|lab|cannon|collision|hardware|measure|offline|how .*run|gates|browser/.test(
      q,
    )
  )
    return projectAnswer(previousProject, q);
  if (
    previousProject?.slug === "clipy" &&
    /which languages|what languages|spacing|merged|upstream|cancel|download|providers|japanese/.test(
      q,
    )
  )
    return projectAnswer(previousProject, q);
  const previousJob = jobs.find((x) => x.id === last);
  if (
    previousProject &&
    /\b(repo|repository|demo|source code|github link|code link|live link)\b/.test(
      q,
    ) &&
    !/his github|garvit github/.test(q)
  )
    return projectAnswer(previousProject, q);
  if (
    /\b(resume|cv|curriculum vitae)\b/.test(q) &&
    !/skills|projects|internships|education/.test(q)
  )
    return {
      text:
        p.name +
        "’s résumé includes his education, internships, projects, skills and certifications.",
      link: p.resumeUrl,
      label: "Open résumé",
    };
  if (
    /\b(github|linkedin|contact|email|mail|reach|connect|socials?|hire|hiring|collaborat\w*|get in touch|message|talk to)\b/.test(
      q,
    )
  ) {
    const git = q.includes("github"),
      li = q.includes("linkedin");
    const channels =
      git || li
        ? [
            git ? p.github : "",
            li ? p.linkedin : "",
            /email|mail/.test(q) ? p.email : "",
          ]
            .filter(Boolean)
            .join("\n")
        : "You can email Garvit at " + p.email + ".";
    return {
      text: channels,
      compose: !git && !li,
      link: git ? p.github : li ? p.linkedin : undefined,
      label: git ? "Open GitHub" : li ? "Open LinkedIn" : undefined,
    };
  }
  if (
    /certif|credential|courses|scaler|salesforce|sap generative|google data/.test(
      q,
    )
  ) {
    const specific = certificationsData.filter(
      (x) =>
        includes(q, x.title) ||
        includes(q, x.issuer) ||
        includes(q, x.title.split(" ")[0]),
    );
    return {
      text: list(
        (specific.length ? specific : certificationsData).map(
          (x) => x.title + " — " + x.issuer + ", " + x.date,
        ),
      ),
    };
  }
  if (/what year is .* in|which year .*studying|what year .*studying/.test(q))
    return {
      ...fallback,
      text: graduation + " His current year of study isn’t listed.",
    };
  const study = educationAnswer(q);
  if (study) return study;
  if (
    previousJob &&
    /^(where|where was (it|that)|location|which city|which location|where was that located)$/.test(
      q,
    )
  )
    return jobAnswer(previousJob, q);
  if (/^(where|when) (is|was) (it|that)$/.test(q) && last === "education")
    return educationAnswer(q.startsWith("when") ? "graduation" : "college")!;
  if (
    /hometown|home town|grew up|lives?\b|born|where .*from|based|reside|where (is|does) (garvit|he|arora)$|where (?:is )?garvit arora$|\blocation\b|city|country|state is|belongs? to|native place|where .*stay|from where|gurugram|gurgaon/.test(
      q,
    ) &&
    !/(work|job|intern)/.test(q)
  )
    return {
      text:
        "Garvit grew up in " +
        p.hometown +
        ". He studies in " +
        p.institutionLocation +
        ".",
    };
  if (
    /full name|real name|his name|garvit (ka )?name|garvit arora name|^name$|last name|surname|first name|^name of/.test(
      q,
    )
  )
    return { text: "His full name is " + p.name + "." };
  if (
    /what (is|does) .*working on|current (intern|role|job|company|employer|position|work)|latest intern|currently (work|doing|intern|employed)|working (now|currently|at|for)|where .*work|where .*interning|where .*employed|where .*job|where .*intern at|what .*doing these days|what .*doing (now|right now|currently)|what is (he|garvit) doing$|present role|job title|who .*work for|is he working/.test(
      q,
    ) &&
    !/(worked|previous|before|past|project)/.test(q) &&
    current
  )
    return jobAnswer(current, q);
  if (
    last === "education" &&
    /^(and )?(when|where|what year|which year|more|tell me more|what about his marks)$/.test(
      q,
    )
  )
    return educationAnswer(
      q.includes("when") || q.includes("year") ? "graduation" : "education",
    )!;
  if (
    /^(and )?(where|when|what else|how|why|what about (the )?(tech )?stack|what did he do|how long|tell me more|more|details|what skills|what tools|results|what was his role|location|what technologies|what did he learn|what about that|what language|how does it work|what did he use|tools|tech stack|stack|technologies|metrics|outcomes|responsibilities)$|\b(there|that internship|that project|its stack|built it|about it|this internship|how did it|did it|what is it|when was it|where was it|it built|it use|what about it|that role|that company|that one|those results|this project|which tools|what stack|what tech|what technologies|did he use|how long|(?:what (?:were|are) the )?(?:results|outcomes|metrics|accuracy|challenges|approach|implementation|architecture|pipeline|responsibilities)|how did he build|what was the accuracy|what challenges|tell me more about it)\b/.test(
      q,
    )
  ) {
    if (previousJob) return jobAnswer(previousJob, q);
    if (previousProject) return projectAnswer(previousProject, q);
  }
  if (last === "bio" && /^(more|tell me more|what else)$/.test(q))
    return answer("experience");
  if (/how many (internships|jobs|companies|places)/.test(q))
    return {
      text:
        "Garvit lists " +
        jobs.length +
        " internships — " +
        jobs.map((x) => x.shortName).join(", ") +
        ".",
    };
  if (/how many projects/.test(q))
    return {
      text:
        "Garvit has " +
        projects.length +
        " featured projects — " +
        projects.map(title).join(", ") +
        ".",
    };
  if (/programming languages?|languages|can .*code in|coding language/.test(q))
    return {
      text:
        "His résumé lists " +
        skillsData
          .find((g) => g.id === "languages")
          ?.skills.map((s) => s.name)
          .join(", ") +
        ". He’s also used TypeScript for AtomQuest and the Fitness Lifestyle Impact Analyzer.",
    };
  if (/\b(eda|exploratory data analysis)\b/.test(q))
    return {
      text: "Garvit used exploratory data analysis at Sambandh Health Foundation and in his credit card fraud detection project.",
    };
  if (/computer vision/.test(q))
    return {
      text: "At DRDO–IRDE, Garvit built a Python pipeline to improve underwater periscope imagery. He also built DeepSafe, a prototype using OpenCV and TensorFlow for face extraction and CNN training.",
    };
  const matches = [
    ...new Set(
      skills
        .filter(
          (s) => includes(q, s.name) || includes(q, s.name.replace(/\./g, "")),
        )
        .map((s) => s.name),
    ),
  ];
  if (matches.length) {
    const examples = projects.filter((x) =>
      x.technologies.some((t) =>
        matches.some((m) => normalize(t) === normalize(m)),
      ),
    );
    const roles = jobs.filter((x) =>
      x.skillsDemonstrated.some((t) => matches.includes(t)),
    );
    const facts = ["Garvit lists " + matches.join(", ") + " among his skills."];
    if (roles.length)
      facts.push(
        "He used " +
          matches
            .filter((m) => roles.some((x) => x.skillsDemonstrated.includes(m)))
            .join(", ") +
          " at " +
          roles.map((x) => x.shortName).join(", ") +
          ".",
      );
    if (examples.length)
      facts.push(
        "Related projects include " + examples.map(title).join(", ") + ".",
      );
    if (examples.length === 1 && /project|built|used|experience/.test(q))
      return projectAnswer(examples[0], q);
    return {
      text: facts.join(" "),
      topic: examples.length === 1 ? examples[0].slug : undefined,
      ...(examples.length === 1
        ? { link: "/projects/" + examples[0].slug, label: "Read case study" }
        : {}),
    };
  }
  if (/\baccuracy\b/.test(q)) return answer("self pruning results");
  if (/interest|passion|focus|looking for|goals|opportunit|aspiration/.test(q))
    return {
      text:
        p.contactCopy[0].replace("I'm", "Garvit is") +
        "\n\n" +
        p.technicalInterests.join("\n"),
    };
  if (/projects?|portfolio|built|build|made|showcase|created|developed/.test(q))
    return {
      text: list(
        projects.map((x) => title(x) + (x.subtitle ? " — " + x.subtitle : "")),
      ),
      link: "/#work",
      label: "View work",
      topic: "projects",
    };
  if (
    /intern|experience|career|employment|worked|job|work history|companies|professional background|his work|garvit work|^work$/.test(
      q,
    )
  )
    return {
      text: list(
        jobs.map((x) => x.shortName + " · " + x.role + "\n" + x.duration),
      ),
      link: "/#experience",
      label: "View experience",
      topic: "jobs",
    };
  if (
    /skills?|tech stack|tool|technolog|framework|expertise|proficient|strength|machine learning|analytics|full stack|\bml\b|good at|what (skills|technologies) .*know|can .*code/.test(
      q,
    )
  )
    return {
      text: list(
        skillsData.map(
          (s) =>
            s.title.split(" & Project")[0] +
            " — " +
            s.skills.map((t) => t.name).join(", "),
        ),
      ),
    };
  if (
    /who (is|s) (garvit|he)\b|about (him|garvit|yourself)$|background|introduce|summary|overview|what does (he|garvit|garvit arora) do( for (work|a living))?$|what is (garvit|he|garvit arora)$|garvit who|^garvit( arora)?$|profession|occupation|basic (details|info)|^(tell me about|details about|info about) (him|garvit|garvit arora)$|describe (him|garvit)|bio\b|profile|^about$|what do you do|^tell me more$|what do you know about garvit$/.test(
      q,
    )
  )
    return { text: bio, topic: "bio" };
  if (/\bai\b|artificial intelligence/.test(q))
    return {
      text: "Garvit works on AI prototypes at Inventic.ai. His prior work includes computer vision research at DRDO and projects in neural network pruning, fraud detection and deepfake detection.",
    };
  return fallback;
}
