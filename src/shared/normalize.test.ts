import { describe, expect, test } from 'bun:test';

import { normalizeSample } from './normalize.ts';

// Minimal valid schema-2 payload. The daemon's meta keys (host/seq/ts/version)
// are not part of the Sample the client stores, so only schema/tasks/
// ollama_models matter here.
const fixture = (over?: Record<string, unknown>): Record<string, unknown> => ({
  gpu: { util: 5, mem_used: 1024, mem_total: 8192, temp: 40, power_w: 10, power_cap_w: 60 },
  sys: { ram_used: 1, ram_total: 2, swap_used: 0, swap_total: 0, load1: 0, load5: 0, load15: 0, cpu: 3 },
  schema: 2,
  tasks: [],
  ollama_models: [],
  ...over,
});

const card = (pid: number, category: 'llm' | 'gpu') => ({
  pid,
  process: { name: `p${pid}`, user: 'u', unit: null, cmdline: `p${pid}`, argv: [`p${pid}`], rss_kb: 1, threads: 2, cpu_pct: null },
  gpu: { pct: null, vram_kb: null, types: null },
  task: { category, engine: category === 'llm' ? 'llama' : null, title: `t${pid}`, model: null, backend: null, port: null, alias: null, flags: {} },
  style: { color: null },
});

describe('normalizeSample (schema 2)', () => {
  test('passes tasks and top-level ollama_models through', () => {
    const tasks = [card(11, 'llm'), card(22, 'gpu')];
    const models = [{ name: 'org/E:latest', size_vram: 1024 }];
    const sample = normalizeSample(fixture({ tasks, ollama_models: models }));
    expect(sample.tasks).toEqual(tasks);
    expect(sample.ollama_models).toEqual(models);
    expect(sample.schemaError).toBeNull();
  });

  test('flags a schema mismatch instead of throwing or emptying the list', () => {
    // An older daemon (schema 1): no tasks field, no schema field. The sample
    // still passes through with empty-but-valid fields plus a schemaError the
    // panel can banner on.
    const legacy = { gpu: fixture().gpu, sys: fixture().sys };
    const sample = normalizeSample(legacy);
    expect(typeof sample.schemaError).toBe('string');
    expect(sample.schemaError!.length).toBeGreaterThan(0);
    expect(Array.isArray(sample.tasks)).toBe(true);

    // A future daemon on schema 3: tasks pass through, but the flag is still set.
    const future = normalizeSample(fixture({ schema: 3 }));
    expect(typeof future.schemaError).toBe('string');

    // Only the number 2 is accepted; strings and other types are flagged.
    for (const schema of ['2', 1, 3, undefined, null]) {
      const flagged = normalizeSample(fixture({ schema }));
      expect(typeof flagged.schemaError).toBe('string');
    }
  });

  test('drops malformed tasks and defaults missing optional fields', () => {
    const sample = normalizeSample(fixture({
      tasks: [card(11, 'llm'), 'junk', null, 42, { pid: 12 }],
    }));
    // Only entries with a numeric pid survive; junk drops, the pid-only card
    // degrades to a sparse one instead of vanishing.
    expect(sample.tasks).toHaveLength(2);
    expect(sample.tasks[0].process.argv).toEqual(['p11']);
    expect(sample.tasks[0].gpu).toEqual({ pct: null, vram_kb: null, types: null });
    const sparse = sample.tasks[1];
    expect(sparse.pid).toBe(12);
    expect(sparse.process).toEqual({ name: '', user: '', unit: null, cmdline: '', argv: [], rss_kb: null, threads: null, cpu_pct: null });
    expect(sparse.gpu).toBeNull();
    expect(sparse.task.flags).toEqual({});
    expect(sparse.task.category).toBe('llm');
    expect(sparse.style.color).toBeNull();
  });

  test('normalizes current_user and can_kill_all', () => {
    expect(normalizeSample(fixture({ current_user: 'me', can_kill_all: true })).current_user).toBe('me');
    expect(normalizeSample(fixture({ current_user: 5, can_kill_all: 'yes' })).current_user).toBeUndefined();
    expect(normalizeSample(fixture({ can_kill_all: true })).can_kill_all).toBe(true);
  });

  test('still rejects non-object payloads', () => {
    expect(() => normalizeSample(null)).toThrow();
    expect(() => normalizeSample('x')).toThrow();
    expect(() => normalizeSample({})).toThrow();
  });
});