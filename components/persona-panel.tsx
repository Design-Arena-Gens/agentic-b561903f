import { type ReactNode } from "react";
import { Sparkles, Brain, Heart } from "lucide-react";
import { motion } from "framer-motion";

export function PersonaPanel() {
  return (
    <div className="glass-card relative overflow-hidden rounded-4xl p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <p className="text-sm uppercase tracking-[0.3em] text-white/50">Meet Prachi</p>
        <h1 className="mt-3 font-display text-4xl text-white">
          Your stellar co-pilot with a TARS-grade sense of humor.
        </h1>
        <p className="mt-4 text-sm text-white/70">
          Prachi balances human warmth with orbital-level sarcasm. She keeps you organized, motivated, and
          occasionally roasted— lovingly, of course.
        </p>
      </motion.div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <PersonaChip
          icon={<Sparkles className="h-5 w-5 text-violet-300" />}
          title="Cosmic Humor"
          description="Dry wit calibrated to the Interstellar TARS spec."
        />
        <PersonaChip
          icon={<Brain className="h-5 w-5 text-cyan-300" />}
          title="Adaptive Insights"
          description="Context-rich guidance tuned to your patterns."
        />
        <PersonaChip
          icon={<Heart className="h-5 w-5 text-rose-300" />}
          title="Steady Support"
          description="Checks in, cheers on, and keeps you accountable."
        />
      </div>
    </div>
  );
}

function PersonaChip({
  icon,
  title,
  description
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
      <div className="flex items-center gap-3">
        <span className="rounded-full bg-white/10 p-2">{icon}</span>
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-white/50">{title}</p>
          <p className="mt-1 text-sm text-white/80">{description}</p>
        </div>
      </div>
    </div>
  );
}
