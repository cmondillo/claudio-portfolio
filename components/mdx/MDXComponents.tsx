import type { MDXComponents } from "mdx/types";
import { cn } from "@/lib/utils";

// Callout component for tips, warnings, notes
export function Callout({
  type = "note",
  children,
}: {
  type?: "note" | "warning" | "tip" | "important";
  children: React.ReactNode;
}) {
  const styles = {
    note:      { border: "border-blue-500/30",   bg: "bg-blue-500/5",   text: "text-blue-400",   label: "Note" },
    tip:       { border: "border-green-500/30",  bg: "bg-green-500/5",  text: "text-green-400",  label: "Tip" },
    warning:   { border: "border-amber-500/30",  bg: "bg-amber-500/5",  text: "text-amber-400",  label: "Warning" },
    important: { border: "border-red-500/30",    bg: "bg-red-500/5",    text: "text-red-400",    label: "Important" },
  }[type];

  return (
    <div className={cn("rounded-xl border px-5 py-4 my-6", styles.border, styles.bg)}>
      <p className={cn("text-xs font-mono font-semibold uppercase tracking-wider mb-2", styles.text)}>
        {styles.label}
      </p>
      <div className="text-zinc-300 text-sm leading-relaxed [&>p]:m-0">{children}</div>
    </div>
  );
}

// Architecture step flow (simple inline version for blog)
export function Flow({ steps = [] }: { steps?: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2 my-6 p-5 rounded-xl border border-border bg-zinc-950 overflow-x-auto">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-2 shrink-0">
          <div className="px-3 py-1.5 rounded-lg border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-mono">
            {step}
          </div>
          {i < steps.length - 1 && (
            <svg width="16" height="8" viewBox="0 0 16 8" className="text-zinc-600 shrink-0">
              <path d="M0 4h12M10 1l4 3-4 3" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

// Comparison table component
export function CompareTable({
  left = "",
  right = "",
  rows = [],
}: {
  left?: string;
  right?: string;
  rows?: [string, string][];
}) {
  return (
    <div className="my-6 rounded-xl border border-border overflow-hidden">
      <div className="grid grid-cols-2">
        <div className="px-4 py-2.5 bg-zinc-800 border-b border-r border-border text-zinc-200 text-xs font-semibold uppercase tracking-wider">
          {left}
        </div>
        <div className="px-4 py-2.5 bg-zinc-800 border-b border-border text-zinc-200 text-xs font-semibold uppercase tracking-wider">
          {right}
        </div>
        {rows.map(([l, r], i) => (
          <>
            <div key={`l-${i}`} className="px-4 py-3 border-b border-r border-border text-zinc-400 text-sm last:border-b-0">{l}</div>
            <div key={`r-${i}`} className="px-4 py-3 border-b border-border text-zinc-400 text-sm last:border-b-0">{r}</div>
          </>
        ))}
      </div>
    </div>
  );
}

// Standard MDX component overrides
export const mdxComponents: MDXComponents = {
  h1: ({ children }) => (
    <h1 className="text-3xl font-bold text-zinc-100 tracking-tight mt-12 mb-4 first:mt-0">{children}</h1>
  ),
  h2: ({ children }) => (
    <h2 className="text-2xl font-bold text-zinc-100 tracking-tight mt-10 mb-4 pt-8 border-t border-border/50">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-lg font-semibold text-zinc-100 mt-7 mb-3">{children}</h3>
  ),
  h4: ({ children }) => (
    <h4 className="text-base font-semibold text-zinc-200 mt-5 mb-2">{children}</h4>
  ),
  p: ({ children }) => (
    <p className="text-zinc-300 leading-relaxed mb-4 text-[15px]">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="my-4 space-y-2 list-none pl-0">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-4 space-y-2 list-decimal list-inside text-zinc-300 text-[15px]">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="text-zinc-300 text-[15px] flex gap-3">
      <span className="text-blue-500 mt-[5px] shrink-0">▸</span>
      <span className="leading-relaxed">{children}</span>
    </li>
  ),
  strong: ({ children }) => (
    <strong className="text-zinc-100 font-semibold">{children}</strong>
  ),
  em: ({ children }) => (
    <em className="text-zinc-300 italic">{children}</em>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-blue-500/50 pl-5 my-6 text-zinc-400 italic text-[15px]">
      {children}
    </blockquote>
  ),
  hr: () => <hr className="my-10 border-border" />,
  a: ({ href, children }) => (
    <a href={href} target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      className="text-blue-400 hover:text-blue-300 underline underline-offset-2 decoration-blue-500/40 hover:decoration-blue-400 transition-colors">
      {children}
    </a>
  ),
  // Tables
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-border">
      <table className="w-full text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-zinc-800/80">{children}</thead>,
  th: ({ children }) => (
    <th className="px-4 py-2.5 text-left text-zinc-200 font-semibold text-xs uppercase tracking-wider border-b border-border">{children}</th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-3 text-zinc-400 text-[13px] border-b border-border/50 last:border-b-0">{children}</td>
  ),
  tr: ({ children }) => <tr className="hover:bg-zinc-800/20 transition-colors">{children}</tr>,
  // Code - inline
  code: ({ children, className }) => {
    // Block code is handled by Shiki via rehype, skip those
    if (className) return <code className={className}>{children}</code>;
    return (
      <code className="text-blue-300 bg-zinc-800 border border-zinc-700 rounded px-1.5 py-0.5 text-[13px] font-mono">
        {children}
      </code>
    );
  },
  // Pre - wraps Shiki output
  pre: ({ children, ...props }) => (
    <div className="my-6 rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950">
      <pre {...props} className="p-5 overflow-x-auto text-[13px] leading-relaxed">
        {children}
      </pre>
    </div>
  ),
  // Custom components available in MDX
  Callout,
  Flow,
  CompareTable,
};
