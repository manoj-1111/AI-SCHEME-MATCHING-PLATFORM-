"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, MicOff, Send, Sparkles, X } from "lucide-react";
import { getMatches, getProfile } from "@/lib/client/store";

interface Msg {
  role: "user" | "assistant";
  text: string;
}

const QUICK_QUESTIONS = [
  "Which schemes are suitable for me?",
  "Why was this scheme recommended?",
  "What documents do I need?",
  "How much funding can I receive?",
  "What should I do next?",
  "Help me prepare a business plan",
];

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

function renderMarkdown(text: string) {
  const html = text
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/_(.+?)_/g, "<em>$1</em>")
    .replace(/\n/g, "<br/>");
  return { __html: html };
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      text: "Vanakkam! 🙏 I am your **Udyam AI Assistant**. Ask me anything about government schemes, eligibility criteria, missing documents, or bank proposals. Grounded entirely in official guidelines.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const w = window as unknown as Record<string, unknown>;
    setVoiceSupported(Boolean(w.SpeechRecognition || w.webkitSpeechRecognition));
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = async (text: string) => {
    const msg = text.trim();
    if (!msg || loading) return;
    setMessages((m) => [...m, { role: "user", text: msg }]);
    setInput("");
    setLoading(true);
    try {
      const profile = getProfile();
      const cached = getMatches();
      const matches = (cached?.eligible ?? []).slice(0, 5).map((m) => ({
        schemeId: m.schemeId,
        schemeName: m.schemeName,
        score: m.score,
        reasons: m.reasons,
        warnings: m.warnings,
        maxFunding: m.scheme.maxFunding,
        documents: m.scheme.documents,
        officialUrl: m.scheme.officialUrl,
        supportTypes: m.scheme.supportTypes,
      }));
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg, context: { profile, matches } }),
      });
      const data = await res.json();
      setMessages((m) => [
        ...m,
        { role: "assistant", text: data.reply ?? "Sorry, I couldn't process that." },
      ]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", text: "Network error — please try again." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const toggleVoice = () => {
    if (listening) {
      recRef.current?.stop();
      setListening(false);
      return;
    }
    const w = window as unknown as Record<string, unknown>;
    const SR = (w.SpeechRecognition || w.webkitSpeechRecognition) as
      | (new () => SpeechRecognitionLike)
      | undefined;
    if (!SR) return;
    const rec = new SR();
    rec.lang = "en-IN";
    rec.interimResults = false;
    rec.onresult = (e) => {
      const transcript = e.results[0][0].transcript;
      setInput((prev) => (prev ? prev + " " : "") + transcript);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    rec.start();
    setListening(true);
  };

  return (
    <>
      {!open && (
        <button
          id="chatbot-toggle-button"
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full border-2 border-[#191A23] bg-[#B9FF66] px-5 py-3.5 text-sm font-bold text-[#191A23] shadow-[0px_5px_0px_#191A23] transition-all hover:scale-105 active:translate-y-1 active:shadow-none"
        >
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#191A23] text-xs font-black text-[#B9FF66]">
            ✦
          </span>
          Udyam AI Assistant
        </button>
      )}

      {open && (
        <div className="fixed bottom-0 right-0 z-50 flex h-[100dvh] w-full flex-col bg-white shadow-2xl sm:bottom-6 sm:right-6 sm:h-[600px] sm:w-[420px] sm:rounded-[32px] sm:border-2 sm:border-[#191A23] sm:shadow-[0px_8px_0px_#191A23] overflow-hidden">
          {/* Positivus Dark Header */}
          <div className="flex items-center justify-between bg-[#191A23] px-5 py-4 text-white border-b border-[#191A23]">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B9FF66] text-[#191A23] font-black text-sm">
                ✦
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold leading-none text-white">Udyam AI</p>
                  <span className="rounded-[6px] bg-[#B9FF66] px-1.5 py-0.5 text-[10px] font-bold text-[#191A23]">
                    Official Schemes
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-slate-300">
                  Grounded in your profile & ministry guidelines
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white hover:bg-white hover:text-[#191A23] transition"
              aria-label="Close Assistant"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages scroll area */}
          <div className="flex-1 space-y-3.5 overflow-y-auto p-4 bg-white">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                    m.role === "user"
                      ? "rounded-[20px] rounded-br-sm bg-[#191A23] text-white"
                      : "rounded-[20px] rounded-bl-sm border border-[#191A23] bg-[#F3F3F3] text-[#191A23] shadow-[0px_2px_0px_#191A23]"
                  }`}
                  dangerouslySetInnerHTML={renderMarkdown(m.text)}
                />
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-2 text-xs font-semibold text-[#191A23]">
                <Sparkles size={14} className="animate-spin text-[#191A23]" />
                Consulting scheme database…
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick suggestions in Positivus pills */}
          <div className="flex gap-2 overflow-x-auto px-4 py-2 border-t border-[#191A23]/10 bg-[#F3F3F3]">
            {QUICK_QUESTIONS.map((q) => (
              <button
                key={q}
                onClick={() => send(q)}
                className="whitespace-nowrap rounded-[10px] border border-[#191A23] bg-white px-3 py-1 text-xs font-semibold text-[#191A23] hover:bg-[#B9FF66] transition shadow-[0px_1px_0px_#191A23] cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input & voice controls */}
          <div className="flex items-center gap-2 border-t border-[#191A23] p-3 bg-white">
            {voiceSupported ? (
              <button
                onClick={toggleVoice}
                title={listening ? "Stop listening" : "Speak in your language"}
                className={`rounded-[12px] border border-[#191A23] p-2.5 transition shadow-[0px_2px_0px_#191A23] ${
                  listening
                    ? "animate-pulse bg-red-100 text-red-600"
                    : "bg-[#F3F3F3] text-[#191A23] hover:bg-[#B9FF66]"
                }`}
              >
                {listening ? <MicOff size={16} /> : <Mic size={16} />}
              </button>
            ) : null}

            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && send(input)}
              placeholder="Ask anything about schemes…"
              className="flex-1 rounded-[14px] border border-[#191A23] px-4 py-2.5 text-xs sm:text-sm text-[#191A23] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B9FF66]"
            />

            <button
              onClick={() => send(input)}
              disabled={loading || !input.trim()}
              className="rounded-[12px] border border-[#191A23] bg-[#B9FF66] p-2.5 text-[#191A23] transition hover:bg-[#191A23] hover:text-[#B9FF66] disabled:opacity-40 shadow-[0px_2px_0px_#191A23] cursor-pointer"
              aria-label="Send message"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
