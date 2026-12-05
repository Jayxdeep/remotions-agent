import type {CSSProperties, ReactNode} from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {colors, fadeIn, mono, prog, sans} from "./theme";

/** Flat colour field. Corner labels stay fixed across cuts so the film reads as one system. */
export const Stage = ({bg, children, center = true, section}: {
  bg: string; children: ReactNode; center?: boolean; section?: string;
}) => {
  const corner = bg === colors.ink ? colors.mute : "rgba(13,17,23,0.5)";
  const label: CSSProperties = {position: "absolute", top: 72, fontFamily: mono, fontSize: 20,
    letterSpacing: "0.12em", textTransform: "uppercase", color: corner};
  return (
    <AbsoluteFill style={{
      background: bg, fontFamily: sans, overflow: "hidden",
      ...(center ? {justifyContent: "center", alignItems: "center"} : {}),
    }}>
      {section ? <>
        <div style={{...label, left: 110}}>{section}</div>
        <div style={{...label, right: 110}}>minimi agent</div>
      </> : null}
      {children}
    </AbsoluteFill>
  );
};

/** "rise": fades up a few px and settles. */
export const Rise = ({start, duration = 0.45, children, style}: {
  start: number; duration?: number; children: ReactNode; style?: CSSProperties;
}) => {
  const p = prog(useCurrentFrame(), start, start + duration);
  return <div style={{opacity: fadeIn(p), transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px)`, ...style}}>
    {children}
  </div>;
};

/** "word-rise": each word fades up and settles; an optional coloured final stop is the only accent. */
export const Words = ({
  text, start, size = 96, color = colors.ink, weight = 600, stagger = 0.08, stop, bold = [], tracking = -0.035, style,
}: {
  text: string; start: number; size?: number; color?: string; weight?: number; stagger?: number;
  stop?: string; bold?: number[]; tracking?: number; style?: CSSProperties;
}) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");
  return (
    <div style={{
      display: "flex", flexWrap: "wrap", columnGap: size * 0.26, fontSize: size, fontWeight: weight,
      letterSpacing: `${tracking}em`, lineHeight: 1.08, color, ...style,
    }}>
      {words.map((w, i) => {
        const p = prog(frame, start + i * stagger, start + i * stagger + 0.45);
        const accent = stop && i === words.length - 1 && /[.?]$/.test(w);
        return (
          <span key={i} style={{
            display: "inline-block", opacity: fadeIn(p), fontWeight: bold.includes(i) ? 700 : undefined,
            transform: `translateY(${interpolate(p, [0, 1], [size / 4, 0])}px)`,
          }}>
            {accent ? <>{w.slice(0, -1)}<span style={{color: stop}}>{w.slice(-1)}</span></> : w}
          </span>
        );
      })}
    </div>
  );
};

export const Label = ({children, color = colors.mute, style}: {children: ReactNode; color?: string; style?: CSSProperties}) => (
  <div style={{fontFamily: mono, fontSize: 22, letterSpacing: "0.12em", textTransform: "uppercase", color, ...style}}>
    {children}
  </div>
);
