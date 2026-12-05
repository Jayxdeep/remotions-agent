import type {ComponentType} from "react";
import {AbsoluteFill, Sequence} from "remotion";
import {scenes, type SceneId} from "./timeline";
import {colors} from "./theme";
import {Agent, Ask, Monday, Neighbours, Nov3} from "./scenes/Problem";
import {Judgment, Numbers, Pipeline, State} from "./scenes/Architecture";
import {Changed, Snapshots, Sql, Unchanged} from "./scenes/Memory";
import {Data, Fence, Honest, Tests} from "./scenes/Security";
import {EndCard, Ui} from "./scenes/Outro";

const components = {
  agent: Agent, ask: Ask, nov3: Nov3, monday: Monday, neighbours: Neighbours,
  judgment: Judgment, state: State, pipeline: Pipeline, numbers: Numbers,
  sql: Sql, snapshots: Snapshots, changed: Changed, unchanged: Unchanged,
  data: Data, fence: Fence, honest: Honest, tests: Tests,
  ui: Ui, endcard: EndCard,
} satisfies Record<SceneId, ComponentType>;

// Hard cuts only: each scene is a flat field, no cross-fades.
export const Main = () => (
  <AbsoluteFill style={{background: colors.ink}}>
    {scenes.map((scene) => {
      const Scene = components[scene.id];
      return <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames} name={scene.id}>
        <Scene />
      </Sequence>;
    })}
  </AbsoluteFill>
);
