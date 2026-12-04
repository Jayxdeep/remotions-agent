import {interpolate, useCurrentFrame} from "remotion";
import {Glitch, Stage, Typed} from "../components";
import {FPS, type SceneTiming} from "../timeline";
import {colors, prog} from "../theme";

const SHIELD = "M 200 20 L 370 80 L 370 210 C 370 320 290 390 200 430 C 110 390 30 320 30 210 L 30 80 Z";
const code = 'wrapUntrusted("sources", text, nonce) rateLimit(30) abort(timeout) clampRange(now, tz) '.repeat(40);
const log: {t: number; text: string; color: string}[] = [
  {t: 0.4, text: "> Injecting malicious prompt via search result...", color: colors.text},
  {t: 1.7, text: "  [FENCED] wrapped in <untrusted_sources_9f3a1c2e>", color: colors.green},
  {t: 2.9, text: "> 31 turns/min from one IP...", color: colors.text},
  {t: 3.8, text: "  [429] rate limited", color: colors.green},
  {t: 4.6, text: "> Tavily timeout...", color: colors.text},
  {t: 5.4, text: "  [DEGRADED] answered from memory, sources marked unavailable", color: colors.amber},
];

// 35–45 s · a shield draws itself out of code, the failure log types beside it, then the test count.
export const Security = ({scene}: {scene: SceneTiming}) => {
  const frame = useCurrentFrame();
  const draw = prog(frame, 0.2, 2);
  const tests = Math.round(interpolate(prog(frame, 6.6, 8), [0, 1], [0, 168]));
  return (
    <Stage scene={scene}>
      <svg width={400} height={450} viewBox="0 0 400 450" style={{position: "absolute", left: 110, top: 200}}>
        <defs><clipPath id="shield"><path d={SHIELD} /></clipPath></defs>
        <foreignObject width={400} height={450} clipPath="url(#shield)">
          <div style={{
            fontSize: 13, lineHeight: 1.4, color: colors.green, opacity: 0.35 * draw, wordBreak: "break-all",
            transform: `translateY(${-(frame / FPS) * 20}px)`,
          }}>{code}</div>
        </foreignObject>
        <path d={SHIELD} fill="none" stroke={colors.green} strokeWidth={6} pathLength={1}
          strokeDasharray={1} strokeDashoffset={1 - draw} style={{filter: `drop-shadow(0 0 12px ${colors.green})`}} />
      </svg>
      <div style={{position: "absolute", left: 620, top: 200, fontSize: 30, lineHeight: 1.9}}>
        {log.map((l) => <Typed key={l.text} start={l.t} cps={70} text={l.text} style={{color: l.color}} />)}
      </div>
      <div style={{position: "absolute", left: 620, top: 720, display: "flex", alignItems: "baseline", gap: 28}}>
        <Glitch start={6.6} style={{fontSize: 140, fontWeight: 700, color: colors.green}}>{String(tests)}</Glitch>
        <Glitch start={6.8} style={{fontSize: 48, color: colors.text}}>tests passing ✓</Glitch>
      </div>
    </Stage>
  );
};
