import { describe, expect, test } from 'bun:test';

import { cardAccent, cardColor, flagEntries, llmCards } from './llm.ts';
import { normalizeSample } from './normalize.ts';
import type { OllamaModel, Sample, TaskCard } from './types.ts';

const card = (
  pid: number,
  category: 'llm' | 'gpu',
  title = `t${pid}`,
  extra: Partial<TaskCard> = {},
): TaskCard => ({
  pid,
  process: { name: `p${pid}`, user: 'u', unit: null, cmdline: '', argv: [], rss_kb: null, threads: null, cpu_pct: null },
  gpu: null,
  task: { category, engine: 'llama', title, model: null, backend: null, port: null, alias: null, flags: {} },
  style: { color: null },
  ...extra,
});

const sample = (tasks: TaskCard[], extra: Partial<Sample> = {}): Sample => ({
  gpu: { util: null, mem_used: null, mem_total: null, temp: null, power_w: null, power_cap_w: null },
  sys: { ram_used: 0, ram_total: 0, swap_used: 0, swap_total: 0, load1: 0, load5: 0, load15: 0, cpu: null },
  tasks,
  ollama_models: [],
  schemaError: null,
  ...extra,
});

describe('llmCards (schema 2 contract)', () => {
  test('keeps only llm-category cards, in the daemon order, verbatim', () => {
    const a = card(22, 'llm', 'llama.cpp [A]');
    const b = card(33, 'llm', 'vLLM [org/B]');
    const gpu = card(7, 'gpu');
    const kept = llmCards(sample([a, gpu, b]));
    expect(kept.map(({ card: c }) => c)).toEqual([a, b]);
  });

  test('renders task.title verbatim — no client title math', () => {
    // Identity components are all present; the client must still render only
    // the daemon's string, never compose one from alias/model/backend/name.
    const weird = card(10, 'llm', 'zzz-unrelated-title', {
      task: { category: 'llm', engine: 'llama', title: 'zzz-unrelated-title', model: 'm.gguf', backend: 'b', port: '8080', alias: 'al', flags: {} },
    });
    const [entry] = llmCards(sample([weird]));
    expect(entry.title).toBe('zzz-unrelated-title');
  });

  test('keeps cards with a null engine (the daemon decided them)', () => {
    const c = card(10, 'llm', 'weird', { task: { category: 'llm', engine: null, title: 'weird', model: null, backend: null, port: null, alias: null, flags: {} } });
    const kept = llmCards(sample([c]));
    expect(kept).toHaveLength(1);
    expect(kept[0].card?.task.engine).toBeNull();
    expect(kept[0].title).toBe('weird');
  });

  test('inventory cards render from the top-level ollama_models list', () => {
    const model: OllamaModel = { name: 'org/E:latest', size_vram: 1024 };
    const kept = llmCards(sample([], { ollama_models: [model] }));
    expect(kept.map(({ key, title }) => [key, title])).toEqual([['ollama-model:org/E:latest', 'org/E:latest']]);
  });

  test('nameless ollama_models entries are skipped', () => {
    const kept = llmCards(sample([], { ollama_models: [{ name: '' }, { name: 'ok' }] }));
    expect(kept.map(({ title }) => title)).toEqual(['ok']);
  });

  test('a schemaError sample still renders its tasks; the flag is for the banner', () => {
    const c = card(5, 'llm', 'x');
    const kept = llmCards(sample([c], { schemaError: 'nvstats-service schema 1; upgrade needed' }));
    expect(kept.map(({ card: got }) => got)).toEqual([c]);
  });

  test('card keys are stable and unique across processes and inventory', () => {
    const proc = card(22, 'llm', 'x');
    const kept = llmCards(sample([proc], { ollama_models: [{ name: 'm' }] }));
    expect(kept.map(({ key }) => key)).toEqual(['process:22', 'ollama-model:m']);
  });
});

describe('flagEntries (daemon-parsed flags, zero client parsing)', () => {
  test('reads task.flags key/value pairs verbatim, keys keep argv spelling', () => {
    const c = card(1, 'llm', 'x', {
      task: { category: 'llm', engine: 'llama', title: 'x', model: null, backend: null, port: null, alias: null,
        flags: { 'ctx-size': '262144', 'n-gpu-layers': '99', parallel: '2', '--port': '8080' } },
    });
    expect(flagEntries(c)).toEqual([
      { key: '--port', value: '8080' },
      { key: 'ctx-size', value: '262144' },
      { key: 'n-gpu-layers', value: '99' },
      { key: 'parallel', value: '2' },
    ]);
  });

  test('empty flags render nothing', () => {
    expect(flagEntries(card(1, 'llm'))).toEqual([]);
  });

  test('valueless flags carry null, not a string (daemon emits null)', () => {
    // The daemon's parse_flags gives valueless options (--flash-attn) a null
    // value; the client type and renderer must accept it (panel shows "on").
    const c = card(1, 'llm', 'x', {
      task: { category: 'llm', engine: 'llama', title: 'x', model: null, backend: null, port: null, alias: null,
        flags: { 'flash-attn': null, 'ctx-size': '8192' } },
    });
    expect(flagEntries(c)).toEqual([
      { key: 'ctx-size', value: '8192' },
      { key: 'flash-attn', value: null },
    ]);
  });
});

describe('cardAccent (style.color is the daemon decision)', () => {
  test('uses style.color when present', () => {
    expect(cardColor(card(1, 'llm', 'x', { style: { color: '#123456' } }))).toBe('#123456');
  });

  test('null style.color falls back to the theme default', () => {
    expect(cardColor(card(1, 'llm'))).toBe(cardAccent);
  });
});

describe('schemaError banner source (normalizeSample)', () => {
  test('schema !== 2 sets schemaError the panel banners on', () => {
    const fixture = {
      gpu: { util: null, mem_used: null, mem_total: null, temp: null, power_w: null, power_cap_w: null },
      sys: { ram_used: 0, ram_total: 0, swap_used: 0, swap_total: 0, load1: 0, load5: 0, load15: 0, cpu: null },
      schema: 1,
      tasks: [],
      ollama_models: [],
    };
    const s = normalizeSample(fixture);
    expect(typeof s.schemaError).toBe('string');
    expect(s.schemaError).toContain('update nvstats-service');
    expect(normalizeSample({ ...fixture, schema: 2 }).schemaError).toBeNull();
  });
});