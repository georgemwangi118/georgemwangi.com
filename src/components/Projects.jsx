import { profile, projects } from "../data/profile";
import { ArrowUpRightIcon, GitHubIcon } from "./Icons";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Projects() {
  return (
    <Section
      id="projects"
      index="05"
      eyebrow="side projects"
      title="Things I've built in public"
      intro="Personal projects with live demos and source code."
      className="bg-night/60"
    >
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal as="li" key={p.name} delay={(i % 3) * 80} className="card group flex flex-col overflow-hidden">
            <div className="aspect-[16/10] overflow-hidden border-b border-white/10 bg-indigo-950">
              <img
                src={p.image}
                alt={`Screenshot of ${p.name}`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105 motion-reduce:transition-none"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-lg font-bold text-white">{p.name}</h3>
              <p className="mt-2 flex-1 leading-relaxed text-muted">{p.desc}</p>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                {p.tech.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex gap-4 text-sm font-semibold">
                <a href={p.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sky-soft hover:underline">
                  Live demo <ArrowUpRightIcon width={14} height={14} />
                </a>
                <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-body hover:text-white">
                  <GitHubIcon width={15} height={15} /> Code
                </a>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
      <Reveal className="mt-10 text-center">
        <a href={profile.socials.github} target="_blank" rel="noreferrer" className="btn-ghost">
          <GitHubIcon width={16} height={16} /> More on GitHub
        </a>
      </Reveal>
    </Section>
  );
}
