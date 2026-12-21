import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#18181b",
          borderRadius: 38,
          position: "relative",
        }}
      >
        <div
          style={{
            fontSize: 92,
            fontWeight: 800,
            color: "#faf9f6",
            letterSpacing: "-4px",
            lineHeight: 1,
            marginBottom: 14,
            fontFamily: "sans-serif",
          }}
        >
          25
        </div>
        <div
          style={{
            width: 84,
            height: 12,
            borderRadius: 999,
            background: "#d94e34",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
