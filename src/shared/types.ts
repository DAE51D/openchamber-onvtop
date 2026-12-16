// The /stats contract between the service and the panel.

export type GpuSample = {
  util: number | null;
  mem_used: number | null; // MiB (same units returned by amd-smi/nvidia-smi)
  mem_total: number | null; // MiB
  temp: number | null; // °C
  power_w: number | null; // W
  power_cap_w: number | null; // W
};

// Only present on hosts with an NPU. `readable: false` means the chip exists but
// cannot be read (shown as N/A); `util` is an activity estimate (see nvstats-service).
export type NpuSample = {
  present: boolean;
  readable: boolean;
  reason?: string | null;
  name?: string | null;
  util: number | null;
  tasks?: number | null;
  clock_mhz?: number | null;
};

export type SysSample = {
  ram_used: number; // bytes
  ram_total: number; // bytes
  swap_used: number; // bytes
  swap_total: number; // bytes
  load1: number;
  load5: number;
  load15: number;
  cpu: number | null; // %
};

// Schema 2 (nvstats-service v2.0.0): one flat `tasks` array of cards replaces
// the old per-engine `llm` buckets and `gpu_procs`. The daemon is the single
// source of truth for category, title and color — clients render `task.title`
// verbatim and hold no classification, filtering (beyond the category toggle)
// or title logic.
export type TaskCard = {
  pid: number;
  process: {
    name: string;
    user: string;
    unit: string | null; // "system:x.service" / "user:x.service"; null when not in a restartable unit
    cmdline: string;
    // Daemon's short one-line command summary (exe + first real arg, capped).
    // Optional: absent on daemons older than schema-2's cmdline_summary. The
    // panel does not render it today; carried for completeness/parity.
    cmdline_summary?: string;
    argv?: string[];
    rss_kb: number | null;
    threads: number | null;
    cpu_pct: number | null;
  };
  gpu: { pct: number | null; vram_kb: number | null; types: string[] | null } | null;
  task: {
    category: 'llm' | 'gpu';
    engine: string | null;
    title: string; // daemon-resolved display string, rendered verbatim
    model: string | null;
    backend: string | null;
    port: string | null;
    alias: string | null;
    flags: Record<string, string | null>; // server-parsed runtime knobs, keyed by argv spelling; valueless flags (--flash-attn) carry null
  };
  style: { color: string | null };
};

export type OllamaModel = {
  name: string;
  model?: string | null;
  size?: number | null;
  size_vram?: number | null;
  quantization?: string | null;
  parameter_size?: string | null;
};

export type Sample = {
  gpu: GpuSample;
  npu?: NpuSample | null;
  sys: SysSample;
  tasks: TaskCard[];
  ollama_models: OllamaModel[];
  // Set when the daemon's schema is not 2 ("upgrade needed"): the sample still
  // passes through so the panel can banner instead of showing an empty list.
  schemaError: string | null;
  // Local D-Bus samples only; absent over HTTP (read-only).
  current_user?: string;
  can_kill_all?: boolean;
};

export type HistorySeries = {
  util: (number | null)[];
  mem: (number | null)[]; // percentage 0-100
  temp: (number | null)[];
  power: (number | null)[];
  cpu: (number | null)[];
  npu: (number | null)[];
  times: number[]; // service-side sample time (ms) of each point, same length as every series
};

export type Stats = {
  sample: Sample;
  history: HistorySeries;
  timestamp: number;
  sourceAvailable: boolean;
  sourceLabel: string;
  sourceError: string | null;
  localSourceAvailable: boolean;
  localSourceReason: string | null;
  // True when kill/restart can be sent to the selected source (local D-Bus).
  controlAvailable: boolean;
};

export const HISTORY_LENGTH = 21; // match knvtop's 21-point graph window
// Points kept beyond the visible window so a line always continues off the left edge
// (the SVG clips it) instead of its end jumping when the oldest point is dropped.
export const HISTORY_POINTS = HISTORY_LENGTH + 4;
export const SAMPLE_INTERVAL_MS = 1000; // knvtop samples once per second
