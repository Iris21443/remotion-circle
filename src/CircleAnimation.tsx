import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";

export const CircleAnimation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const circleSize = 120;
  const startX = -circleSize;
  const endX = width + circleSize;
  const centerY = height / 2;

  const x = interpolate(frame, [0, 5 * fps], [startX, endX], {
    extrapolateRight: "clamp",
    extrapolateLeft: "clamp",
    easing: Easing.inOut(Easing.quad),
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: x - circleSize / 2,
          top: centerY - circleSize / 2,
          width: circleSize,
          height: circleSize,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%, #5dade2, #2874a6, #1a5276)",
          boxShadow: "0 0 40px rgba(93, 173, 226, 0.6), 0 0 80px rgba(93, 173, 226, 0.3)",
        }}
      />
    </AbsoluteFill>
  );
};
