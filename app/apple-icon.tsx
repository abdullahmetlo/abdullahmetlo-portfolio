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
          fontSize: 88,
          background: "#05070c",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 40,
          border: "8px solid #0072b1",
          fontWeight: 900,
          fontFamily: "system-ui, -apple-system, sans-serif",
          letterSpacing: "-3px",
        }}
      >
        <span
          style={{
            backgroundImage: "linear-gradient(135deg, #38bdf8, #0072b1)",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          AM
        </span>
      </div>
    ),
    {
      ...size,
    }
  );
}
