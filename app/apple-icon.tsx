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
          fontSize: 84,
          background: "#ffffff",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 40,
          border: "7px solid #0072b1",
          fontWeight: 700,
          fontFamily: "monospace",
          letterSpacing: "-3px",
        }}
      >
        <span
          style={{
            backgroundImage: "linear-gradient(to right, #0ea5e9, #0072b1)",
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
