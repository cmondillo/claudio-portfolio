import Link from "next/link";
import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";

const links = [
  { href: "https://github.com/cmondillo", icon: GitHubIcon, label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/claudio-mondillo-4334baa5/",
    icon: LinkedInIcon,
    label: "LinkedIn",
  },
  { href: "mailto:claudio.mondillo@hotmail.com", icon: Mail, label: "Email" },
];

export function Footer() {
  return (
    <footer className="border-t border-border mt-32">
      <div className="max-w-site mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1">
          <p className="text-zinc-100 font-semibold">Claudio Mondillo</p>
          <p className="text-zinc-500 text-sm">
            Senior Integration & AI Engineer · Zürich
          </p>
        </div>

        <div className="flex items-center gap-4">
          {links.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={label}
              className="text-zinc-500 hover:text-zinc-100 transition-colors"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>

        <p className="text-zinc-600 text-sm">
          © {new Date().getFullYear()} Claudio Mondillo
        </p>
      </div>
    </footer>
  );
}


