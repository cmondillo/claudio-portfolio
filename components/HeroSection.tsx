"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/SocialIcons";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% -20%, rgba(59,130,246,0.12) 0%, transparent 60%), linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)",
          backgroundSize: "100% 100%, 80px 80px, 80px 80px",
        }}
      />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

      <div className="relative max-w-site mx-auto px-6 pt-32 pb-20 w-full">
        <div className="max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="flex items-center gap-3 mb-8">
            <span className="inline-flex items-center gap-2 text-sm font-mono text-blue-400 border border-blue-500/20 bg-blue-500/5 rounded-full px-4 py-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              Zürich, Schweiz
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            className="font-bold tracking-tight text-zinc-100 mb-6 leading-[1.05]"
            style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
          >
            Senior Integration
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
              & AI Engineer
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
            className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-2xl mb-10"
          >
            Ich entwerfe skalierbare Cloud-Lösungen, Enterprise-Integrationen und KI-Automatisierungen –
            mit über 10 Jahren Erfahrung in komplexen Systemlandschaften.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center gap-4 mb-16"
          >
            <Link href="/projects" className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-dim text-white rounded-xl font-medium transition-all duration-200">
              Projekte ansehen <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-zinc-100 rounded-xl font-medium transition-all duration-200">
              Kontakt aufnehmen
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap items-center gap-8 pt-8 border-t border-border"
          >
            {[{ value: "10+", label: "Jahre Erfahrung" }, { value: "6", label: "Domains" }, { value: "2", label: "Sprachen" }].map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-0.5">
                <span className="text-2xl font-bold text-zinc-100 tabular-nums">{value}</span>
                <span className="text-sm text-zinc-500">{label}</span>
              </div>
            ))}
            <div className="ml-auto hidden md:flex items-center gap-3">
              <a href="https://github.com/cmondillo" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-zinc-200 transition-colors" aria-label="GitHub">
                <GitHubIcon size={20} />
              </a>
              <a href="https://www.linkedin.com/in/claudio-mondillo-4334baa5/" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-zinc-200 transition-colors" aria-label="LinkedIn">
                <LinkedInIcon size={20} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

