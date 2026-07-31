"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
  { number: "01", title: "Problem", description: "Was ist das eigentliche Problem? Nicht das Symptom, das Symptom." },
  { number: "02", title: "Analyse", description: "Systemlandschaft verstehen, Datenflüsse kartieren, Abhängigkeiten identifizieren." },
  { number: "03", title: "Architektur", description: "Lösungsarchitektur entwerfen. Komponenten, Schnittstellen, Verantwortlichkeiten." },
  { number: "04", title: "Risiken", description: "Was kann schiefgehen? Security, Performance, Skalierung, Betrieb." },
  { number: "05", title: "Technologie", description: "Erst jetzt: welche Technologie löst das Problem am besten?" },
  { number: "06", title: "Proof of Concept", description: "Kernrisiken validieren, bevor der grosse Aufwand beginnt." },
  { number: "07", title: "Implementierung", description: "Sauber, modular, dokumentiert. Production-ready von Anfang an." },
  { number: "08", title: "Testing", description: "Unit, Integration, Security, Performance – nicht als Nachgedanke." },
  { number: "09", title: "Monitoring", description: "Observability einbauen, nicht nachträglich hinzufügen." },
  { number: "10", title: "Optimierung", description: "Messen, lernen, verbessern. Systeme wachsen – Architekturen müssen mitwachsen." },
];

export function ProcessSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-32 px-6">
      <div className="max-w-site mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-16"
        >
          <p className="text-blue-400 text-sm font-mono uppercase tracking-widest mb-4">
            Methodik
          </p>
          <h2 className="text-4xl font-bold text-zinc-100 tracking-tight leading-tight">
            So arbeite ich.
          </h2>
          <p className="text-zinc-400 mt-4 max-w-lg">
            Kein Cargo-Cult. Keine Silber-Kugeln. Ein klarer Prozess, der komplexe Projekte handhabbar macht.
          </p>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-[19px] top-0 bottom-0 w-px bg-border hidden md:block">
            <motion.div
              className="w-full bg-gradient-to-b from-blue-500 to-indigo-500 origin-top"
              style={{ height: lineHeight }}
            />
          </div>

          <div className="space-y-0">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: i * 0.04,
                }}
                className="flex gap-8 group"
              >
                {/* Step dot */}
                <div className="hidden md:flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-surface border border-border group-hover:border-accent group-hover:bg-accent/10 flex items-center justify-center transition-all duration-300 relative z-10 shrink-0">
                    <span className="text-xs font-mono text-zinc-500 group-hover:text-blue-400 transition-colors">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="pb-10 pt-1.5 flex-1">
                  <div className="flex items-center gap-3 mb-1.5">
                    <span className="text-xs font-mono text-zinc-600 md:hidden">{step.number}</span>
                    <h3 className="text-zinc-100 font-semibold group-hover:text-white transition-colors">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-zinc-500 text-sm leading-relaxed max-w-xl">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


