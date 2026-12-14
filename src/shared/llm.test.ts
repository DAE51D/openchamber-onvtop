import { describe, expect, test } from 'bun:test';

import { collectLlmCards, displayFlags, engineLabel } from './llm.ts';
import type { LlmSample } from './types.ts';

const emptyLlm = (): LlmSample => ({
  llama: [], ollama: [], vllm: [], sglang: [], tgi: [], flm: [],
  lemonade: [], other: [], ollama_models: [],
});

describe('LLM process cards', () => {
  test('includes only model-serving entries with model identifiers', () => {
    const llm = emptyLlm();
    llm.llama.push({ pid: 22, model: '/models/a.gguf', alias: 'A', argv: ['llama-server'] });
    llm.vllm.push({ pid: 33, model: 'org/B', argv: ['vllm'] });
    llm.sglang.push({ pid: 44, model: 'org/C', argv: ['sglang'] });
    llm.tgi.push({ pid: 55, model: 'org/D', argv: ['text-generation-launcher'] });
    llm.ollama.push({ pid: 66, subcmd: 'serve' });
    llm.ollama_models.push({ name: 'org/E:latest', size_vram: 1024 });

    expect(collectLlmCards(llm).map(({ key, title }) => [key, title])).toEqual([
      ['ollama-model:org/E:latest', 'org/E:latest'],
      ['process:llama:22', 'A'],
      ['process:sglang:44', 'org/C'],
      ['process:tgi:55', 'org/D'],
      ['process:vllm:33', 'org/B'],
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

test('FastFlowLM processes get their own NPU engine card', () => {
  const cards = collectLlmCards({
    llama: [], ollama: [], vllm: [], sglang: [], tgi: [],
    lemonade: [], other: [], ollama_models: [],
    flm: [{ pid: 7, model: 'qwen3.5:9b', type: ['npu'] }],
  });
  expect(cards).toHaveLength(1);
  expect(cards[0].engine).toBe('flm');
  expect(engineLabel('flm')).toBe('FastFlowLM');
});

test('Lemonade gateway and backend cards render without a model', () => {
  // The lemond gateway card and Lemonade backend children (loom, halogen,
  // ...) carry a backend name instead of a model file, but must still render.
  const llm = {
    ...emptyLlm(),
    lemonade: [
      { pid: 10, name: 'lemond' },
      { pid: 11, name: 'loom-server', backend: 'loom' },
    ],
  } as LlmSample;
  const cards = collectLlmCards(llm);
  expect(cards.map(({ engine, title }) => [engine, title])).toEqual([
    ['lemonade', 'lemond'],
    ['lemonade', 'loom'],
  ]);
  expect(engineLabel('lemonade')).toBe('Lemonade');
});

test('other-bucket cards show the model file that caught them', () => {
  const llm = {
    ...emptyLlm(),
    other: [{ pid: 12, model: '/opt/m/Q4-NVFP4.basalt' }],
  } as LlmSample;
  const cards = collectLlmCards(llm);
  expect(cards).toHaveLength(1);
  expect(cards[0].engine).toBe('other');
  expect(cards[0].title).toBe('/opt/m/Q4-NVFP4.basalt');
  expect(engineLabel('other')).toBe('Other AI');
});

test('unknown engine keys render with a grey generic fallback', () => {
  // A future daemon that adds an engine key this client has never heard of
  // must still show it, labelled with the raw key, instead of dropping it.
  const llm = {
    ...emptyLlm(),
    'mystery-engine': [{ pid: 9, name: 'weird' }],
  } as LlmSample;
  const cards = collectLlmCards(llm);
  expect(cards).toHaveLength(1);
  expect(cards[0].engine).toBe('mystery-engine');
  expect(cards[0].title).toBe('weird');
  expect(engineLabel('mystery-engine')).toBe('mystery-engine');
});
