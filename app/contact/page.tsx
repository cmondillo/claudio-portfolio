import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Kontakt",
  description: "Claudio Mondillo kontaktieren – Enterprise Integration, Azure, AI, Blockchain.",
};

const socialLinks = [
  { icon: GitHubIcon, label: "GitHub", href: "https://github.com/cmondillo", display: "github.com/cmondillo" },
  { icon: LinkedInIcon, label: "LinkedIn", href: "https://www.linkedin.com/in/claudio-mondillo-4334baa5/", display: "linkedin.com/in/claudio-mondillo" },
  { icon: Mail, label: "E-Mail", href: "mailto:claudio.mondillo@hotmail.com", display: "claudio.mondillo@hotmail.com" },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-site mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <div>
            <p className="text-blue-400 text-sm font-mono uppercase tracking-widest mb-4">Kontakt</p>
            <h1 className="text-5xl font-bold text-zinc-100 tracking-tight mb-6 leading-tight">
              Lass uns reden.
            </h1>
            <p className="text-zinc-400 text-lg leading-relaxed mb-10">
              Du hast ein komplexes Integrationsproblem, planst eine Cloud-Migration
              oder möchtest KI sinnvoll einsetzen? Ich freue mich auf das Gespräch.
            </p>

            <div className="space-y-4">
              {socialLinks.map(({ icon: Icon, label, href, display }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 p-4 rounded-xl border border-border hover:border-border-hover bg-surface hover:bg-zinc-800/50 transition-all duration-200 group"
                >
                  <div className="w-10 h-10 rounded-lg bg-zinc-800 border border-zinc-700 flex items-center justify-center group-hover:border-accent/50 transition-colors">
                    <Icon size={18} className="text-zinc-400 group-hover:text-blue-400 transition-colors" />
                  </div>
                  <div>
                    <p className="text-zinc-500 text-xs mb-0.5">{label}</p>
                    <p className="text-zinc-200 text-sm font-medium">{display}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right — Contact Form */}
          <div className="bg-surface border border-border rounded-2xl p-8">
            <h2 className="text-xl font-bold text-zinc-100 mb-6">Nachricht senden</h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
