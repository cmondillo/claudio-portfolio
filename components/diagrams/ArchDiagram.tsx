"use client";

import { motion } from "framer-motion";

export interface DiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  color?: "blue" | "indigo" | "violet" | "zinc" | "green" | "amber";
}

export interface DiagramRow {
  nodes: DiagramNode[];
}

interface Props {
  rows: DiagramRow[];
  title?: string;
}

const colorMap: Record<string, { bg: string; border: string; text: string; sub: string }> = {
  blue:   { bg: "bg-blue-500/10",   border: "border-blue-500/30",   text: "text-blue-300",   sub: "text-blue-400/70" },
  indigo: { bg: "bg-indigo-500/10", border: "border-indigo-500/30", text: "text-indigo-300", sub: "text-indigo-400/70" },
  violet: { bg: "bg-violet-500/10", border: "border-violet-500/30", text: "text-violet-300", sub: "text-violet-400/70" },
  zinc:   { bg: "bg-zinc-700/30",   border: "border-zinc-600/40",   text: "text-zinc-300",   sub: "text-zinc-500" },
  green:  { bg: "bg-green-500/10",  border: "border-green-500/30",  text: "text-green-300",  sub: "text-green-400/70" },
  amber:  { bg: "bg-amber-500/10",  border: "border-amber-500/30",  text: "text-amber-300",  sub: "text-amber-400/70" },
};

function Node({ node, index }: { node: DiagramNode; index: number }) {
  const c = colorMap[node.color ?? "zinc"];
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className={`flex-1 min-w-[100px] max-w-[160px] rounded-lg border ${c.bg} ${c.border} px-3 py-2.5 text-center`}
    >
      <p className={`text-xs font-mono font-semibold ${c.text} leading-tight`}>{node.label}</p>
      {node.sublabel && <p className={`text-[10px] font-mono ${c.sub} mt-0.5 leading-tight`}>{node.sublabel}</p>}
    </motion.div>
  );
}

function Arrow({ index }: { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.06 + 0.1 }}
      className="flex items-center text-zinc-600 shrink-0"
      aria-hidden="true"
    >
      <svg width="24" height="2" viewBox="0 0 24 2">
        <line x1="0" y1="1" x2="18" y2="1" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <svg width="8" height="8" viewBox="0 0 8 8" className="-ml-1">
        <polygon points="0,0 8,4 0,8" fill="currentColor" />
      </svg>
    </motion.div>
  );
}

function DownArrow({ index }: { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.1 + 0.15 }}
      className="flex justify-center text-zinc-600 my-1"
      aria-hidden="true"
    >
      <svg width="2" height="20" viewBox="0 0 2 20">
        <line x1="1" y1="0" x2="1" y2="16" stroke="currentColor" strokeWidth="1.5" />
        <polygon points="0,14 2,14 1,20" fill="currentColor" />
      </svg>
    </motion.div>
  );
}

export function ArchDiagram({ rows, title }: Props) {
  return (
    <div className="rounded-xl border border-border bg-zinc-950 p-6 overflow-x-auto">
      {title && (
        <p className="text-zinc-600 text-xs font-mono uppercase tracking-widest mb-5">{title}</p>
      )}
      <div className="flex flex-col items-center gap-0 min-w-fit mx-auto">
        {rows.map((row, rowIdx) => (
          <div key={rowIdx}>
            {/* Row of nodes */}
            <div className="flex items-center gap-1.5">
              {row.nodes.map((node, nodeIdx) => (
                <div key={node.id} className="flex items-center gap-1.5">
                  <Node node={node} index={rowIdx * 4 + nodeIdx} />
                  {nodeIdx < row.nodes.length - 1 && (
                    <Arrow index={rowIdx * 4 + nodeIdx} />
                  )}
                </div>
              ))}
            </div>
            {/* Down arrow between rows */}
            {rowIdx < rows.length - 1 && <DownArrow index={rowIdx} />}
          </div>
        ))}
      </div>
    </div>
  );
}
