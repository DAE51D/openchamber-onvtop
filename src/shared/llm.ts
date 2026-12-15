// Schema 2 card rendering helpers. The daemon is the single source of truth:
// it decides category, title, color and parsed flags. Everything here is a
// verbatim passthrough — no classification, title math, engine labels or
// argv parsing on the client.
import { llmProcesses } from './process.ts';
import type { OllamaModel, Sample, TaskCard } from './types.ts';

// Rendered list = the llm-category task cards (daemon order, verbatim) plus
// one inventory card per entry of the top-level `ollama_models` list. The
// category filter is the only client-side rule; `ollama serve` never appears
// as a process card (the daemon suppresses it) — its loaded models arrive via
// the inventory list instead.
export type PanelCard = {
  key: string;
  title: string; // daemon-resolved, rendered verbatim
  card: TaskCard | null; // null for ollama_models inventory cards
  model: OllamaModel | null; // set for ollama_models inventory cards
};

export function llmCards(sample: Sample): PanelCard[] {
  const cards: PanelCard[] = [];
  for (const card of llmProcesses(sample)) {
    cards.push({ key: `process:${card.pid}`, title: card.task.title, card, model: null });
  }
  for (const model of sample.ollama_models ?? []) {
    if (!model.name) continue;
    cards.push({ key: `ollama-model:${model.name}`, title: model.name, card: null, model });
  }
  return cards;
}

export type FlagEntry = { key: string; value: string | null };

// The daemon parsed argv into `task.flags` (keys keep their argv spelling);
// the client only sorts them for stable display. No parsing here.
export function flagEntries(card: TaskCard): FlagEntry[] {
  return Object.entries(card.task.flags ?? {})
    .map(([key, value]) => ({ key, value }))
    .sort((a, b) => a.key.localeCompare(b.key));
}

// Theme accent for cards whose `style.color` is null (e.g. plain gpu cards
// and the inventory cards). Matches the panel's --oc-primary stand-in.
export const cardAccent = '#9aa0a6';

export const cardColor = (card: TaskCard | null): string =>
  card?.style?.color ?? cardAccent;