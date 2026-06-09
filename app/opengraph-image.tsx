import { ImageResponse } from "next/og";

export const alt = "Lift or Skip — the gym excuse generator with no chill";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const hazard: React.CSSProperties = {
    display: "flex",
    height: 14,
    width: "100%",
    backgroundImage:
      "repeating-linear-gradient(-45deg, #c6f135 0 18px, #07070a 18px 36px)",
  };

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#07070a",
          color: "#ededee",
          fontFamily: "sans-serif",
        }}
      >
        <div style={hazard} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: "0 80px",
            flex: 1,
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 8,
              color: "#84848f",
              textTransform: "uppercase",
              marginBottom: 24,
            }}
          >
            The gym excuse generator with no chill
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 168,
              fontWeight: 900,
              letterSpacing: -4,
              lineHeight: 1,
            }}
          >
            <span style={{ color: "#c6f135" }}>LIFT</span>
            <span style={{ color: "#3a3a42", margin: "0 24px" }}>OR</span>
            <span style={{ color: "#ff3636" }}>SKIP</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              color: "#b8b8bf",
              marginTop: 36,
            }}
          >
            Roll a brutal gym scenario. The iron decides if you go.
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              padding: "0 80px 28px",
              fontSize: 22,
              color: "#84848f",
              letterSpacing: 2,
            }}
          >
            real lifters go anyway →
          </div>
          <div style={hazard} />
        </div>
      </div>
    ),
    size,
  );
}
