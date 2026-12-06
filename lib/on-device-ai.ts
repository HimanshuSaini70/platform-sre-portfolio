// Progressive enhancement: Chrome's built-in, on-device Gemini Nano
// (Prompt API, `LanguageModel`). Free and private: the model runs locally.
// Only used when the model is already downloaded and available; we never
// trigger a multi-GB download for a visitor. Otherwise callers fall back to
// the keyword engine in lib/assistant.ts.

import { systemInstruction, type ChatMessage } from "@/lib/assistant";

type Session = {
  promptStreaming: (input: string) => ReadableStream<string> & AsyncIterable<string>;
  destroy?: () => void;
};
type LanguageModelAPI = {
  availability: () => Promise<"available" | "downloadable" | "downloading" | "unavailable">;
  create: (opts: { initialPrompts: { role: "system" | "user" | "assistant"; content: string }[] }) => Promise<Session>;
};

function api(): LanguageModelAPI | null {
  const lm = (globalThis as unknown as { LanguageModel?: LanguageModelAPI }).LanguageModel;
  return lm && typeof lm.availability === "function" ? lm : null;
}

let ready: Promise<boolean> | null = null;
export function onDeviceAvailable(): Promise<boolean> {
  if (!ready) {
    const lm = api();
    ready = lm
      ? lm
          .availability()
          .then((a) => a === "available")
          .catch(() => false)
      : Promise.resolve(false);
  }
  return ready;
}

/** Streams an answer from the on-device model. Yields accumulated text. */
export async function* onDeviceAnswer(history: ChatMessage[]): AsyncGenerator<string> {
  const lm = api();
  if (!lm) throw new Error("unavailable");
  const prior = history.slice(0, -1).slice(-8);
  const last = history[history.length - 1];
  const session = await lm.create({
    initialPrompts: [
      { role: "system", content: systemInstruction },
      ...prior.map((m) => ({ role: m.role, content: m.content })),
    ],
  });
  try {
    let acc = "";
    const reader = session.promptStreaming(last.content).getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      // Older Chrome builds emitted the full text so far; newer emit deltas.
      acc = value.startsWith(acc) && acc ? value : acc + value;
      yield acc;
    }
  } finally {
    session.destroy?.();
  }
}
