import {interpolate, useCurrentFrame} from "remotion";
import {Glitch, Panel, Stage} from "../components";
import {FPS, type SceneTiming} from "../timeline";
import {colors, prog} from "../theme";

const plan = `{
  "intent": "change_check",
  "temporal_refs": [{ "expression": "3 November" }],
  "search_plan": [{ "query": "Supabase pricing", "mode": "quick" }],
  "verify_snapshot_ids": ["snap_01..."]
}`;
const answer = "As of 3 Nov I told you Supabase Pro was $25/mo. It still is.";

// 45–55 s · UI mockup (thought process opens, closes, cited answer streams), then the title card.
export const Outro = ({scene}: {scene: SceneTiming}) => {
  const frame = useCurrentFrame();
  const open = prog(frame, 1, 1.5) - prog(frame, 3.6, 4.1);
  const chars = Math.floor(Math.max(0, frame / FPS - 4.2) * 40);
  const ui = 1 - prog(frame, 6.6, 7.1);
  return (
    <Stage scene={scene}>
      <div style={{position: "absolute", left: 360, top: 90, width: 1200, opacity: ui,
        transform: `scale(${interpolate(ui, [0, 1], [0.94, 1])})`}}>
        <Panel style={{fontSize: 26}}>
          <div style={{textAlign: "right", marginBottom: 28}}>
            <span style={{background: colors.blue, color: colors.bg, padding: "12px 20px", borderRadius: 12}}>
              What did I ask on 3 November? Is it still correct?
            </span>
          </div>
          <div style={{color: colors.dim, fontSize: 24}}>{open > 0.5 ? "▾" : "▸"} Thought process</div>
          <div style={{height: 260 * open, overflow: "hidden"}}>
            <pre style={{margin: "16px 0 0", fontSize: 22, color: colors.green, fontFamily: "inherit"}}>{plan}</pre>
          </div>
          <div style={{marginTop: 24, minHeight: 80, lineHeight: 1.6}}>
            {answer.slice(0, chars)}
            {chars > answer.length ? <>
              {" "}<Cite n={1} /> <Cite n={2} />
            </> : null}
          </div>
        </Panel>
      </div>
      <div style={{position: "absolute", inset: 0, display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "center", opacity: prog(frame, 7, 7.4)}}>
        <Glitch start={7} duration={0.5} style={{fontSize: 140, fontWeight: 700, color: colors.green}}>minimi agent</Glitch>
        <div style={{fontSize: 44, marginTop: 10, opacity: prog(frame, 7.6, 8.1)}}>Built from scratch.</div>
        <div style={{position: "absolute", bottom: 90, fontSize: 30, color: colors.dim, opacity: prog(frame, 8.2, 8.7)}}>
          DESIGN.md  ·  <span style={{color: colors.blue}}>github.com/Jayxdeep/minimi</span>
        </div>
      </div>
    </Stage>
  );
};

const Cite = ({n}: {n: number}) => (
  <span style={{fontSize: 18, color: colors.blue, border: `1px solid ${colors.blue}`, borderRadius: 6, padding: "2px 8px"}}>{n}</span>
);
