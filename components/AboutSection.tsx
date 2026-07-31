"use client";

import { motion } from "framer-motion";
import { Brain, Layers, Zap, Shield } from "lucide-react";

const traits = [
  {
    icon: Brain,
    title: "Systeme verstehen",
    description:
      "Ich beginne mit dem grossen Bild. Bevor eine Zeile Code entsteht, verstehe ich, wie Systeme miteinander kommunizieren – und wo sie scheitern.",
  },
  {
    icon: Layers,
    title: "Architektur entwerfen",
    description:
      "Gute Architektur ist unsichtbar, wenn sie funktioniert. Ich entwerfe Systeme, die skalieren, ohne zu explodieren.",
  },
  {
    icon: Shield,
    title: "Risiken erkennen",
    description:
      "Technische Entscheidungen haben Konsequenzen. Ich identifiziere Risiken frühzeitig – bevor sie zu Produktionsproblemen werden.",
  },
  {
    icon: Zap,
    title: "AI sinnvoll einsetzen",
    description:
      "KI ist kein Selbstzweck. Ich integriere AI dort, wo sie echten Mehrwert schafft – messbar, auditierbar, erklärbar.",
  },
];

export function AboutSection() {
  return (
    <section className="py-32 px-6">
      <div className="max-w-site mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-blue-400 text-sm font-mono uppercase tracking-widest mb-4">
              Über mich
            </p>
            <h2 className="text-4xl font-bold text-zinc-100 tracking-tight mb-6 leading-tight">
              Ich denke in Systemen,
              <br />
              nicht in Technologien.
            </h2>
            <div className="space-y-4 text-zinc-400 leading-relaxed">
              <p>
                Mit über 10 Jahren Erfahrung in Enterprise-Integration, Cloud-Architektur,
                Blockchain und KI habe ich eines gelernt: Die Technologie ist selten das Problem.
                Das Problem ist das Verständnis des Systems dahinter.
              </p>
              <p>
                Meine Stärke liegt in der seltenen Kombination aus Enterprise-Integration,
                modernen Cloud-Architekturen und Web3 – drei Welten, die ich verbinde, wo
                andere keine Verbindung sehen.
              </p>
              <p>
                Ich bin Zürich-basierter Senior Solution Architect, der komplexe Probleme
                analysiert, Architekturen entwirft und skalierbare Lösungen implementiert –
                von BizTalk-Integrationen bis hin zu Smart Contracts und KI-Agenten.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="https://github.com/cmondillo" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-zinc-800 hover:border-zinc-600 rounded-lg text-zinc-400 hover:text-zinc-200 text-sm transition-colors">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/claudio-mondillo-4334baa5/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 border border-zinc-800 hover:border-zinc-600 rounded-lg text-zinc-400 hover:text-zinc-200 text-sm transition-colors">
                LinkedIn ↗
              </a>
            </div>
          </motion.div>

          {/* Right — trait cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {traits.map((trait, i) => (
              <motion.div
                key={trait.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.08,
                }}
                whileHover={{ y: -2 }}
                className="bg-surface border border-border hover:border-border-hover rounded-xl p-5 transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-4">
                  <trait.icon size={17} className="text-blue-400" />
                </div>
                <h3 className="text-zinc-100 font-semibold mb-2 text-sm">
                  {trait.title}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  {trait.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


