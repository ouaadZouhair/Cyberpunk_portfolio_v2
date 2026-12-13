import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export async function GET() {
  const font = new Uint8Array(await readFile(join(process.cwd(), "fonts/ShareTechMono.ttf"))).buffer;
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px", color: "#edf1f8", background: "#0a0f18", border: "4px solid #00ffe7", fontFamily: "Tech" }}>
      <div style={{ display: "flex", justifyContent: "space-between", color: "#00ffe7", fontSize: 26 }}><span>MOHAMMED ZOUHAIR OUAAD</span><span>RABAT / MAROC</span></div>
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}><span style={{ fontSize: 104 }}>Zouhair.od</span><span style={{ fontSize: 40, color: "#ffea00" }}>WEB / E-COMMERCE / APPLICATIONS</span></div>
      <div style={{ display: "flex", fontSize: 28, color: "#c2cbd5" }}>www.zouhairod.com</div>
    </div>,
    { width: 1200, height: 630, fonts: [{ name: "Tech", data: font, style: "normal", weight: 400 }] },
  );
}
