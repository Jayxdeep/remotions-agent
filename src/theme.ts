import {Easing, interpolate, spring} from "remotion";
import {FPS} from "./timeline";

export const colors = {
  bg: "#0d1117",
  panel: "#161b22",
  border: "#30363d",
  green: "#39d353",
  blue: "#58a6ff",
  text: "#c9d1d9",
  dim: "#8b949e",
  amber: "#d29922",
  red: "#f85149",
} as const;

export const mono = "'JetBrains Mono', monospace";
export const ease = Easing.bezier(0.16, 1, 0.3, 1);

/** 0..1 progress between two scene-local times in seconds. */
export const prog = (frame: number, startSec: number, endSec: number, easing = ease) =>
  interpolate(frame, [startSec * FPS, endSec * FPS], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing,
  });

/** Spring 0..1 starting at a scene-local second. */
export const pop = (frame: number, startSec: number) =>
  spring({frame: Math.max(0, frame - startSec * FPS), fps: FPS, config: {damping: 14, stiffness: 160}});
