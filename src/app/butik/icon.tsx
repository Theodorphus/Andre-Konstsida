import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

// Butikens favicon: samma tre laveringar som i loggan, på papper.
// Ersätter konstsidans "AR"-ikon under /butik.
export default function Icon() {
  const dot = (left: number, top: number, color: string, opacity: number) => (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: 30,
        height: 30,
        borderRadius: 15,
        background: color,
        opacity,
      }}
    />
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#f5efe3",
          borderRadius: 14,
        }}
      >
        {dot(9, 10, "#c2603d", 0.85)}
        {dot(25, 10, "#d9a441", 0.8)}
        {dot(17, 24, "#5d7fae", 0.7)}
      </div>
    ),
    { ...size },
  );
}
