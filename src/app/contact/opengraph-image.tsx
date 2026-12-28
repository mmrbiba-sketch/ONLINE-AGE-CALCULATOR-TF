import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default function Image() {
  return new ImageResponse(<div style={{ width:"100%", height:"100%", display:"flex", flexDirection:"column", justifyContent:"center", background:"linear-gradient(135deg,#fff7f0,#f4efff)", padding:80, color:"#33235f" }}><div style={{ fontSize:28,color:"#d82c93",fontWeight:700 }}>Online Age Calculator</div><div style={{ fontSize:72,fontWeight:800 }}>Contact Online Age Calculator</div><div style={{ fontSize:32,marginTop:20 }}>Support, corrections and proposals</div></div>, {...size});
}
