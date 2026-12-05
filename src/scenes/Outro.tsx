import {Fragment} from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {Rise, Stage} from "../components";
import {colors, fadeIn, inOut, mono, prog} from "../theme";

const S = "05 — The product";

const PLAN = [
  "{",
  '  "intent": "change_check",',
  '  "temporal_refs": [{ "expression": "3 November" }],',
  '  "search_plan": [{ "query": "Supabase pricing" }],',
  '  "verify_snapshot_ids": ["snap_01…"]',
  "}",
];
const ANSWER = "You asked about Supabase and Neon pricing. Supabase Pro is still $25/mo. [1] Neon has moved to usage-based pricing. [2]";

// The real UI, simplified: question, planner JSON in an accordion that opens and closes, then the cited answer.
export const Ui = () => {
  const frame = useCurrentFrame();
  const open = prog(frame, 0.6, 1.1, inOut) - prog(frame, 2.6, 3.0, inOut);
  return (
    <Stage bg={colors.paper} center={false} section={S}>
      <Rise start={0} style={{
        position: "absolute", left: 360, top: 230, width: 1200, boxSizing: "border-box", padding: 56, borderRadius: 24,
        background: colors.white, boxShadow: "0 30px 80px rgba(13,17,23,0.10)", display: "flex", flexDirection: "column", gap: 30,
      }}>
        <Rise start={0.15} style={{alignSelf: "flex-end", background: colors.ink, color: colors.white, fontSize: 32,
          fontWeight: 500, padding: "18px 28px", borderRadius: 18}}>
          What did I ask on 3 November?
        </Rise>
        <div style={{fontSize: 24, color: colors.mute, display: "flex", alignItems: "center", gap: 14}}>
          <span style={{display: "inline-block", transform: `rotate(${open * 90}deg)`}}>›</span> Thought process
        </div>
        <div style={{height: 250 * open, overflow: "hidden", borderLeft: `3px solid ${colors.rule}`, paddingLeft: 24}}>
          {PLAN.map((l, i) => (
            <Rise key={i} start={0.85 + i * 0.07} style={{fontFamily: mono, fontSize: 24, lineHeight: 1.6, color: colors.ink, whiteSpace: "pre"}}>{l}</Rise>
          ))}
        </div>
        <div style={{fontSize: 38, fontWeight: 400, letterSpacing: "-0.01em", lineHeight: 1.45, minHeight: 120}}>
          {ANSWER.split(" ").map((w, i) => {
            const p = prog(frame, 3.0 + i * 0.04, 3.4 + i * 0.04);
            const style = {display: "inline-block", opacity: fadeIn(p), transform: `translateY(${interpolate(p, [0, 1], [8, 0])}px)`};
            const cite = /^\[(\d)\]$/.exec(w);
            return <Fragment key={i}>
              {cite ? <span style={{...style, fontFamily: mono, fontSize: 20, fontWeight: 500, background: colors.green,
                color: colors.ink, borderRadius: 14, padding: "2px 10px", verticalAlign: "super"}}>{cite[1]}</span>
                : <span style={style}>{w}</span>}{" "}
            </Fragment>;
          })}
        </div>
      </Rise>
    </Stage>
  );
};

// "lockup-wipe": the wordmark enters centred, slides left as "agent" wipes in beside it.
export const EndCard = () => {
  const frame = useCurrentFrame();
  const enter = prog(frame, 0.05, 0.6);
  const wipe = prog(frame, 0.75, 1.6, inOut);
  const clip = interpolate(wipe, [0.15, 1], [100, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <Stage bg={colors.ink}>
      <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 36}}>
        <div style={{display: "flex", alignItems: "baseline", gap: 40, fontSize: 170, letterSpacing: "-0.05em", lineHeight: 1,
          opacity: fadeIn(enter), transform: `scale(${interpolate(enter, [0, 1], [0.9, 1])})`}}>
          <span style={{fontWeight: 600, color: colors.white, transform: `translateX(${interpolate(wipe, [0, 1], [270, 0])}px)`}}>
            minimi<span style={{color: colors.green}}>.</span>
          </span>
          <span style={{display: "inline-block", lineHeight: 1.3, fontWeight: 400, color: colors.mute, clipPath: `inset(0 ${clip}% 0 0)`,
            transform: `translateX(${interpolate(wipe, [0, 1], [-20, 0])}px)`}}>agent</span>
        </div>
        <Rise start={1.6}><div style={{fontSize: 40, fontWeight: 500, color: colors.gray, letterSpacing: "-0.02em"}}>Built from scratch.</div></Rise>
      </div>
      <Rise start={2.1} style={{position: "absolute", bottom: 90, fontFamily: mono, fontSize: 24, color: colors.mute, display: "flex", gap: 80}}>
        <span>DESIGN.md</span><span>github.com/Jayxdeep/minimi</span>
      </Rise>
    </Stage>
  );
};
