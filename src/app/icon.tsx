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
          background: "#090B12",
          borderRadius: 6,
          border: "1px solid #818CF8",
          color: "#F8FAFC",
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        M<span style={{ color: "#818CF8" }}>.</span>
      </div>
    ),
    {
      ...size,
    }
  );
}
