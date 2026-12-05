import {useCurrentFrame} from "remotion";
import {Label, Rise, Stage, Words} from "../components";
import {colors, mono, pop, prog} from "../theme";

const S = "01 — The problem";

// Setup, then the accent: "One tool." lands grey with a green stop.
export const Agent = () => (
  <Stage bg={colors.ink} section={S}>
    <div style={{display: "flex", flexDirection: "column", alignItems: "center", gap: 6}}>
      <Words text="One agent." start={0.1} size={128} color={colors.white} />
      <Words text="One tool." start={0.7} size={128} color={colors.mute} stop={colors.green} />
    </div>
  </Stage>
);

export const Ask = () => (
  <Stage bg={colors.paper} section={S}>
    <Words text="Then users ask about time." start={0.1} size={96} weight={500} bold={[4]} stop={colors.green} />
  </Stage>
);

// Left-aligned quote on a blue field.
export const Nov3 = () => (
  <Stage bg={colors.blue} center={false} section={S}>
    <div style={{position: "absolute", left: 160, top: 330}}>
      <Rise start={0}><Label color={colors.ink}>Temporal recall</Label></Rise>
      <Words text="“What did I ask" start={0.15} size={150} tracking={-0.045} style={{marginTop: 36}} />
      <Words text="on 3 November?”" start={0.4} size={150} tracking={-0.045} />
    </div>
  </Stage>
);

// Mirror of Nov3: right-aligned on ink.
export const Monday = () => (
  <Stage bg={colors.ink} center={false} section={S}>
    <div style={{position: "absolute", right: 160, top: 330, display: "flex", flexDirection: "column", alignItems: "flex-end"}}>
      <Rise start={0}><Label color={colors.green}>Change detection</Label></Rise>
      <Words text="“Has pricing changed" start={0.15} size={150} tracking={-0.045} color={colors.white} style={{marginTop: 36, justifyContent: "flex-end"}} />
      <Words text="since Monday?”" start={0.4} size={150} tracking={-0.045} color={colors.white} style={{justifyContent: "flex-end"}} />
    </div>
  </Stage>
);

// A query date surrounded by its semantic neighbours: close, never exact.
const NEAR = ["2 Nov", "13 Nov", "3 Oct", "30 Nov", "3 Dec", "4 Nov", "last November", "3 Sept"];
const C = {x: 960, y: 450};

export const Neighbours = () => {
  const frame = useCurrentFrame();
  const centre = prog(frame, 0.05, 0.4, pop);
  return (
    <Stage bg={colors.paper} center={false} section={S}>
      <svg width={1920} height={1080} style={{position: "absolute", inset: 0}}>
        {NEAR.map((_, i) => {
          const a = (i / NEAR.length) * Math.PI * 2 - Math.PI / 2;
          const p = prog(frame, 0.45 + i * 0.07, 0.95 + i * 0.07);
          return <line key={i} x1={C.x} y1={C.y} x2={C.x + Math.cos(a) * 420 * p} y2={C.y + Math.sin(a) * 250 * p}
            stroke={colors.rule} strokeWidth={2} />;
        })}
      </svg>
      {NEAR.map((label, i) => {
        const a = (i / NEAR.length) * Math.PI * 2 - Math.PI / 2;
        const p = prog(frame, 0.75 + i * 0.07, 1.15 + i * 0.07, pop);
        return (
          <div key={label} style={{
            position: "absolute", left: C.x + Math.cos(a) * 420, top: C.y + Math.sin(a) * 250,
            transform: `translate(-50%, -50%) scale(${p})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 12,
          }}>
            <div style={{width: 18, height: 18, borderRadius: 9, background: colors.mute}} />
            <div style={{fontFamily: mono, fontSize: 24, color: colors.mute, whiteSpace: "nowrap"}}>{label}</div>
          </div>
        );
      })}
      <div style={{
        position: "absolute", left: C.x, top: C.y, transform: `translate(-50%, -50%) scale(${centre})`,
        display: "flex", flexDirection: "column", alignItems: "center", gap: 14,
      }}>
        <div style={{width: 34, height: 34, borderRadius: 17, background: colors.ink}} />
        <div style={{fontFamily: mono, fontSize: 30, fontWeight: 500, color: colors.ink, background: colors.paper, padding: "0 10px"}}>3 Nov</div>
      </div>
      <div style={{position: "absolute", left: 160, bottom: 110}}>
        <Words text="Vector search returns neighbours," start={1.6} size={54} weight={500} stagger={0.05} />
        <Words text="not dates." start={2.0} size={54} weight={700} stop={colors.green} />
      </div>
    </Stage>
  );
};

