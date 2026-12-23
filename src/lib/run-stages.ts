/**
 * The stages a run passes through, in order.
 *
 * Named here rather than as string literals at each call site, so the set
 * the agent writes and the set the UI renders cannot drift apart — a stage
 * written but never displayed would look like the run hanging.
 *
 * Kept apart from `runs.ts` so client components can import them without
 * pulling the Prisma client, which `runs.ts` imports, into the browser
 * bundle.
 */
export const RUN_STAGES = [
  "sandbox",
  "generating",
  "typecheck",
  "bundle",
  "done",
] as const;

export type RunStage = (typeof RUN_STAGES)[number];

export const STAGE_LABELS: Record<RunStage, string> = {
  sandbox: "Starting a sandbox",
  generating: "Generating code",
  typecheck: "Type-checking",
  bundle: "Bundling",
  done: "Done",
};
