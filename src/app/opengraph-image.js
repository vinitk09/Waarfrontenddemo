import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

// Default social-sharing card for every page that does not define its own.
export const alt = "WAARR Defence Academy — NDA, CDS, AFCAT & SSB preparation";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public", "logo1.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "72px 80px", background: "linear-gradient(135deg, #291e24 0%, #4a1020 55%, #780c24 100%)", color: "white", fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
        <img src={logoSrc} width={104} height={104} alt="" style={{ borderRadius: 52, background: "white" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 52, fontWeight: 700, letterSpacing: -1 }}>WAARR</div>
          <div style={{ fontSize: 22, letterSpacing: 6, color: "#e0a8b9" }}>DEFENCE ACADEMY</div>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>Your ambition. A life of service.</div>
        <div style={{ marginTop: 24, fontSize: 30, color: "rgba(255,255,255,0.85)" }}>NDA · CDS · AFCAT · SSB · Physical Readiness</div>
      </div>
    </div>,
    size,
  );
}
