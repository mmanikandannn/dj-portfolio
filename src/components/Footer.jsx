import { Link } from "react-router-dom";
import socials from "../data/socials";
import { YouTubeIcon, InstagramIcon, FacebookIcon, MailIcon, ArrowUpIcon } from "./icons";
import Equalizer from "./Equalizer";

const iconMap = { YouTubeIcon, InstagramIcon, FacebookIcon, MailIcon };

const quickLinks = [
  { to: "/shop", label: "Shop" },
  { to: "/events", label: "Events" },
  { to: "/booking", label: "Booking" },
  { to: "/dashboard", label: "Account" },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-white/10 px-6 md:px-10 py-12">
      <Equalizer bars={50} className="absolute -top-5 left-0 right-0 mx-6 md:mx-10" />

      <div className="flex flex-wrap items-center justify-center gap-6 mb-10">
        {quickLinks.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="cursor-hover text-xs font-mono tracking-widest uppercase text-white/50 hover:text-cyan-300 transition-colors"
          >
            {l.label}
          </Link>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="font-display text-lg tracking-widest2">
          DJ<span className="text-cyan-300">CHEMBOI</span>
        </div>

        <div className="flex items-center gap-5">
          {socials.map((s) => {
            const Icon = iconMap[s.icon];
            return (
              <a
                key={s.name}
                href={s.href}
                target={s.name === "Email" ? undefined : "_blank"}
                rel="noreferrer"
                aria-label={s.name}
                className="cursor-hover w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-cyan-300 hover:border-cyan-300/60 transition-colors"
              >
                <Icon className="w-4 h-4" />
              </a>
            );
          })}
        </div>

        <button
          onClick={scrollTop}
          className="cursor-hover w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/60 hover:text-cyan-300 hover:border-cyan-300/60 transition-colors"
          aria-label="Back to top"
        >
          <ArrowUpIcon className="w-4 h-4" />
        </button>
      </div>

      <p className="mt-10 text-center font-mono text-[0.65rem] tracking-widest text-white/30">
        © {new Date().getFullYear()} DJ CHEMBOI. Independent Artist. All rights reserved.
      </p>
    </footer>
  );
}
