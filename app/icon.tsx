import { ImageResponse } from "next/og";

export const size = {
  width: 48,
  height: 48,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 22,
          background: "#ffffff",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 10,
          border: "1.5px solid #0072b1",
          fontWeight: 700,
          fontFamily: "monospace",
          letterSpacing: "-0.5px",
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
