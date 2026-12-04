import {useCurrentFrame} from "remotion";
import {Cursor, Glitch, Stage, Typed} from "../components";
import type {SceneTiming} from "../timeline";
import {colors, prog} from "../theme";

// 0–10 s · the problem: typed brief, two temporal questions, why vector RAG fails.
export const Problem = ({scene}: {scene: SceneTiming}) => {
  const frame = useCurrentFrame();
  return (
    <Stage scene={scene}>
      <div style={{position: "absolute", left: 160, top: 200, fontSize: 44, lineHeight: 1.7}}>
        {frame < 15 ? <Cursor /> : null}
        <Typed start={0.5} cps={32} text="> The challenge: Build the best agent with web search." />
        <Typed start={2.6} cps={32} text="> But real users ask temporal questions..." />
        <div style={{marginTop: 60, fontSize: 64, fontWeight: 700, color: colors.blue, lineHeight: 1.5}}>
          <Glitch start={4.6}>"What did I ask on 3 November?"</Glitch>
          <Glitch start={5.6}>"Has pricing changed since Monday?"</Glitch>
        </div>
        <div style={{marginTop: 60, fontSize: 32, color: colors.dim, opacity: prog(frame, 7.2, 7.8)}}>
          Vector RAG fails at this. So I built something else.
        </div>
      </div>
    </Stage>
  );
};
