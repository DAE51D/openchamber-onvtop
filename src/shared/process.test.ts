import { describe, expect, test } from 'bun:test';
import {
  canControlPid,
  canKill,
  canRestart,
  decideProcessAction,
  isProcessAction,
  llmProcesses,
  parseBusctlReply,
  parsePid,
} from './process.ts';
import type { Sample, TaskCard } from './types.ts';

const card = (over: Partial<TaskCard> & { pid: number }): TaskCard => ({
  process: { name: 'p', user: 'u', unit: null, cmdline: 'p', rss_kb: null, threads: null, cpu_pct: null },
  gpu: null,
  task: { category: 'llm', engine: 'llama', title: 't', model: null, backend: null, port: null, alias: null, flags: {} },
  style: { color: null },
  ...over,
});

const sample = (extra: Partial<Sample>): Sample => ({
  gpu: { util: null, mem_used: null, mem_total: null, temp: null, power_w: null, power_cap_w: null },
  sys: { ram_used: 0, ram_total: 0, swap_used: 0, swap_total: 0, load1: 0, load5: 0, load15: 0, cpu: null },
  tasks: [],
  ollama_models: [],
  schemaError: null,
  ...extra,
});

describe('process control helpers', () => {
  test('parsePid accepts positive integers above 1 only', () => {
    expect(parsePid(1234)).toBe(1234);
    expect(parsePid('1234')).toBe(1234);
    for (const bad of [0, 1, -5, 1.5, 'abc', '12 34', null, undefined, NaN]) expect(parsePid(bad)).toBeNull();
  });

  test('isProcessAction', () => {
    expect(isProcessAction('kill')).toBe(true);
    expect(isProcessAction('restart')).toBe(true);
    expect(isProcessAction('stop')).toBe(false);
  });

  test('parseBusctlReply reads the (b, s) reply', () => {
    expect(parseBusctlReply('bs true ""\n')).toEqual({ ok: true, message: '' });
    expect(parseBusctlReply('bs true "restarting llama-server.service"')).toEqual({
      ok: true,
      message: 'restarting llama-server.service',
    });
    expect(parseBusctlReply('bs false "process not found"')).toEqual({ ok: false, message: 'process not found' });
    expect(() => parseBusctlReply('garbage')).toThrow();
  });

  test('kill is allowed for own processes or with can_kill_all', () => {
    const own = card({ pid: 10, process: { name: 'p', user: 'me', unit: null, cmdline: '', rss_kb: null, threads: null, cpu_pct: null } });
    const other = card({ pid: 11, process: { name: 'p', user: 'root', unit: null, cmdline: '', rss_kb: null, threads: null, cpu_pct: null } });
    expect(canKill(sample({ current_user: 'me' }), own)).toBe(true);
    expect(canKill(sample({ current_user: 'me' }), other)).toBe(false);
    expect(canKill(sample({ current_user: 'me', can_kill_all: true }), other)).toBe(true);
    expect(canKill(sample({}), own)).toBe(false);
  });

  test('restart needs a unit; system units need can_kill_all', () => {
    expect(canRestart(sample({}), card({ pid: 10 }))).toBe(false);
    const withUnit = (unit: string) => card({ pid: 10, process: { name: 'p', user: 'u', unit, cmdline: '', rss_kb: null, threads: null, cpu_pct: null } });
    expect(canRestart(sample({}), withUnit('user:x.service'))).toBe(true);
    expect(canRestart(sample({}), withUnit('system:x.service'))).toBe(false);
    expect(canRestart(sample({ can_kill_all: true }), withUnit('system:x.service'))).toBe(true);
  });

  test('llmProcesses returns only the llm-category cards, verbatim', () => {
    const llm = card({ pid: 1 });
    const other = card({ pid: 2 });
    const gpuTask = card({ pid: 3, task: { category: 'gpu', engine: null, title: 't', model: null, backend: null, port: null, alias: null, flags: {} } });
    expect(llmProcesses(sample({ tasks: [llm, gpuTask, other] }))).toEqual([llm, other]);
    expect(llmProcesses(sample({}))).toEqual([]);
  });

  test('canControlPid requires an explicit llm category', () => {
    // The destructive /process path is strict: only a pid whose daemon-provided
    // category is EXPLICITLY 'llm' is eligible. A gpu-category pid, a pid not in
    // the sample, or a null sample are all refused.
    const llm = card({ pid: 1 });
    const gpuTask = card({ pid: 2, task: { category: 'gpu', engine: null, title: 't', model: null, backend: null, port: null, alias: null, flags: {} } });
    const s = sample({ tasks: [llm, gpuTask] });
    expect(canControlPid(s, 1)).toBe(true);
    expect(canControlPid(s, 2)).toBe(false);
    expect(canControlPid(s, 999)).toBe(false);
    expect(canControlPid(null, 1)).toBe(false);
    // A task whose category normalize defaulted (unknown string) is not llm.
    const unknown = card({ pid: 3, task: { category: 'nonsense' as never, engine: null, title: 't', model: null, backend: null, port: null, alias: null, flags: {} } });
    expect(canControlPid(sample({ tasks: [unknown] }), 3)).toBe(false);
  });

  test('decideProcessAction: a mixed LLM/GPU sample rejects the GPU pid without calling the daemon, dispatches for the LLM pid', async () => {
    // Mirrors the service's /process flow: guard (canControlPid) then decide.
    // The stub executor records whether the daemon was touched.
    const llm = card({ pid: 1 });
    const gpuTask = card({ pid: 2, task: { category: 'gpu', engine: null, title: 't', model: null, backend: null, port: null, alias: null, flags: {} } });
    const s = sample({ tasks: [llm, gpuTask] });
    let daemonCalls = 0;
    const run = async () => { daemonCalls++; return { ok: true, message: 'killed' }; };

    // GPU pid: rejected, daemon NOT called.
    const gpuResult = await decideProcessAction(canControlPid(s, 2), run);
    expect(gpuResult).toEqual({ ok: false, message: 'process not found' });
    expect(daemonCalls).toBe(0);

    // LLM pid: dispatched, daemon called once.
    const llmResult = await decideProcessAction(canControlPid(s, 1), run);
    expect(llmResult).toEqual({ ok: true, message: 'killed' });
    expect(daemonCalls).toBe(1);
  });
});