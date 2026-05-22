import { ImageResponse } from "next/og"

export const alt = "Raj Shah — Backend & Distributed Systems Engineer"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          padding: "72px 80px",
          backgroundColor: "#18181C",
          position: "relative",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Dot grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "radial-gradient(circle, rgba(122,162,247,0.07) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        {/* Top accent line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "340px",
            height: "2px",
            background: "linear-gradient(90deg, #7AA2F7 0%, transparent 100%)",
          }}
        />
        {/* Name */}
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            color: "#E2E2EA",
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            marginBottom: 16,
          }}
        >
          Raj Shah
        </div>
        {/* Role */}
        <div
          style={{
            fontSize: 24,
            color: "#ABABC0",
            fontFamily: "monospace",
            letterSpacing: "0.01em",
          }}
        >
          Backend Engineer · Distributed Systems
        </div>
        {/* Bottom-right accent dot */}
        <div
          style={{
            position: "absolute",
            bottom: 72,
            right: 80,
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: "#7AA2F7",
          }}
        />
      </div>
    ),
    { ...size }
  )
}
