import { skills } from "../data/profile";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" index="04" eyebrow="skills" title="Tools I use to ship">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal
            key={s.group}
            delay={(i % 3) * 80}
            className={`card p-6 ${
              i === skills.length - 1 && skills.length % 3 === 1 ? "sm:col-span-2 lg:col-span-3" : ""
            }`}
          >
            <h3 className="font-mono text-sm uppercase tracking-wider text-violet-soft">{s.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.items.map((item) => (
                <li key={item} className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-white">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
