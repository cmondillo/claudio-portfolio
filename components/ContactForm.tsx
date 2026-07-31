"use client";

import { useState } from "react";
import { Mail, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("https://formspree.io/f/xvgrdgqz", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <CheckCircle size={40} className="text-green-400" />
        <h3 className="text-xl font-bold text-zinc-100">Nachricht gesendet</h3>
        <p className="text-zinc-400 max-w-xs">
          Danke für deine Nachricht. Ich melde mich so schnell wie möglich.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="text-sm text-blue-400 hover:text-blue-300 transition-colors mt-2"
        >
          Neue Nachricht
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {status === "error" && (
        <div className="flex items-center gap-3 p-4 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
          <AlertCircle size={16} className="shrink-0" />
          Fehler beim Senden. Bitte versuche es erneut oder schreib direkt an claudio.mondillo@hotmail.com
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="block text-zinc-400 text-sm mb-2">Name</label>
          <input id="name" name="name" type="text" required placeholder="Max Muster"
            className="w-full bg-zinc-800/50 border border-zinc-700 hover:border-zinc-600 focus:border-accent rounded-lg px-4 py-3 text-zinc-100 placeholder-zinc-600 text-sm outline-none transition-colors" />
        </div>
        <div>
          <label htmlFor="email" className="block text-zinc-400 text-sm mb-2">E-Mail</label>
          <input id="email" name="email" type="email" required placeholder="max@beispiel.ch"
            className="w-full bg-zinc-800/50 border border-zinc-700 hover:border-zinc-600 focus:border-accent rounded-lg px-4 py-3 text-zinc-100 placeholder-zinc-600 text-sm outline-none transition-colors" />
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-zinc-400 text-sm mb-2">Betreff</label>
        <input id="subject" name="subject" type="text" placeholder="Enterprise Integration · Azure · AI · Blockchain"
          className="w-full bg-zinc-800/50 border border-zinc-700 hover:border-zinc-600 focus:border-accent rounded-lg px-4 py-3 text-zinc-100 placeholder-zinc-600 text-sm outline-none transition-colors" />
      </div>

      <div>
        <label htmlFor="message" className="block text-zinc-400 text-sm mb-2">Nachricht</label>
        <textarea id="message" name="message" required rows={5}
          placeholder="Beschreibe dein Projekt oder deine Frage..."
          className="w-full bg-zinc-800/50 border border-zinc-700 hover:border-zinc-600 focus:border-accent rounded-lg px-4 py-3 text-zinc-100 placeholder-zinc-600 text-sm outline-none transition-colors resize-none" />
      </div>

      <button type="submit" disabled={status === "sending"}
        className="w-full bg-accent hover:bg-accent-dim disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2">
        {status === "sending" ? (
          <><Loader2 size={16} className="animate-spin" /> Wird gesendet…</>
        ) : (
          <><Mail size={16} /> Nachricht senden</>
        )}
      </button>
    </form>
  );
}
