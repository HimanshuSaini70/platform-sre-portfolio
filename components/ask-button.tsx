"use client";

import { LuSparkles } from "react-icons/lu";
import { askAI } from "@/components/ai-assistant";

export function AskButton({ label = "Ask the assistant about me" }: { label?: string }) {
  return (
    <button
      type="button"
      onClick={() => askAI()}
      className="ai-fab inline-flex items-center gap-2 rounded-full px-5 py-3 text-[0.95rem] font-semibold text-white shadow-lg transition hover:scale-[1.03]"
    >
      <LuSparkles aria-hidden className="h-4 w-4" />
      {label}
    </button>
  );
}
