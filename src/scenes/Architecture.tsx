import {interpolate, useCurrentFrame} from "remotion";
import {Label, Rise, Stage, Words} from "../components";
import {colors, inOut, mono, pop, prog} from "../theme";

const S = "02 — Architecture";

export const Judgment = () => (
  <Stage bg={colors.ink} section={S}>
    <Words text="AI for judgment." start={0.1} size={160} tracking={-0.045} color={colors.white} stop={colors.green} />
  </Stage>
);

export const State = () => (
  <Stage bg={colors.green} section={S}>
    <Words text="Code for state." start={0.1} size={160} tracking={-0.045} />
  </Stage>
);

// One rule, five stops. The two model calls are the only green dots.
const NODES = [
  {name: "User", sub: "message", llm: false},
  {name: "Planner", sub: "LLM call 1", llm: true},
  {name: "Code", sub: "SQLite · Tavily", llm: false},
  {name: "Synthesizer", sub: "LLM call 2", llm: true},
  {name: "Stream", sub: "SSE", llm: false},
];
const X0 = 220, STEP = 370, Y = 470;

export const Pipeline = () => {
  const frame = useCurrentFrame();
  const draw = prog(frame, 0.05, 0.9, inOut);
  const travel = prog(frame, 1.2, 2.6, inOut);
  return (
    <Stage bg={colors.paper} center={false} section={S}>
      <div style={{position: "absolute", left: X0, top: Y - 1.5, width: 4 * STEP * draw, height: 3, background: colors.ink}} />
      {NODES.map((n, i) => {
        const x = X0 + i * STEP;
        const start = 0.25 + i * 0.16;
        const size = n.llm ? 48 : 22;
        return (
          <div key={n.name}>
            <div style={{
              position: "absolute", left: x - size / 2, top: Y - size / 2, width: size, height: size, borderRadius: size,
              background: n.llm ? colors.green : colors.ink, transform: `scale(${prog(frame, start, start + 0.45, pop)})`,
            }} />
            <Rise start={start + 0.1} style={{position: "absolute", left: x, top: Y - 120}}>
              <div style={{transform: "translateX(-50%)", fontSize: 40, fontWeight: 600, letterSpacing: "-0.02em", whiteSpace: "nowrap"}}>{n.name}</div>
            </Rise>
            <Rise start={start + 0.2} style={{position: "absolute", left: x, top: Y + 52}}>
              <div style={{transform: "translateX(-50%)", fontFamily: mono, fontSize: 22, color: colors.mute, whiteSpace: "nowrap"}}>{n.sub}</div>
            </Rise>
          </div>
        );
      })}
      <div style={{
        position: "absolute", left: X0 + 4 * STEP * travel - 7, top: Y - 7, width: 14, height: 14, borderRadius: 7,
        background: colors.ink, boxShadow: `0 0 0 6px ${colors.paper}`, opacity: travel > 0 && travel < 1 ? 1 : 0,
      }} />
      <div style={{position: "absolute", left: 160, bottom: 110}}>
        <Words text="Two calls. Everything else is code." start={1.9} size={54} weight={500} stagger={0.05} stop={colors.green} />
      </div>
    </Stage>
  );
};

// "odometer": the big figure rolls up, the caption rolls with it.
const ROWS = [["2", "model calls per turn."], ["0", "frameworks."], ["1", "tool: web search."]];
const ROW = 380;

export const Numbers = () => {
  const frame = useCurrentFrame();
  const roll = prog(frame, 1.0, 1.45, inOut) + prog(frame, 2.0, 2.45, inOut);
  return (
    <Stage bg={colors.green} center={false} section={S}>
      <Rise start={0.05} style={{position: "absolute", left: 160, top: 540 - ROW / 2, height: ROW, width: 1600, overflow: "hidden"}}>
        {ROWS.map(([n, caption], i) => (
          <div key={n} style={{
            position: "absolute", top: (i - roll) * ROW, height: ROW, display: "flex", alignItems: "center", gap: 56,
            opacity: interpolate(Math.abs(i - roll), [0, 0.6], [1, 0.25], {extrapolateRight: "clamp"}),
          }}>
            <span style={{fontSize: 380, fontWeight: 600, letterSpacing: "-0.06em", lineHeight: 1, width: 260}}>{n}</span>
            <span style={{fontSize: 80, fontWeight: 500, letterSpacing: "-0.03em"}}>{caption}</span>
          </div>
        ))}
      </Rise>
      <Label color="rgba(13,17,23,0.6)" style={{position: "absolute", left: 160, bottom: 110}}>No agent frameworks. Raw TypeScript, Express, SQLite.</Label>
    </Stage>
  );
};
