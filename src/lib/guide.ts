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
  resolved?: boolean;
};
const fallback: Answer = {
  text: "I couldn’t find that in Garvit’s résumé or portfolio. Try a project name, a skill, or a question about his internships.",
  unknown: true,
};
const aliases: Record<string, string> = {
  prj: "project",
  projs: "projects",
  proj: "project",
  interns: "internships",
  uni: "university",
  githhub: "github",
  atomqest: "atomquest",
  deepsfe: "deepsafe",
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
  "I’m Punch, Garvit Arora’s spider monkey and résumé assistant. I can compare his projects and explain his skills, internships and education.";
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

function singleAnswer(question: string, last?: string): Answer {
  const q = normalize(question)
    .replace(/^(?:hey |hi |hello )?punch /, "")
    .replace(/^please /, "");
  if (!q) return fallback;
  if (
    /^(?:(?:please|can i|could i|let me|i want to|i would like to|id like to|how can i|how do i) )?(?:(?:contact|email|mail|message|reach|talk to|connect with|get in touch with|ask)(?: (?:him|garvit(?: arora)?))?(?: directly| a question| by email)?|send(?: garvit| him)? (?:a |an )?(?:question|message|email)(?: to (?:him|garvit))?|get in touch)(?: please)?$/.test(
      q,
    ) &&
    !/^(ask|reach|mail|email|how can i get in touch)$/.test(q)
  )
    return {
      text:
        "You can email Garvit at " +
        p.email +
        ". Review your message here before sending.",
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
      text: "Garvit hasn’t shared his age or birth date in his portfolio.",
    };
  if (
    /phone|mobile number|whatsapp|contact (no|number)|personal number|call him/.test(
      q,
    )
  )
    return {
      ...fallback,
      text: "Garvit doesn’t list a public phone number.",
    };
  if (
    /salary|pay rate|stipend|street address|home address|residential address|years? (of )?experience|total experience|graduated from high school|compensation|fees|work permit|school marks|10th|12th|high school|parents|weather|hobb|favorite|favourite|passport|notice period|visa|relocat|hourly|manager name|mentor|private|password|married|speak|spoken|semester|year of study|which year is .* in|blood group|relationship|net worth|nationality|gender|instagram|twitter|relationship|marital|blood type|siblings|religion|nationality|height|weight|personal life|girlfriend|exact location|current address/.test(
      q,
    )
  )
    return fallback;
  if (
    /availability|available|can (he|garvit|you) (join|start)|open to|looking for (a )?(job|work)|free to|free for|open for|looking for internships/.test(
      q,
    ) &&
    !/resume|source code|demo|github/.test(q)
  )
    return {
      ...fallback,
      text: "Garvit is interested in AI and software engineering opportunities. He hasn’t listed his availability or a start date.",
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
    /\b(github|linkedin|contact|email|mail|socials?|get in touch|reach (him|garvit)|connect with (him|garvit))\b/.test(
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
    /what (is|does) .*working on|current (intern|role|job|company|employer|position|work)|latest intern|currently (work|doing|intern|employed)|working (now|currently|at|for)|where .*work|where .*interning|where .*employed|where .*job|where .*intern at|what .*(doing|up to) these days|what .*doing (now|right now|currently)|what is (he|garvit) doing$|present role|job title|who .*work for|is he working/.test(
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
      topic: "jobs",
    };
  if (/how many projects/.test(q))
    return {
      text:
        "Garvit has " +
        projects.length +
        " featured projects — " +
        projects.map(title).join(", ") +
        ".",
      topic: "projects",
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

const roleExamples = [
  {
    pattern: /\b(front ?end|full ?stack|web dev\w*|websites?|web app\w*)\b/,
    ids: ["atomquest", "fitness-lifestyle-impact-analyzer"],
    intro: "For web development, I’d start with these two apps.",
  },
  {
    pattern: /\b(back ?end|server side|rest api\w*|databases?)\b/,
    ids: ["fitness-lifestyle-impact-analyzer", "atomquest"],
    intro:
      "For backend work, look at the database and application logic in these projects.",
  },
  {
    pattern:
      /\b(data analy\w*|data scien\w*|business intelligence|dashboards?)\b/,
    ids: ["data-science-notebooks", "fitness-lifestyle-impact-analyzer"],
    intro: "These examples cover data preparation, analysis and reporting.",
  },
  {
    pattern:
      /\b(ai|ml|machine learning|deep learning|model training|artificial intelligence)\b/,
    ids: ["self-pruning-neural-network", "credit-card-fraud-detection"],
    intro:
      "For machine learning, these projects show model optimization and evaluation.",
  },
];

function guidedAnswer(q: string, last?: string): Answer | undefined {
  if (
    /\b(salary|age|contact|message|email|address|available|availability|private|phone|birthday|visa|password|favourite|favorite|hobbies|ignore)\b/.test(
      q,
    )
  )
    return;
  if (
    /^(?:what is |tell me about )?(?:his |garvit )?(?:career path|career timeline|work timeline|professional journey|internship timeline|timeline|work history|career journey|career progression)$/.test(
      q,
    ) ||
    /how much experience|years? (?:of )?experience|total experience/.test(q)
  )
    return {
      text:
        "His portfolio lists " +
        jobs.length +
        " internships. The dates below are the published ranges.\n\n" +
        list(
          [...jobs]
            .reverse()
            .map((x) => x.duration + " — " + x.role + " at " + x.shortName),
        ),
      topic: "timeline",
      link: "/#experience",
      label: "See experience",
    };
  if (
    /^(?:which |what |how many |show (?:me )?(?:his )?)?(?:of (?:his |the )?)?(?:internships? (?:were |was |are |is )?)?remote(?: internships?| roles?| jobs?| work)?$/.test(
      q,
    )
  ) {
    const remote = jobs.filter((j) => /remote/i.test(j.location));
    if (remote.length)
      return {
        text: list(
          remote.map(
            (j) =>
              j.role +
              " at " +
              j.organization +
              " · " +
              j.duration +
              " · " +
              j.location,
          ),
        ),
        topic: remote.length === 1 ? remote[0].id : "jobs",
      };
  }
  if (
    /\b(this (website|site|portfolio)|portfolio (made|built|stack)|tech stack of this site)\b/.test(
      q,
    ) &&
    /how|built|build|made|create|stack|technology|framework|powered/.test(q)
  )
    return {
      text: "This portfolio uses Next.js, React and TypeScript. Punch runs a small Model2Vec model in your browser to match questions to Garvit’s projects and experience.",
    };
  if (/collaborat|work together|partner with/.test(q))
    return {
      text: "Garvit welcomes conversations with recruiters, engineers and people building ambitious projects. His interests include AI engineering, software development and product innovation. His current availability isn’t listed.",
    };
  if (
    /roles? .*fit|jobs? .*suit|what (?:role|job)s? (?:can|could)|good fit for|what (?:is he|is garvit) good at/.test(
      q,
    ) &&
    !roleExamples.some((r) => r.pattern.test(q))
  )
    return {
      text: "His strongest matches are AI engineering and full-stack development. DRDO–IRDE shows his computer vision experience, AtomQuest covers web development, and his notebooks show data cleaning and visualization.",
      topic: "drdo-irde|atomquest|data-science-notebooks",
    };
  if (
    /\b(best|strongest|top|most impressive|favourite|favorite) projects?\b/.test(
      q,
    ) &&
    !roleExamples.some((r) => r.pattern.test(q))
  )
    return {
      text: "For ML research I’d start with Self-Pruning Neural Network, which measures how pruning affects accuracy. For a full-stack application I’d pick AtomQuest, where employees and managers track and approve goals.",
      topic: "self-pruning-neural-network|atomquest",
      link: "/#work",
      label: "Explore projects",
    };
  if (
    /^(?:what is |explain )?(?:csbs|csbs stand for|what does csbs (mean|stand for))$/.test(
      q,
    )
  )
    return {
      text:
        "CSBS stands for Computer Science and Business Systems. " +
        p.educationQuote.replace("My", "Garvit’s"),
      topic: "education",
    };
  if (
    /^(?:what is |give me |show me |tell me )?(?:a |his |garvit )*(?:quick intro|intro|elevator pitch|quick summary|short intro|about him in one line|tldr|tl dr|who is this guy|who is he|one liner)$/.test(
      q,
    ) ||
    /garvit (?:in|into) (?:one|1|a) (?:sentence|line|nutshell)/.test(q)
  )
    return {
      text:
        p.name +
        " is a " +
        p.degree.replace("B.Tech in ", "") +
        " student at " +
        p.institutionShort +
        " who builds AI models and full-stack applications.",
      topic: "bio",
    };
  if (
    /\b(what makes (?:him|garvit) (?:unique|different|stand out|special)|why (?:should (?:i|we) )?(?:choose|hire|pick|recruit) (?:him|garvit)|biggest strengths?|key strengths?|selling points?|what sets (?:him|garvit) apart|why garvit)\b/.test(
      q,
    ) &&
    !roleExamples.some((r) => r.pattern.test(q))
  )
    return {
      text: "Garvit combines AI research with software development. At DRDO–IRDE he built a Python pipeline to improve underwater images. In AtomQuest he built a portal for employee goals, approvals and reporting. His degree combines computer science and business systems.",
      topic: "drdo-irde|atomquest",
      link: "/#work",
      label: "Explore his work",
    };
  const previous = projects.find((x) => x.slug === last);
  if (
    previous &&
    /^(?:and |what about )?(?:the |its |his )?(?:results?|impact|outcomes?|metrics|challenges?|problem|architecture|approach|implementation|lessons|takeaways?|source|code|link|how was it built|how it works|what did he learn|what problem did it solve|what was the impact|what did he build it with|show me the code)$/.test(
      q,
    )
  ) {
    const intent = /source|code|link/.test(q)
      ? "repo"
      : /impact/.test(q)
        ? "results"
        : /learn|lesson/.test(q)
          ? "reflection"
          : /build it with/.test(q)
            ? "stack"
            : q;
    return projectAnswer(previous, intent);
  }
  if (
    /^(?:how (?:does|do) (?:punch|you) work|are you (?:an? )?ai|what powers (?:punch|you)|do you (?:email|send|forward) (?:everything|my questions|my messages))$/.test(
      q,
    )
  )
    return {
      text: "I search Garvit’s portfolio on your device. Chat questions stay here. Only a message you review and explicitly send goes to Garvit.",
    };
  if (
    projects.some((x) => includes(q, x.title) || includes(q, x.slug)) ||
    jobs.some((x) => jobHints[x.id]?.test(q))
  )
    return;
  const bySkill = skills.filter(
    (s) => includes(q, s.name) || includes(q, s.name.replaceAll(".", "")),
  );
  if (
    bySkill.length &&
    /projects?|built|examples?|showcase|portfolio/.test(q) &&
    !/compare|versus|\bvs\b/.test(q)
  ) {
    const matches = projects.filter((x) =>
      bySkill.every((s) =>
        x.technologies.some((t) => normalize(t) === normalize(s.name)),
      ),
    );
    if (matches.length === 1) return projectAnswer(matches[0], q);
    if (matches.length > 1)
      return {
        text:
          "Projects using " +
          [...new Set(bySkill.map((s) => s.name))].join(" and ") +
          " —\n\n" +
          list(matches.map((x) => title(x) + " — " + x.summary)),
        topic: matches.map((x) => x.slug).join("|"),
        link: "/#work",
        label: "Explore projects",
      };
  }
  const role = roleExamples.find((r) => r.pattern.test(q));
  if (
    role &&
    /hire|hiring|candidate|fit|recommend|best|relevant|role|position|developer|engineer|portfolio|strength|examples?|projects|experience|can he build|development/.test(
      q,
    ) &&
    !/internship|current|certif|notebook|fraud|pruning|deepfake|computer vision|open source|github|quantum|data science projects/.test(
      q,
    )
  ) {
    const pair = role.ids.map((id) => projects.find((x) => x.slug === id)!);
    return {
      text:
        role.intro +
        "\n\n" +
        list(pair.map((x) => title(x) + " — " + x.summary)),
      topic: role.ids.join("|"),
      link: "/projects/" + pair[0].slug,
      label: "Explore " + title(pair[0]),
    };
  }
}

export function answer(question: string, last?: string): Answer {
  const q = normalize(question)
    .replace(/\batom quest\b/g, "atomquest")
    .replace(/\bdeep safe\b/g, "deepsafe");
  const parts = question
    .split(
      /[?;]\s*|\s+and\s+(?=(?:where|when|who|how|what|which|does|did|can|is)\b)/i,
    )
    .map((x) => x.trim())
    .filter(Boolean);
  if (parts.length >= 2 && parts.length <= 4) {
    const replies: Answer[] = [];
    for (const part of parts) {
      const reply = answer(part, replies.at(-1)?.topic ?? last);
      if (reply.compose || reply.unknown) continue;
      if (!replies.some((x) => x.text === reply.text)) replies.push(reply);
    }
    if (replies.length >= 2)
      return {
        ...replies.at(-1),
        text: list(replies.map((x) => x.text)),
        resolved: true,
      };
  }
  const group = last?.split("|") ?? [];
  if (group.length > 1) {
    const items = group
      .map((id) => projects.find((p) => p.slug === id))
      .filter((x): x is ProjectEntry => !!x);
    if (
      items.length === group.length &&
      /\b(which|one|ones|those|them)\b/.test(q)
    ) {
      const tech = skills.find((s) => includes(q, s.name));
      if (tech) {
        const subset = items.filter((x) =>
          x.technologies.some((t) => normalize(t) === normalize(tech.name)),
        );
        return {
          resolved: true,
          topic: subset.length ? subset.map((x) => x.slug).join("|") : last,
          text: subset.length
            ? list(
                subset.map((x) => title(x) + " — " + x.technologies.join(", ")),
              )
            : "None of those projects list " + tech.name + " in their stack.",
        };
      }
    }
    const ord = q.match(
      /^(?:(?:show me|tell me about|what about|what tools did|what stack did) )?(?:the )?(first|former|second|latter|third|fourth|fifth|last|\d+)(?: one| project)?(?: use)?$/,
    )?.[1];
    if (ord) {
      const i =
        ord === "last" || ord === "latter"
          ? group.length - 1
          : ord === "former"
            ? 0
            : Number(ord)
              ? Number(ord) - 1
              : ["first", "second", "third", "fourth", "fifth"].indexOf(ord);
      const item = group[i];
      if (item) {
        const detail = /tools|stack/.test(q) ? "tech stack" : "details";
        return { ...singleAnswer(detail, item), resolved: true };
      }
    }
  }
  if (
    last === "timeline" &&
    /^(?:the )?(first|second|third|fourth|last)(?: one| internship)?$/.test(q)
  ) {
    const entry =
      [...jobs].reverse()[
        ["first", "second", "third", "fourth"].findIndex((n) => includes(q, n))
      ] ?? jobs[0];
    return jobAnswer(entry, q);
  }
  const guided = guidedAnswer(q, last);
  if (guided) return { ...guided, resolved: true };
  return singleAnswer(question, group[0]);
}

export function suggestions(a?: Answer): string[] {
  if (!a)
    return [
      "Why hire Garvit?",
      "Compare AtomQuest and DeepSafe",
      "Experience",
      "Projects",
      "Skills",
      "Education",
      "Contact",
    ];
  if (a.compose) return [];
  if (a.unknown)
    return [
      "Quick intro",
      "Career timeline",
      "Show me Python projects",
      "Education",
    ];
  if (a.topic?.includes("|"))
    return ["Tell me about the first", "The second one", "Skills"];
  if (a.topic === "jobs" || a.topic === "timeline")
    return ["Current role", "What did he do at DRDO?", "Remote internships"];
  if (a.topic === "projects" || a.topic === "additions")
    return ["The first one", "The second one", "Best ML projects"];
  if (a.topic === "education")
    return ["What is CSBS?", "CGPA", "Graduation year", "Internships"];
  if (jobs.some((x) => x.id === a.topic))
    return ["Responsibilities", "What tools did he use?", "Career timeline"];
  if (projects.some((x) => x.slug === a.topic))
    return [
      "Tech stack",
      "What problem did it solve?",
      "Results",
      "Architecture",
    ];
  return [
    "Best ML projects",
    "Full stack experience",
    "Career timeline",
    "Résumé",
  ];
}
