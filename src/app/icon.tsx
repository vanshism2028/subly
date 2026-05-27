import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: "white",
          border: "2px solid #527899",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 14,
            height: 3,
            background: "#B4C8E0",
            borderRadius: 2,
            bottom: 5,
          }}
        />
        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            color: "#527899",
            marginBottom: 4,
          }}
        >
          S
        </div>
      </div>
    ),
    { ...size },
  );
}
