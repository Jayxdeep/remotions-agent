import {interpolate, useCurrentFrame} from "remotion";
import {Glitch, Panel, Stage, Typed} from "../components";
import type {SceneTiming} from "../timeline";
import {colors, pop, prog} from "../theme";

const L = {x: 80, w: 760}, R = {x: 1080, w: 760}, TOP = 110;
const rows = [
  {y: 300, subject: "Supabase", value: "Pro $25/mo"},
  {y: 390, subject: "Neon", value: "Scale $19/mo"},
];
const cards = [
  {y: 330, url: "supabase.com/pricing", text: "Pro plan · $25/month"},
  {y: 450, url: "neon.tech/pricing", text: "Usage-based compute"},
];

// 20–35 s · stored snapshots on the left, live search on the right, a glowing link, then verdicts.
export const Memory = ({scene}: {scene: SceneTiming}) => {
  const frame = useCurrentFrame();
  const slide = (start: number, dir: number) => {
    const p = prog(frame, start, start + 0.7);
    return {opacity: p, transform: `translateX(${interpolate(p, [0, 1], [dir * 120, 0])}px)`};
  };
  const price = Math.round(interpolate(prog(frame, 10, 11.2), [0, 1], [0, 25]));
  return (
    <Stage scene={scene}>
      <Panel style={{position: "absolute", left: L.x, top: TOP, width: L.w, height: 440, ...slide(0, -1)}}>
        <div style={{fontSize: 28, color: colors.green}}>■ SQLite · snapshots</div>
        <div style={{display: "flex", fontSize: 20, color: colors.dim, marginTop: 34, gap: 20}}>
          <span style={{width: 180}}>subject</span><span style={{width: 260}}>value</span><span>observed</span>
        </div>
      </Panel>
      {rows.map((r, i) => (
        <div key={r.subject} style={{
          position: "absolute", left: L.x + 30, top: r.y, width: L.w - 60, height: 64, display: "flex",
          alignItems: "center", gap: 20, fontSize: 26, borderTop: `1px solid ${colors.border}`,
          opacity: prog(frame, 1 + i * 0.4, 1.4 + i * 0.4),
        }}>
          <span style={{width: 180}}>{r.subject}</span>
          <span style={{width: 260, color: colors.text}}>{r.value}</span>
          <span style={{color: colors.blue}}>Nov 3</span>
        </div>
      ))}
      <Panel style={{position: "absolute", left: R.x, top: TOP, width: R.w, height: 440, ...slide(0.2, 1)}}>
        <div style={{fontSize: 28, color: colors.blue}}>◉ Tavily · live search</div>
        <div style={{fontSize: 24, marginTop: 30, color: colors.dim}}>
          <Typed start={2} cps={28} text={'query: "Supabase pricing", "Neon pricing"'} />
        </div>
      </Panel>
      {cards.map((c, i) => {
        const s = pop(frame, 3.8 + i * 0.5);
        return (
          <div key={c.url} style={{
            position: "absolute", left: R.x + 30, top: c.y, width: R.w - 60, padding: "14px 20px",
            border: `1px solid ${colors.border}`, borderRadius: 10, background: colors.bg,
            opacity: s, transform: `translateY(${(1 - s) * 30}px)`,
          }}>
            <div style={{fontSize: 20, color: colors.green}}>{c.url}</div>
            <div style={{fontSize: 26, marginTop: 6}}>{c.text}</div>
          </div>
        );
      })}
      <svg width={1920} height={1080} style={{position: "absolute", inset: 0}}>
        <defs>
          <filter id="glow"><feGaussianBlur stdDeviation="6" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        </defs>
        {rows.map((r, i) => {
          const y1 = r.y + 32, y2 = cards[i].y + 45, x1 = L.x + L.w - 40, x2 = R.x + 20;
          const p = prog(frame, 5 + i * 0.6, 6 + i * 0.6);
          return <path key={i} d={`M ${x1} ${y1} C ${x1 + 200} ${y1}, ${x2 - 200} ${y2}, ${x2} ${y2}`}
            stroke={i === 0 ? colors.green : colors.amber} strokeWidth={4} fill="none" filter="url(#glow)"
            pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />;
        })}
      </svg>
      <div style={{position: "absolute", left: L.x, top: 580, fontSize: 28, color: colors.blue, opacity: prog(frame, 6.6, 7.2)}}>
        Snapshot observed: Nov 3
      </div>
      <div style={{position: "absolute", left: R.x, top: 580, fontSize: 28, color: colors.blue, opacity: prog(frame, 6.9, 7.5)}}>
        Live search: Today
      </div>
      <div style={{position: "absolute", left: L.x, top: 700, fontSize: 56, fontWeight: 700, lineHeight: 1.6}}>
        <Glitch start={8.5} style={{color: colors.amber}}>Changed:   Neon Scale $19/mo → usage-based</Glitch>
        <Glitch start={10} style={{color: colors.green}}>{`Unchanged: Supabase Pro remains $${price}/mo`}</Glitch>
      </div>
    </Stage>
  );
};
