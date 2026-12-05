// Single source of timing truth. Every scene is a whole or half bar; cuts land on the grid.
export const COMPOSITION_ID = "MinimiAgent";
export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;
/** One bar in seconds: the cut rhythm (Nayaab-style, ~2.1–2.3 s). */
export const BAR = 2.1;

const plan = [
  ["agent", 1], ["ask", 1], ["nov3", 1], ["monday", 1], ["neighbours", 1.5],
  ["judgment", 1], ["state", 1], ["pipeline", 1.5], ["numbers", 1.5],
  ["sql", 1], ["snapshots", 3], ["changed", 1], ["unchanged", 1],
  ["data", 1], ["fence", 1.5], ["honest", 1], ["tests", 1.5],
  ["ui", 2.5], ["endcard", 2],
] as const;

export type SceneId = (typeof plan)[number][0];
export type SceneTiming = { id: SceneId; from: number; durationInFrames: number };

let cursor = 0;
export const scenes: SceneTiming[] = plan.map(([id, bars]) => {
  const durationInFrames = Math.round(bars * BAR * FPS);
  const scene = { id, from: cursor, durationInFrames };
  cursor += durationInFrames;
  return scene;
});
export const DURATION_IN_FRAMES = cursor;
