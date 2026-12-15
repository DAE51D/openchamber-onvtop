import { describe, expect, test } from 'bun:test';

import { collectLlmCards, displayFlags, engineLabel } from './llm.ts';
import type { Sample, TaskCard } from './types.ts';

const card = (pid: number, category: 'llm' | 'gpu', engine: string | null = null, title = `t${pid}`): TaskCard => ({
  pid,
  process: { name: `p${pid}`, user: 'u', unit: null, cmdline: '', argv: [], rss_kb: null, threads: null, cpu_pct: null },
  gpu: null,
  task: { category, engine, title, model: null, backend: null, port: null, alias: null, flags: {} },
  style: { color: null },
});

const sample = (tasks: TaskCard[], extra: Partial<Sample> = {}): Sample => ({
  gpu: { util: null, mem_used: null, mem_total: null, temp: null, power_w: null, power_cap_w: null },
  sys: { ram_used: 0, ram_total: 0, swap_used: 0, swap_total: 0, load1: 0, load5: 0, load15: 0, cpu: null },
  tasks,
  ollama_models: [],
  schemaError: null,
  ...extra,
});

describe('LLM process cards', () => {
  test('passes through daemon-resolved titles and keeps daemon order', () => {
    const cards = collectLlmCards(sample([
      card(22, 'llm', 'llama', 'llama.cpp [A]'),
      card(33, 'llm', 'vllm', 'vLLM [org/B]'),
    ]));
    expect(cards.map(({ engine, title }) => [engine, title])).toEqual([
      ['llama', 'llama.cpp [A]'],
      ['vllm', 'vLLM [org/B]'],
    ]);
  });

  test('formats flags and redacts common credential flags', () => {
    expect(displayFlags([
      'vllm', 'serve', 'org/model', '--port=8000', '--api-key', 'secret-value', '--tensor-parallel-size', '2',
    ])).toEqual([
      { key: 'api-key', value: '[redacted]' },
      { key: 'port', value: '8000' },
      { key: 'tensor-parallel-size', value: '2' },
    ]);
  });
});

test('gpu-category cards never reach the LLM section', () => {
  const cards = collectLlmCards(sample([
    card(7, 'llm', 'flm'),
    card(8, 'gpu'),
  ]));
  expect(cards.map(({ engine, title }) => [engine, title])).toEqual([['flm', 't7']]);
  expect(engineLabel('flm')).toBe('FastFlowLM');
});

test('cards without an engine fall back to the "other" key', () => {
  const cards = collectLlmCards(sample([card(10, 'llm', null, 'weird')]));
  expect(cards).toHaveLength(1);
  expect(cards[0].engine).toBe('other');
  expect(cards[0].title).toBe('weird');
  expect(engineLabel('other')).toBe('Other AI');
});

test('unknown engine labels fall back to the raw key', () => {
  const cards = collectLlmCards(sample([card(9, 'llm', 'mystery-engine', 'weird')]));
  expect(cards).toHaveLength(1);
  expect(cards[0].engine).toBe('mystery-engine');
  expect(cards[0].title).toBe('weird');
  expect(engineLabel('mystery-engine')).toBe('mystery-engine');
});