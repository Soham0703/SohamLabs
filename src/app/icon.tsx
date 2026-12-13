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
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#06080F",
          borderRadius: "7px",
          border: "1.5px solid rgba(56, 189, 248, 0.55)",
          color: "#38BDF8",
          fontSize: "15px",
          fontWeight: 700,
          letterSpacing: "-0.04em",
          fontFamily: "sans-serif",
        }}
      >
        SL
      </div>
    ),
    {
      ...size,
    }
  );
}
