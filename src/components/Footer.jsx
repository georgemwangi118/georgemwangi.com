import { profile } from "../data/profile";
import Socials from "./Socials";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="page flex flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <Socials />
      </div>
    </footer>
  );
}
