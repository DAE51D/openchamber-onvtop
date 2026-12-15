import type { Sample, TaskCard } from './types.ts';

// Transitional bridge from schema-2 task cards to the old card view shape the
// panel still renders. Task 7 replaces this with direct card rendering and
// deletes collectLlmCards/displayFlags; kept here only so the panel compiles
// against the new types without a redesign.
export type Engine = string;

export type LlmCard = {
  key: string;
  engine: Engine;
  title: string;
  card: TaskCard;
};

const ENGINE_LABELS: Record<string, string> = {
  llama: 'llama.cpp',
  ollama: 'Ollama',
  vllm: 'vLLM',
  sglang: 'SGLang',
  tgi: 'Hugging Face TGI',
  flm: 'FastFlowLM',
  lemonade: 'Lemonade',
  other: 'Other AI',
};

export function engineLabel(engine: string): string {
  return ENGINE_LABELS[engine] ?? engine;
}

// Cards for the LLM section, in the daemon's order (it sorts; clients never
// re-sort). Classification, titles and filtering all come from the daemon:
// the only client-side rule is the category filter itself.
export function collectLlmCards(sample: Sample): LlmCard[] {
  return (sample.tasks ?? [])
    .filter((card) => card.task.category === 'llm')
    .map((card) => ({
      key: `process:${card.task.engine ?? 'other'}:${card.pid}`,
      engine: card.task.engine ?? 'other',
      title: card.task.title,
      card,
    }));
}

export type ArgFlag = { key: string; value: string };

const sensitiveFlag = /(?:api[-_]?key|token|password|secret|credential|auth)/i;

// Transitional: the panel still parses argv client-side until Task 7 switches
// it to the daemon-parsed `card.task.flags`.
export function displayFlags(argv: string[] = []): ArgFlag[] {
  const flags: ArgFlag[] = [];
  for (let i = 1; i < argv.length; i++) {
    const token = argv[i];
    if (!/^-{1,2}(?!\d)/.test(token)) continue;

    const equals = token.indexOf('=');
    const key = (equals < 0 ? token : token.slice(0, equals)).replace(/^-+/, '');
    let value = equals < 0 ? '' : token.slice(equals + 1);
    if (equals < 0 && i + 1 < argv.length && !/^-{1,2}(?!\d)/.test(argv[i + 1])) {
      value = argv[++i];
    }
    if (sensitiveFlag.test(key) && value) value = '[redacted]';
    flags.push({ key, value });
  }
  return flags.sort((a, b) => a.key.localeCompare(b.key));
}
