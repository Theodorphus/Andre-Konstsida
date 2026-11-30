import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Saras färger och papper – akvarellmaterial i konstnärskvalitet";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Delningsbild för butiken – egen stil, inget från konstsidan.
export default function OpengraphImage() {
  const wash = (left: number, top: number, color: string) => (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: 420,
        height: 420,
        borderRadius: 210,
        background: `radial-gradient(circle, ${color} 0%, rgba(245,239,227,0) 70%)`,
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
        }}
      >
        {wash(760, -60, "rgba(194,96,61,0.35)")}
        {wash(880, 60, "rgba(217,164,65,0.35)")}
        {wash(800, 200, "rgba(93,127,174,0.28)")}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 90px",
            width: "100%",
          }}
        >
          <div
            style={{
              fontSize: 24,
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#a4472a",
            }}
          >
            Akvarellmaterial i konstnärskvalitet
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 104,
              lineHeight: 1.02,
              color: "#2a241e",
              fontFamily: "serif",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span style={{ color: "#a4472a", fontStyle: "italic" }}>Saras</span>
            <span>färger och papper</span>
          </div>
          <div style={{ marginTop: 32, fontSize: 30, color: "#6b6055" }}>
            Nytt & oöppnat · upp till 30 % under rek. pris
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
