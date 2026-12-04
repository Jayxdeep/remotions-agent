// Single source of timing truth. Scenes read their slot through props; adjust timing here only.
export const COMPOSITION_ID = "MinimiAgent";
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export type SceneTiming = {id: string; from: number; durationInFrames: number};

export const scenes = [
  {id: "problem", from: 0, durationInFrames: 300},
  {id: "architecture", from: 300, durationInFrames: 300},
  {id: "memory", from: 600, durationInFrames: 450},
  {id: "security", from: 1050, durationInFrames: 300},
  {id: "outro", from: 1350, durationInFrames: 300},
] as const satisfies readonly SceneTiming[];

export type SceneId = (typeof scenes)[number]["id"];
export const DURATION_IN_FRAMES = 1650;
