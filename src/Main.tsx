import type {ComponentType} from "react";
import {AbsoluteFill, Sequence} from "remotion";
import {scenes, type SceneId, type SceneTiming} from "./timeline";
import {colors} from "./theme";
import {Problem} from "./scenes/Problem";
import {Architecture} from "./scenes/Architecture";
import {Memory} from "./scenes/Memory";
import {Security} from "./scenes/Security";
import {Outro} from "./scenes/Outro";

const components = {
  problem: Problem, architecture: Architecture, memory: Memory, security: Security, outro: Outro,
} satisfies Record<SceneId, ComponentType<{scene: SceneTiming}>>;

export const Main = () => (
  <AbsoluteFill style={{background: colors.bg}}>
    {scenes.map((scene) => {
      const Scene = components[scene.id];
      return <Sequence key={scene.id} from={scene.from} durationInFrames={scene.durationInFrames} name={scene.id}>
        <Scene scene={scene} />
      </Sequence>;
    })}
  </AbsoluteFill>
);
