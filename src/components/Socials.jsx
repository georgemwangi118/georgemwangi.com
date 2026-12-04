import { profile } from "../data/profile";
import { GitHubIcon, LinkedInIcon, MailIcon, XIcon } from "./Icons";

const items = [
  { href: profile.socials.github, label: "GitHub", Icon: GitHubIcon },
  { href: profile.socials.linkedin, label: "LinkedIn", Icon: LinkedInIcon },
  { href: profile.socials.x, label: "X (Twitter)", Icon: XIcon },
  { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon },
];

export default function Socials({ className = "" }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {items.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target={href.startsWith("mailto") ? undefined : "_blank"}
            rel="noreferrer"
            aria-label={label}
            title={label}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-body transition hover:border-violet-soft/60 hover:text-white"
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}
