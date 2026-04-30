import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Bernardo Frederick Kowe — Portfolio";
export const size = {
  width: 1200,
  height: 630,
};

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0D0D0D",
          color: "#F0F0F0",
          fontFamily: "ui-sans-serif, system-ui",
          padding: 64,
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            borderRadius: 32,
            border: "1px solid rgba(255,255,255,0.10)",
            background:
              "radial-gradient(900px circle at 85% 15%, rgba(233,69,96,0.20), transparent 55%), radial-gradient(700px circle at 15% 10%, rgba(15,52,96,0.24), transparent 60%), rgba(26,26,46,0.35)",
            padding: 56,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div
              style={{
                fontSize: 18,
                letterSpacing: 6,
                color: "rgba(233,69,96,0.95)",
              }}
            >
              TECHNOLOGY × BUSINESS
            </div>
            <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05 }}>
              Bernardo Frederick Kowe
            </div>
            <div style={{ fontSize: 30, opacity: 0.85 }}>
              Information System for Business Student
            </div>
            <div style={{ fontSize: 26, opacity: 0.75, maxWidth: 980 }}>
              I build digital solutions that solve real business problems.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              opacity: 0.75,
              fontSize: 22,
            }}
          >
            <div>Surabaya, Indonesia</div>
            <div style={{ color: "rgba(233,69,96,0.95)" }}>bernardofkowe.dev</div>
          </div>
        </div>
      </div>
    ),
    size
  );
}

