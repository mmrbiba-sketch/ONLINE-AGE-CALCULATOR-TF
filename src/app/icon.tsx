import { ImageResponse } from "next/og";
export const size = { width: 512, height: 512 };
export const contentType = "image/png";
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg,#d82c93,#7b4bc4)", borderRadius: 96, color: "#fff", fontSize: 230, fontWeight: 800 }}>
        A
      </div>
    ),
    { ...size },
  );
}
