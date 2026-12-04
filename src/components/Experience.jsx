import { experience } from "../data/profile";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      eyebrow="experience"
      title="Where I've worked"
      intro="From CRM platforms and transport tech to digital banking, I've shipped software across the full stack."
    >
      <ol className="relative space-y-8 border-l border-white/10 pl-6 sm:pl-10">
        {experience.map((job, i) => (
          <Reveal as="li" key={job.company + job.period} delay={i * 60} className="relative">
            <span
              className={`absolute -left-[31px] top-7 h-3.5 w-3.5 rounded-full border-2 sm:-left-[47px] ${
                i === 0 ? "border-violet-soft bg-violet shadow-[0_0_0_6px_rgba(124,58,237,0.2)]" : "border-white/30 bg-ink"
              }`}
              aria-hidden="true"
            />
            <article className="card p-6 sm:p-8">
              <header className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <h3 className="text-xl font-bold text-white">
                  {job.role} <span className="text-violet-pale">· {job.company}</span>
                </h3>
                <p className="font-mono text-sm text-muted">{job.period}</p>
              </header>
              <ul className="mt-5 space-y-2.5">
                {job.points.map((pt) => (
                  <li key={pt} className="flex gap-3 leading-relaxed text-body">
                    <span className="mt-2.5 h-1.5 w-1.5 flex-none rounded-full bg-sky-soft" aria-hidden="true" />
                    {pt}
                  </li>
                ))}
              </ul>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
                {job.tech.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
