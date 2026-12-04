import Reveal from "./Reveal";

export default function Section({ id, index, eyebrow, title, intro, children, className = "" }) {
  return (
    <section id={id} className={`py-20 sm:py-28 ${className}`} aria-labelledby={`${id}-title`}>
      <div className="page">
        <Reveal className="mb-12 max-w-2xl">
          <p className="font-mono text-sm text-violet-soft">
            <span className="text-muted">{index}.</span> {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
