import {interpolate, useCurrentFrame} from "remotion";
import {Label, Rise, Stage, Words} from "../components";
import {colors, fadeIn, inOut, mono, pop, prog} from "../theme";

const S = "03 — Memory";

export const Sql = () => (
  <Stage bg={colors.ink} section={S}>
    <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 30}}>
      <Words text="Memory is SQL." start={0.1} size={160} tracking={-0.045} color={colors.white} stop={colors.green} />
      <Rise start={0.8}><div style={{fontSize: 40, color: colors.mute}}>Episodes and snapshots, keyed by exact time.</div></Rise>
    </div>
  </Stage>
);

// Swiss table: then vs. today, verdict pills pop and stretch last.
const COLS = [160, 600, 1060, 1500];
const ROWS = [
  {subject: "Supabase", then: "Pro $25/mo", now: "Pro $25/mo", verdict: "Unchanged", bg: colors.ink, fg: colors.white},
  {subject: "Neon", then: "Scale $19/mo", now: "Usage-based", verdict: "Changed", bg: colors.green, fg: colors.ink},
];
const HEAD = 400, ROW_H = 150;

export const Snapshots = () => {
  const frame = useCurrentFrame();
  const rule = (start: number) => 1600 * prog(frame, start, start + 0.8, inOut);
  return (
    <Stage bg={colors.paper} center={false} section={S}>
      <div style={{position: "absolute", left: 160, top: 170}}>
        <Words text="Then, and now." start={0.05} size={96} tracking={-0.04} stop={colors.green} />
      </div>
      {["Subject", "Then · 3 Nov", "Today · live search", "Verdict"].map((h, i) => (
        <Rise key={h} start={0.35 + i * 0.08} style={{position: "absolute", left: COLS[i], top: HEAD}}>
          <Label>{h}</Label>
        </Rise>
      ))}
      <div style={{position: "absolute", left: 160, top: HEAD + 50, width: rule(0.3), height: 3, background: colors.ink}} />
      {ROWS.map((r, i) => {
        const y = HEAD + 80 + i * ROW_H;
        const t = 0.7 + i * 0.15;
        const pill = prog(frame, 3.6 + i * 0.35, 4.3 + i * 0.35, pop);
        const text = prog(frame, 3.85 + i * 0.35, 4.2 + i * 0.35);
        return (
          <div key={r.subject}>
            <Rise start={t} style={{position: "absolute", left: COLS[0], top: y, fontSize: 56, fontWeight: 600, letterSpacing: "-0.03em"}}>{r.subject}</Rise>
            <Rise start={t + 0.1} style={{position: "absolute", left: COLS[1], top: y + 10, fontFamily: mono, fontSize: 40}}>{r.then}</Rise>
            <Rise start={2.2 + i * 0.25} style={{position: "absolute", left: COLS[2], top: y + 10, fontFamily: mono, fontSize: 40}}>{r.now}</Rise>
            <div style={{
              position: "absolute", left: COLS[3], top: y + 2, height: 68, borderRadius: 34, background: r.bg, color: r.fg,
              width: interpolate(pill, [0, 0.4, 1], [0, 68, 260], {extrapolateRight: "clamp"}), opacity: pill > 0 ? 1 : 0,
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, fontWeight: 600, overflow: "hidden",
            }}>
              <span style={{opacity: fadeIn(text)}}>{r.verdict}</span>
            </div>
            <div style={{position: "absolute", left: 160, top: y + ROW_H - 40, width: rule(t + 0.2), height: 2, background: colors.rule}} />
          </div>
        );
      })}
    </Stage>
  );
};

export const Changed = () => (
  <Stage bg={colors.green} section={S}>
    <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 36}}>
      <Words text="Changed." start={0.05} size={220} tracking={-0.05} />
      <Rise start={0.6}><div style={{fontFamily: mono, fontSize: 40}}>Neon Scale · $19/mo → usage-based</div></Rise>
    </div>
  </Stage>
);

export const Unchanged = () => (
  <Stage bg={colors.ink} section={S}>
    <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 36}}>
      <Words text="Unchanged." start={0.05} size={220} tracking={-0.05} color={colors.white} stop={colors.green} />
      <Rise start={0.6}><div style={{fontFamily: mono, fontSize: 40, color: colors.mute}}>Supabase Pro · $25/mo since 3 Nov</div></Rise>
    </div>
  </Stage>
);
