import { profile } from "../data/profile";
import { LinkedInIcon, MailIcon } from "./Icons";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section id="contact" className="py-20 sm:py-28" aria-labelledby="contact-title">
      <div className="page">
        <Reveal className="relative overflow-hidden rounded-3xl border border-violet-soft/25 bg-gradient-to-br from-indigo-950 via-surface to-[#2A1F66] px-6 py-14 text-center sm:px-12 sm:py-20">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet/40 blur-3xl" />
          <div className="relative">
            <p className="font-mono text-sm text-violet-soft">
              <span className="text-muted">06.</span> contact
            </p>
            <h2 id="contact-title" className="mx-auto mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Let's build something <span className="gradient-text">people can rely on</span>
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-body">
              I'm open to full-stack, backend and fintech roles, and happy to chat about interesting projects.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a href={`mailto:${profile.email}`} className="btn-primary">
                <MailIcon width={16} height={16} /> {profile.email}
              </a>
              <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
                <LinkedInIcon width={16} height={16} /> Connect on LinkedIn
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
