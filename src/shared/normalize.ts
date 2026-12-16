// Wire-format normalization for the nvstats daemon payload (schema 2).
// Split out of service/main.ts so tests can exercise it without starting
// the service. The daemon is the single source of truth for cards; this
// only checks shape and defaults the optional fields.
import type { OllamaModel, Sample, TaskCard } from './types.ts';

export const EXPECTED_SCHEMA = 2;

function normalizeCard(value: unknown): TaskCard | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const card = value as Record<string, any>;
  // Only the pid is required to keep a card; everything else defaults. A
  // slightly-malformed future card degrades to a sparse one instead of
  // silently vanishing from the panel.
  if (typeof card.pid !== 'number') return null;
  const process = (card.process && typeof card.process === 'object' ? card.process : {}) as Record<string, any>;
  const task = (card.task && typeof card.task === 'object' ? card.task : {}) as Record<string, any>;
  return {
    pid: card.pid,
    process: {
      name: typeof process.name === 'string' ? process.name : '',
      user: typeof process.user === 'string' ? process.user : '',
      unit: typeof process.unit === 'string' ? process.unit : null,
      cmdline: typeof process.cmdline === 'string' ? process.cmdline : '',
      cmdline_summary: typeof process.cmdline_summary === 'string' ? process.cmdline_summary : undefined,
      argv: Array.isArray(process.argv) ? process.argv : [],
      rss_kb: typeof process.rss_kb === 'number' ? process.rss_kb : null,
      threads: typeof process.threads === 'number' ? process.threads : null,
      cpu_pct: typeof process.cpu_pct === 'number' ? process.cpu_pct : null,
    },
    gpu: card.gpu && typeof card.gpu === 'object' && !Array.isArray(card.gpu) ? {
      pct: typeof card.gpu.pct === 'number' ? card.gpu.pct : null,
      vram_kb: typeof card.gpu.vram_kb === 'number' ? card.gpu.vram_kb : null,
      types: Array.isArray(card.gpu.types) ? card.gpu.types : null,
    } : null,
    task: {
      category: task.category === 'gpu' ? 'gpu' : 'llm',
      engine: typeof task.engine === 'string' ? task.engine : null,
      title: typeof task.title === 'string' ? task.title : '',
      model: typeof task.model === 'string' ? task.model : null,
      backend: typeof task.backend === 'string' ? task.backend : null,
      port: typeof task.port === 'string' ? task.port : null,
      alias: typeof task.alias === 'string' ? task.alias : null,
      flags: task.flags && typeof task.flags === 'object' && !Array.isArray(task.flags) ? { ...task.flags } : {},
    },
    style: { color: card.style && typeof card.style.color === 'string' ? card.style.color : null },
  };
}

export function normalizeSample(value: unknown): Sample {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('invalid nvstats response');
  }
  const data = value as Record<string, any>;
  if (!data.gpu || !data.sys || typeof data.gpu !== 'object' || typeof data.sys !== 'object') {
    throw new Error('invalid nvstats response: missing GPU or system data');
  }
  // Schema gate: never throw on a mismatch — pass the sample through with
  // schemaError set so the panel banners "upgrade needed" instead of showing
  // an empty list against an older (or newer) daemon.
  const schema = data.schema;
  const schemaError = schema === EXPECTED_SCHEMA
    ? null
    : `nvstats-service schema ${schema === undefined ? 'missing' : JSON.stringify(schema)}; this onvtop expects schema ${EXPECTED_SCHEMA} — update nvstats-service`;
  return {
    gpu: data.gpu,
    npu: data.npu && typeof data.npu === 'object' ? data.npu : null,
    sys: data.sys,
    tasks: Array.isArray(data.tasks) ? data.tasks.map(normalizeCard).filter((c: TaskCard | null): c is TaskCard => c !== null) : [],
    ollama_models: Array.isArray(data.ollama_models) ? data.ollama_models as OllamaModel[] : [],
    schemaError,
    current_user: typeof data.current_user === 'string' ? data.current_user : undefined,
    can_kill_all: typeof data.can_kill_all === 'boolean' ? data.can_kill_all : undefined,
  };
}