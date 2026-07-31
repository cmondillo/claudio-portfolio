"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-site mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="relative rounded-2xl border border-border bg-surface overflow-hidden p-12 md:p-16 text-center"
        >
          {/* Background glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />

          <div className="relative">
            <p className="text-blue-400 text-sm font-mono uppercase tracking-widest mb-6">
              Zusammenarbeiten
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-zinc-100 tracking-tight mb-4 leading-tight">
              Komplexes Problem?
              <br />
              Lass uns reden.
            </h2>
            <p className="text-zinc-400 max-w-lg mx-auto mb-10">
              Ob Enterprise-Integration, Cloud-Architektur, KI oder Blockchain – ich helfe, 
              komplexe Systeme zu durchdenken und die richtige Lösung zu finden.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent hover:bg-accent-dim text-white rounded-xl font-medium transition-all duration-200 hover:shadow-glow"
              >
                <Mail size={16} />
                Kontakt aufnehmen
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-700 hover:border-zinc-500 text-zinc-300 hover:text-zinc-100 rounded-xl font-medium transition-all duration-200"
              >
                Projekte ansehen
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


