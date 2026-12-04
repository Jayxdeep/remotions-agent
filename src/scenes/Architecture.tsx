import {interpolate, useCurrentFrame} from "remotion";
import {Glitch, Stage} from "../components";
import type {SceneTiming} from "../timeline";
import {colors, pop, prog} from "../theme";

const nodes = [
  {label: "User", sub: "message", color: colors.text},
  {label: "Planner", sub: "LLM call 1", color: colors.blue},
  {label: "Code", sub: "SQLite + Tavily", color: colors.green},
  {label: "Synthesizer", sub: "LLM call 2", color: colors.blue},
  {label: "Stream", sub: "SSE", color: colors.text},
];
const W = 280, GAP = 70, LEFT = (1920 - (5 * W + 4 * GAP)) / 2;
const bullets = ["2 LLM calls per turn.", "0 frameworks.", "Deterministic recall. No vector DB."];

// 10–20 s · the pipeline builds left to right, then the principle and three numbers.
export const Architecture = ({scene}: {scene: SceneTiming}) => {
  const frame = useCurrentFrame();
  return (
    <Stage scene={scene}>
      {nodes.map((n, i) => {
        const s = pop(frame, 0.3 + i * 0.45);
        return (
          <div key={n.label} style={{
            position: "absolute", left: LEFT + i * (W + GAP), top: 170, width: W, height: 150,
            border: `3px solid ${n.color}`, borderRadius: 14, background: colors.panel,
            display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
            opacity: s, transform: `scale(${0.6 + 0.4 * s})`, boxShadow: `0 0 ${30 * s}px ${n.color}33`,
          }}>
            <div style={{fontSize: 36, fontWeight: 700, color: n.color}}>{n.label}</div>
            <div style={{fontSize: 22, color: colors.dim, marginTop: 8}}>{n.sub}</div>
          </div>
        );
      })}
      {nodes.slice(1).map((_, i) => {
        const p = prog(frame, 0.55 + i * 0.45, 0.85 + i * 0.45);
        const x = LEFT + (i + 1) * W + i * GAP;
        return <div key={i} style={{
          position: "absolute", left: x + 8, top: 243, width: (GAP - 16) * p, height: 4, background: colors.dim,
        }} />;
      })}
      <div style={{position: "absolute", left: LEFT, top: 420, fontSize: 84, fontWeight: 700, lineHeight: 1.25}}>
        <Glitch start={3.2} style={{color: colors.blue}}>AI for judgment.</Glitch>
        <Glitch start={3.9} style={{color: colors.green}}>Code for state.</Glitch>
      </div>
      <div style={{position: "absolute", left: 1060, top: 450, fontSize: 34, lineHeight: 2, whiteSpace: "nowrap"}}>
        {bullets.map((b, i) => {
          const p = prog(frame, 5.4 + i * 0.5, 6.0 + i * 0.5);
          return <div key={b} style={{opacity: p, transform: `translateX(${interpolate(p, [0, 1], [-80, 0])}px)`}}>
            <span style={{color: colors.green}}>▸ </span>{b}
          </div>;
        })}
      </div>
    </Stage>
  );
};
