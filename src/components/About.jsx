import { about, education, stats } from "../data/profile";
import AppGraphic from "./AppGraphic";
import Reveal from "./Reveal";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" index="01" eyebrow="about" title="Engineer for products people trust with their money">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_20rem]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-body">
          {about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <p className="text-base text-muted">
            🎓 {education.degree}, {education.school}
          </p>
        </Reveal>

        <Reveal delay={120} className="mx-auto w-full max-w-xs">
          <AppGraphic />
        </Reveal>
      </div>

      <Reveal as="dl" delay={100} className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card p-5">
            <dt className="text-sm text-muted">{s.label}</dt>
            <dd className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
              <span className="gradient-text">{s.value}</span>
            </dd>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}
