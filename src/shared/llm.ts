import type { LlmProcess, LlmSample, OllamaModel } from './types.ts';

export type Engine =
  | 'llama'
  | 'ollama'
  | 'vllm'
  | 'sglang'
  | 'tgi'
  | 'flm'
  | 'lemonade'
  | 'other'
  // Engine keys from a future daemon: kept as-is so clients can render them
  // with the generic grey card instead of dropping them.
  | (string & {});

export type LlmCard = {
  key: string;
  engine: Engine;
  title: string;
  process?: LlmProcess;
  ollamaModel?: OllamaModel;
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

export function collectLlmCards(llm: LlmSample): LlmCard[] {
  const cards: LlmCard[] = [];

  // Iterate every engine key the sample carries (plus any unknown key from a
  // future daemon) instead of a fixed list, so a new engine never needs a
  // client release. `ollama_models` is the loaded-model list, handled below.
  for (const [engine, value] of Object.entries(llm)) {
    if (engine === 'ollama_models') continue;
    for (const process of (value ?? []) as LlmProcess[]) {
      // Ollama serve processes are not model cards (its loaded-model list
      // comes separately below). Everything else needs a model identifier —
      // except Lemonade (the lemond gateway card and backend children carry
      // a backend name instead of a model file) and engine keys this client
      // has never heard of, which render via the grey generic fallback.
      const known = engine in ENGINE_LABELS;
      if (engine !== 'ollama' && (engine === 'lemonade' || !known || process.model)) {
        const title =
          process.alias || process.model || process.backend || process.name || engine;
        cards.push({
          key: `process:${engine}:${process.pid}`,
          engine,
          title,
          process,
        });
      }
    }
  }

  for (const model of llm.ollama_models ?? []) {
    if (!model.name) continue;
    cards.push({
      key: `ollama-model:${model.name}`,
      engine: 'ollama',
      title: model.name,
      ollamaModel: model,
    });
  }

  return cards.sort((a, b) => a.key.localeCompare(b.key));
}

export type ArgFlag = { key: string; value: string };

const sensitiveFlag = /(?:api[-_]?key|token|password|secret|credential|auth)/i;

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
