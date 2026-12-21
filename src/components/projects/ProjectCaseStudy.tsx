import Image from "next/image";
import { ProjectEntry } from "@/data/projects";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
export function ProjectCaseStudy({
  project: p,
  nextProject,
  prevProject,
}: {
  project: ProjectEntry;
  nextProject: ProjectEntry;
  prevProject: ProjectEntry;
}) {
  const c = p.caseStudy;
  return (
    <article className="wrap study">
      <a href="/#work">
        <ArrowLeft /> All work
      </a>
      <small>{p.category}</small>
      <h1>
        {p.title}
        <span>.</span>
      </h1>
      <p className="lead">{p.subtitle}</p>
      <div className="tags">
        {p.technologies.map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
      <div className="actions">
        {p.githubUrl && (
          <a className="pill" href={p.githubUrl}>
            GitHub <ArrowUpRight />
          </a>
        )}
        {p.demoOperational && (
          <a className="pill outline" href={p.demoUrl}>
            Live demo <ArrowUpRight />
          </a>
        )}
      </div>
      <p>{c.overview}</p>
      {p.visualType === "rocket" && (
        <>
          <a
            href="/images/quantum-rocket-quest.png"
            aria-label="Open full-size flight screenshot"
          >
            <Image
              unoptimized
              className="flight-shot"
              src="/images/quantum-rocket-quest.png"
              alt="Two rockets firing linked plasma streams with a 50 percent chance of each flight path on the Qiskit display"
              width={1200}
              height={720}
            />
          </a>
          <h2>Try a flight</h2>
          <p>
            Download the project from GitHub and use Python 3.11–3.13. On
            Windows, open Play.cmd. On other systems, run{" "}
            <code>python -m pip install .</code> in a fresh virtual environment,
            then <code>python -m quest</code>. Press Enter to start, steer with
            the arrow keys and hold Space to fire. Press L to explore the lab.
          </p>
        </>
      )}
      {p.sources && (
        <div className="sources">
          {p.sources.map((s) => (
            <a key={s.url} href={s.url}>
              {s.label}
              <ArrowUpRight size={16} />
            </a>
          ))}
        </div>
      )}
      {p.metrics && (
        <div className="metrics">
          {p.metrics.map((m) => (
            <div key={m.label}>
              <strong>{m.value}</strong>
              {m.label}
            </div>
          ))}
        </div>
      )}
      <h2>Problem</h2>
      <p>{c.problem}</p>
      <h2>Approach</h2>
      <p>{c.approach}</p>
      {c.architectureSteps.map((s) => (
        <article key={s.step}>
          <strong>
            {s.step} / {s.title}
          </strong>
          <p>{s.detail}</p>
        </article>
      ))}
      {Object.entries({
        Implementation: c.implementation,
        Outcomes: c.outcomes,
        Reflections: c.reflections,
      }).map(([name, items]) => (
        <section key={name}>
          <h2>{name}</h2>
          <ul>
            {items.map((v) => (
              <li key={v}>{v}</li>
            ))}
          </ul>
        </section>
      ))}
      {p.related && (
        <section>
          <h2>Related prototype</h2>
          <p>{p.related.summary}</p>
          <div className="sources">
            <a href={p.related.url}>
              {p.related.title}
              <ArrowUpRight size={16} />
            </a>
          </div>
        </section>
      )}
      <div className="base">
        <a href={"/projects/" + prevProject.slug}>
          <ArrowLeft /> Previous
        </a>
        <i />
        <a href={"/projects/" + nextProject.slug}>
          Next project <ArrowRight />
        </a>
      </div>
    </article>
  );
}
