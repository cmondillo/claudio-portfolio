"use client";

import { motion } from "framer-motion";

const domains = [
  {
    name: "Enterprise Integration",
    color: "blue",
    skills: ["Microsoft BizTalk", "Azure Logic Apps", "Azure Service Bus", "API Management", "EDI", "XML/XSLT", "SOAP", "REST"],
  },
  {
    name: "Cloud & Azure",
    color: "indigo",
    skills: ["Azure Functions", "Azure DevOps", "Key Vault", "App Services", "CI/CD", "Infrastructure as Code", "Monitoring"],
  },
  {
    name: "Software Development",
    color: "violet",
    skills: ["C# / .NET", "ASP.NET Core", "Clean Architecture", "SQL Server", "Entity Framework", "TypeScript", "Next.js"],
  },
  {
    name: "AI & Automation",
    color: "purple",
    skills: ["LLM Integration", "Prompt Engineering", "AI Agents", "Workflow Automation", "Document Analysis", "Python"],
  },
  {
    name: "Blockchain & Web3",
    color: "pink",
    skills: ["Solidity", "Ethereum", "Foundry", "Smart Contracts", "OpenZeppelin", "viem", "Rust"],
  },
  {
    name: "Architecture & Methods",
    color: "rose",
    skills: ["Solution Architecture", "Clean Architecture", "Event-Driven", "Microservices", "Domain-Driven Design", "Security"],
  },
];

const colorMap: Record<string, { border: string; bg: string; text: string; tagBg: string; tagText: string }> = {
  blue:   { border: "border-blue-500/20",   bg: "bg-blue-500/5",   text: "text-blue-400",   tagBg: "bg-blue-500/10",   tagText: "text-blue-300" },
  indigo: { border: "border-indigo-500/20", bg: "bg-indigo-500/5", text: "text-indigo-400", tagBg: "bg-indigo-500/10", tagText: "text-indigo-300" },
  violet: { border: "border-violet-500/20", bg: "bg-violet-500/5", text: "text-violet-400", tagBg: "bg-violet-500/10", tagText: "text-violet-300" },
  purple: { border: "border-purple-500/20", bg: "bg-purple-500/5", text: "text-purple-400", tagBg: "bg-purple-500/10", tagText: "text-purple-300" },
  pink:   { border: "border-pink-500/20",   bg: "bg-pink-500/5",   text: "text-pink-400",   tagBg: "bg-pink-500/10",   tagText: "text-pink-300" },
  rose:   { border: "border-rose-500/20",   bg: "bg-rose-500/5",   text: "text-rose-400",   tagBg: "bg-rose-500/10",   tagText: "text-rose-300" },
};

export function SkillsSection() {
  return (
    <section className="py-32 px-6 bg-surface/40">
      <div className="max-w-site mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-16"
        >
          <p className="text-blue-400 text-sm font-mono uppercase tracking-widest mb-4">
            Kompetenzen
          </p>
          <h2 className="text-4xl font-bold text-zinc-100 tracking-tight max-w-xl leading-tight">
            Keine Technologie-Liste.
            <br />
            Eine Kompetenzlandschaft.
          </h2>
          <p className="text-zinc-400 mt-4 max-w-xl">
            Sechs Domänen, die sich gegenseitig verstärken – und in dieser Kombination selten sind.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {domains.map((domain, i) => {
            const colors = colorMap[domain.color];
            return (
              <motion.div
                key={domain.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.07,
                }}
                whileHover={{ y: -2 }}
                className={`bg-surface border ${colors.border} rounded-xl p-6 transition-all duration-300 hover:shadow-glow-sm`}
              >
                <div className={`inline-block text-xs font-mono uppercase tracking-wider ${colors.text} ${colors.bg} border ${colors.border} rounded-md px-2.5 py-1 mb-4`}>
                  {domain.name}
                </div>
                <div className="flex flex-wrap gap-2">
                  {domain.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`text-xs font-mono ${colors.tagBg} ${colors.tagText} rounded-md px-2 py-0.5`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}


