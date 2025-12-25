import { SendHorizontal } from "lucide-react";
import { KeyboardEvent } from "react";

type MessageInputProps = {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
};

export function MessageInput({ value, onChange, onSubmit, disabled }: MessageInputProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="relative rounded-3xl border border-white/10 bg-white/5 p-4 shadow-lg">
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={handleKeyDown}
        rows={2}
        placeholder="Ask Prachi anything…"
        className="w-full resize-none bg-transparent text-sm text-white placeholder-white/40 focus:outline-none"
      />
      <button
        type="button"
        onClick={onSubmit}
        disabled={disabled || value.trim().length === 0}
        className="absolute bottom-3 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 text-white shadow-lg transition hover:from-violet-400 hover:to-cyan-300 disabled:cursor-not-allowed disabled:opacity-30"
      >
        <SendHorizontal className="h-5 w-5" />
      </button>
    </div>
  );
}
