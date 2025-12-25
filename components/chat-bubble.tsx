import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  rich?: boolean;
};

type ChatBubbleProps = {
  message: ChatMessage;
  index: number;
};

export function ChatBubble({ message, index }: ChatBubbleProps) {
  const isPrachi = message.role === "assistant";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, type: "spring", stiffness: 90 }}
      className={cn("flex w-full gap-3", isPrachi ? "justify-start" : "justify-end")}
    >
      <div
        className={cn(
          "max-w-[78%] rounded-3xl px-5 py-4 text-sm leading-relaxed shadow-lg ring-1 ring-white/5",
          isPrachi
            ? "bg-gradient-to-br from-violet-600/20 to-cyan-500/20 text-white"
            : "bg-white/90 text-slate-900"
        )}
      >
        {message.rich ? <p dangerouslySetInnerHTML={{ __html: message.content }} /> : <p>{message.content}</p>}
        <span
          className={cn(
            "mt-3 block text-[10px] uppercase tracking-[0.3em]",
            isPrachi ? "text-white/60" : "text-slate-500"
          )}
        >
          {isPrachi ? "Prachi" : "You"} · {message.timestamp}
        </span>
      </div>
    </motion.div>
  );
}
