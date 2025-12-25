"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { ChatBubble, type ChatMessage } from "@/components/chat-bubble";
import { PersonaPanel } from "@/components/persona-panel";
import { MessageInput } from "@/components/message-input";
import { OrbitalCanvas } from "@/components/orbital-canvas";
import { craftPrachiReply } from "@/lib/prachi-brain";
import { Loader2 } from "lucide-react";

const formatTimestamp = (date: Date) =>
  new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit"
  }).format(date);

const createMessageId = () =>
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `msg-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export default function Home() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: createMessageId(),
      role: "assistant",
      content:
        "Systems online. I'm Prachi—half compass, half cosmic stand-up comic. What are we conquering today?",
      timestamp: formatTimestamp(new Date())
    }
  ]);
  const [draft, setDraft] = useState("");
  const [isThinking, setIsThinking] = useState(false);

  const typingIndicator = useMemo<ChatMessage | null>(() => {
    if (!isThinking) return null;
    return {
      id: "typing-indicator",
      role: "assistant",
      content: `<span class="flex items-center gap-2">
        <span class="relative inline-flex h-2 w-2 animate-pulse rounded-full bg-white/70"></span>
        <span class="relative inline-flex h-2 w-2 animate-pulse rounded-full bg-white/70" style="animation-delay:0.15s"></span>
        <span class="relative inline-flex h-2 w-2 animate-pulse rounded-full bg-white/70" style="animation-delay:0.3s"></span>
        <span class="text-white/60 text-xs tracking-[0.4em] uppercase">Calibrating quips…</span>
      </span>`,
      timestamp: formatTimestamp(new Date()),
      rich: true
    };
  }, [isThinking]);

  useEffect(() => {
    if (!isThinking) return;
    const timeout = setTimeout(() => {
      setMessages((previous) => {
        const lastUserMessage = previous.filter((message) => message.role === "user").slice(-1)[0];
        const reply = craftPrachiReply(lastUserMessage?.content ?? "");
        return [
          ...previous.filter((message) => message.id !== "typing-indicator"),
          {
            id: createMessageId(),
            role: "assistant",
            content: reply,
            timestamp: formatTimestamp(new Date())
          }
        ];
      });
      setIsThinking(false);
    }, 900 + Math.random() * 800);

    return () => clearTimeout(timeout);
  }, [isThinking]);

  const sendMessage = () => {
    const trimmed = draft.trim();
    if (!trimmed || isThinking) return;

    const timestamp = formatTimestamp(new Date());
    const newMessage: ChatMessage = {
      id: createMessageId(),
      role: "user",
      content: trimmed,
      timestamp
    };

    setMessages((previous) => [...previous, newMessage, ...(typingIndicator ? [typingIndicator] : [])]);
    setDraft("");
    setIsThinking(true);
  };

  return (
    <main className="relative min-h-screen overflow-hidden">
      <OrbitalCanvas />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-6 py-16 lg:flex-row">
        <section className="flex w-full flex-col gap-8 lg:w-[42%]">
          <PersonaPanel />
          <div className="glass-card rounded-4xl p-6 text-sm text-white/70">
            <p className="uppercase tracking-[0.3em] text-white/40">Prachi Protocol</p>
            <ul className="mt-4 space-y-3 text-white/70">
              <li>— Blend practicality with cosmic perspective.</li>
              <li>— Default tone: playful, honest, fiercely supportive.</li>
              <li>— Inspired by Interstellar&apos;s TARS, sans the detachable limbs.</li>
            </ul>
          </div>
        </section>

        <section className="glass-card relative flex w-full flex-1 flex-col rounded-4xl px-2 py-6 sm:px-6">
          <header className="flex items-center justify-between px-4 pb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-white/40">Live Dialogue</p>
              <h2 className="font-display text-3xl text-white">Prachi responds in real-time.</h2>
            </div>
            {isThinking && (
              <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white/60">
                <Loader2 className="h-4 w-4 animate-spin" />
                Calibrating
              </div>
            )}
          </header>

          <div className="relative flex-1 overflow-hidden">
            <div className="custom-scroll h-full space-y-4 overflow-y-auto px-4 pb-6">
              <AnimatePresence initial={false}>
                {messages
                  .filter((message) => message.id !== "typing-indicator")
                  .map((message, index) => (
                    <ChatBubble key={message.id} message={message} index={index} />
                  ))}
                {typingIndicator && isThinking && (
                  <ChatBubble key="typing" message={typingIndicator} index={messages.length} />
                )}
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-6 px-4">
            <MessageInput value={draft} onChange={setDraft} onSubmit={sendMessage} disabled={isThinking} />
            <p className="mt-3 text-[11px] uppercase tracking-[0.28em] text-white/40">
              Hint: Type “space fact” for Prachi&apos;s favorite cosmic trivia.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
