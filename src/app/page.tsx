import { Canopy } from "@/components/Botanical";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Github,
  Linkedin,
  Mail,
  Download,
  MapPin,
  Plus,
  Network,
  Target,
  ScanFace,
  ChartSpline,
  CreditCard,
  AudioLines,
  ChartScatter,
  Rocket,
} from "lucide-react";
import { profileData as p } from "@/data/profile";
import { experiencesData } from "@/data/experience";
import { projectsData } from "@/data/projects";
import { skillsData } from "@/data/skills";
import { certificationsData } from "@/data/certifications";
import { Portrait } from "@/components/Portrait";
const icons = {
  pruning: Network,
  atomquest: Target,
  fraud: CreditCard,
  deepsafe: ScanFace,
  fitness: ChartSpline,
  clipy: AudioLines,
  notebooks: ChartScatter,
  rocket: Rocket,
};
function Socials() {
  return (
    <div className="social">
      <a aria-label="GitHub" href={p.github}>
        <Github />
      </a>
      <a aria-label="LinkedIn" href={p.linkedin}>
        <Linkedin />
      </a>
      <a aria-label="Email" href={"mailto:" + p.email}>
        <Mail />
      </a>
    </div>
  );
}
export default function Home() {
  return (
    <>
      <section className="wrap cover" id="home">
        <div className="hero">
          <div className="intro">
            <div className="hello">
              Hey, I’m{" "}
              <svg
                viewBox="0 0 100 54"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 20Q57 -7 85 42L63 36M85 42L87 20" />
              </svg>
            </div>
            <h1>
              Garvit
              <br />
              Arora<span>.</span>
            </h1>
            <h2>
              AI Engineer <span>&amp;</span> Software Developer
            </h2>
            <p>
              I build intelligent systems and full-stack applications, with a
              focus on machine learning and computer vision.
            </p>
            <div className="actions">
              <a className="pill primary" href="#work">
                View my work <ArrowDown size={19} />
              </a>
              <a className="pill outline" href={p.resumeUrl} download>
                <Download size={18} /> Resume
              </a>
            </div>
          </div>
          <Portrait />
        </div>
        <div className="base">
          <Socials />
          <i />
          <a href="#about">
            <ArrowDown size={16} /> Scroll to explore
          </a>
          <i />
          <div>
            <MapPin size={17} /> Gurugram, India
          </div>
        </div>
      </section>
      <section className="wrap block split" id="about">
        <h2>
          About me<span>.</span>
        </h2>
        <div>
          <p className="lead">
            I grew up in Gurugram. Today I study computer science and business
            systems at SRM in Kattankulathur.
          </p>
          <p>
            My work spans underwater image restoration at DRDO, manufacturing
            workflows at Greenheck, and now AI prototyping at Inventic.ai. I’m
            especially interested in how research translates into software
            people can use.
          </p>
          <article>
            <strong>{p.degree}</strong>
            <p>{p.institution}</p>Class of {p.expectedGraduation} · CGPA{" "}
            {p.cgpa}
          </article>
        </div>
      </section>
      <section className="wrap block" id="work">
        <h2>
          Selected work<span>.</span>
        </h2>
        {projectsData.map((v) => {
          const Icon = icons[v.visualType];
          return (
            <a className="project" href={"/projects/" + v.slug} key={v.slug}>
              <b>
                <Icon />
              </b>
              <div>
                <h3>
                  {v.title
                    .toLowerCase()
                    .replace("atomquest", "AtomQuest")
                    .replace("deepsafe", "DeepSafe")}
                </h3>
                <p>{v.subtitle}</p>
              </div>
              <ArrowUpRight />
            </a>
          );
        })}
      </section>
      <section className="wrap block split" id="experience">
        <h2>
          Experience<span>.</span>
        </h2>
        <div>
          {experiencesData.map((v, i) => (
            <details key={v.id} open={i === 0}>
              <summary>
                <small>{v.duration}</small>
                <h3>{v.organization}</h3>
                {v.role}
                <Plus />
              </summary>
              <p>{v.location}</p>
              <ul>
                {v.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </section>
      <section className="wrap block" id="skills">
        <h2>
          Skills<span>.</span>
        </h2>
        <div className="grid">
          {skillsData.map((s) => (
            <div key={s.id}>
              <h3>{s.title.split(" & Project")[0]}</h3>
              <div className="tags">
                {s.skills.map((t) => (
                  <span key={t.name}>{t.name}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <h3>Certifications</h3>
        {certificationsData.map((c) => (
          <div className="cert" key={c.id}>
            {c.title}
            <small>
              {c.issuer} · {c.date}
            </small>
          </div>
        ))}
      </section>
      <footer id="contact">
        <Canopy footer />
        <div className="wrap">
          <h2>
            Let’s talk<span>.</span>
          </h2>
          <a className="email" href={"mailto:" + p.email}>
            {p.email} <ArrowUpRight />
          </a>
          <div className="base">
            <Socials />
            <i />
            <a href="#home">
              Back to top <ArrowUp size={17} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
