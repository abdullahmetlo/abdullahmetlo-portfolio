import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 16,
          background: "#05070c",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 8,
          border: "1.5px solid #0072b1",
          fontWeight: 900,
          fontFamily: "system-ui, -apple-system, sans-serif",
          letterSpacing: "-0.5px",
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
