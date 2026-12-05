import {Easing, interpolate} from "remotion";
import {FPS} from "./timeline";

// GitHub-dark roles used as flat fields: ink and paper alternate, green and blue are whole-scene fields,
// green is also the single accent (the full stop). Never glows.
export const colors = {
  ink: "#0d1117",
  paper: "#f6f8fa",
  white: "#ffffff",
  green: "#39d353",
  blue: "#58a6ff",
  gray: "#c9d1d9",
  mute: "#8b949e",
  rule: "#d0d7de",
} as const;

export const sans = "'Inter', sans-serif";
export const mono = "'JetBrains Mono', monospace";

export const ease = Easing.bezier(0.16, 1, 0.3, 1);
export const inOut = Easing.bezier(0.76, 0, 0.24, 1);
/** Slight overshoot: dots and pills only. */
export const pop = Easing.bezier(0.22, 1.25, 0.36, 1);
export const expoOut = Easing.out(Easing.exp);

/** 0..1 progress between two scene-local times in seconds. */
export const prog = (frame: number, startSec: number, endSec: number, easing: (t: number) => number = ease) =>
  interpolate(frame, [startSec * FPS, endSec * FPS], [0, 1], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp", easing,
  });

/** Fade-in that reaches full opacity early in the move. */
export const fadeIn = (p: number) => interpolate(p, [0, 0.3, 1], [0, 1, 1]);
