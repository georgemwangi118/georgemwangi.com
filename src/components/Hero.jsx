import { profile } from "../data/profile";
import { ArrowUpRightIcon } from "./Icons";
import Reveal from "./Reveal";
import Socials from "./Socials";

const S = ({ children }) => <span className="text-mint">{children}</span>;
const P = ({ children }) => <span className="text-muted">{children}</span>;

function CodeCard() {
  return (
    <div className="card overflow-hidden shadow-2xl shadow-black/40">
      <div className="flex items-center gap-2 border-b border-white/5 bg-white/[0.03] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-400" />
        <span className="h-3 w-3 rounded-full bg-amber-400" />
        <span className="h-3 w-3 rounded-full bg-emerald-400" />
        <span className="ml-2 font-mono text-xs text-muted">george.ts</span>
      </div>
      <pre className="overflow-x-auto px-5 py-5 font-mono text-[13px] leading-7 text-slate-200 sm:text-sm">
        <code>
          <span className="text-violet-soft">const</span> <span className="text-sky-soft">george</span> <P>=</P> {"{"}
          {"\n"}  role<P>:</P> <S>"Full-Stack Engineer"</S>,
          {"\n"}  experience<P>:</P> <S>"6+ years"</S>,
          {"\n"}  focus<P>:</P> [<S>"Fintech"</S>, <S>"BaaS"</S>, <S>"Mobile"</S>],
          {"\n"}  stack<P>:</P> [<S>"React"</S>, <S>"Next.js"</S>,
          {"\n"}          <S>"React Native"</S>, <S>"NestJS"</S>,
          {"\n"}          <S>"Spring Boot"</S>, <S>"AWS"</S>],
          {"\n"}  available<P>:</P> <span className="text-violet-soft">true</span>,
          {"\n"}{"};"}
        </code>
      </pre>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 right-[-10rem] h-[32rem] w-[32rem] rounded-full bg-violet/30 blur-3xl" />

      <div className="page relative grid items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <Reveal>
          <p className="font-mono text-sm text-violet-soft">{"// full-stack software engineer"}</p>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl">
            George Murigi <span className="gradient-text">Mwangi</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-body sm:text-xl">{profile.tagline}</p>

          <p className="mt-5 flex items-center gap-2 text-sm text-muted">
            <span className="inline-flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to opportunities
            </span>
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#work" className="btn-primary">
              See my work <ArrowUpRightIcon width={16} height={16} />
            </a>
          </div>

          <Socials className="mt-8" />
        </Reveal>

        <Reveal delay={150}>
          <CodeCard />
        </Reveal>
      </div>
    </section>
  );
}
