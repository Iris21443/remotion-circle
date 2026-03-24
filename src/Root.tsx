import { Composition } from "remotion";
import { CircleAnimation } from "./CircleAnimation";

export const RemotionRoot = () => {
  return (
    <Composition
      id="CircleAnimation"
      component={CircleAnimation}
      durationInFrames={150}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
