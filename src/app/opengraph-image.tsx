import { ImageResponse } from "next/og";

export const alt = "Online Age Calculator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", background: "linear-gradient(135deg,#fff7f0,#f4efff)", padding: 80, color: "#33235f", fontFamily: "Poppins, sans-serif" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, color: "#d82c93", fontWeight: 700 }}>Online Age Calculator</div>
          <div style={{ fontSize: 76, lineHeight: 1.05, fontWeight: 800 }}>Online Age Calculator</div>
          <div style={{ fontSize: 30, marginTop: 24 }}>Years, Months &amp; Days</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
