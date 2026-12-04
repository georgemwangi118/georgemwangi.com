import { work } from "../data/profile";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Work() {
  return (
    <Section
      id="work"
      index="03"
      eyebrow="professional work"
      title="Systems I've built"
      intro="Highlights from my professional work. These systems are proprietary, so I describe them here rather than link to code."
      className="bg-night/60"
    >
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {work.map((w, i) => (
          <Reveal
            as="li"
            key={w.title}
            delay={(i % 3) * 80}
            className={`card group p-6 transition-colors hover:border-violet-soft/40 ${
              w.featured ? "bg-gradient-to-br from-violet/20 to-surface/60 lg:col-span-2" : ""
            }`}
          >
            <span className="chip">{w.tag}</span>
            <h3 className={`mt-4 font-bold text-white ${w.featured ? "text-2xl" : "text-lg"}`}>{w.title}</h3>
            <p className={`mt-2 leading-relaxed ${w.featured ? "max-w-lg text-body" : "text-muted"}`}>{w.text}</p>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
