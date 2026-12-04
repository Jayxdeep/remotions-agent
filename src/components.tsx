import type {CSSProperties, ReactNode} from "react";
import {AbsoluteFill, interpolate, random, useCurrentFrame} from "remotion";
import {FPS} from "./timeline";
import type {SceneTiming} from "./timeline";
import {colors, mono, prog} from "./theme";

/** Full-frame dark background with a faint grid; fades in and out at the scene edges. */
export const Stage = ({scene, children}: {scene: SceneTiming; children: ReactNode}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 8, scene.durationInFrames - 8, scene.durationInFrames], [0, 1, 1, 0], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill style={{
      background: colors.bg, fontFamily: mono, color: colors.text, overflow: "hidden", opacity,
      backgroundImage: `linear-gradient(${colors.panel} 1px, transparent 1px), linear-gradient(90deg, ${colors.panel} 1px, transparent 1px)`,
      backgroundSize: "60px 60px",
    }}>
      {children}
    </AbsoluteFill>
  );
};

export const Cursor = ({color = colors.green}: {color?: string}) => {
  const frame = useCurrentFrame();
  return <span style={{color, opacity: Math.floor(frame / 15) % 2 === 0 ? 1 : 0}}>▋</span>;
};

/** Types `text` from `start` at `cps` characters per second; shows a cursor while typing. */
export const Typed = ({text, start, cps = 40, style, cursor = true}: {
  text: string; start: number; cps?: number; style?: CSSProperties; cursor?: boolean;
}) => {
  const frame = useCurrentFrame();
  const chars = Math.floor(Math.max(0, frame / FPS - start) * cps);
  if (frame < start * FPS) return null;
  const done = chars >= text.length;
  return (
    <div style={{whiteSpace: "pre", ...style}}>
      {text.slice(0, chars)}{cursor && !done ? <Cursor /> : null}
    </div>
  );
};

/** Text that appears at `start` with a short RGB-split jitter, then settles. */
export const Glitch = ({children, start, duration = 0.4, style}: {
  children: string; start: number; duration?: number; style?: CSSProperties;
}) => {
  const frame = useCurrentFrame();
  if (frame < start * FPS) return null;
  const active = frame < (start + duration) * FPS;
  const dx = active ? (random(`gx${frame}`) - 0.5) * 16 : 0;
  const dy = active ? (random(`gy${frame}`) - 0.5) * 6 : 0;
  return (
    <div style={{
      opacity: prog(frame, start, start + 0.1),
      transform: `translate(${dx}px, ${dy}px)`,
      textShadow: active ? `${-dx}px 0 ${colors.red}, ${dx}px 0 ${colors.blue}` : "none",
      ...style,
    }}>
      {children}
    </div>
  );
};

export const Panel = ({children, style}: {children: ReactNode; style?: CSSProperties}) => (
  <div style={{
    background: colors.panel, border: `2px solid ${colors.border}`, borderRadius: 14, padding: 28, ...style,
  }}>
    {children}
  </div>
);
