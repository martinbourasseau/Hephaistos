import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Héphaïstos : les idées prennent forme, les systèmes prennent vie.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Jetons de l'image de partage (le moteur d'image ne lit pas les variables CSS). */
const C = {
  ground: "#0b0a09",
  ink: "#e9e2d6",
  label: "#c9bfb0",
  bronze: "#8a6a43",
  stone: "#3e3229",
  hearth: "radial-gradient(60% 50% at 50% 92%, #f2b866 0%, #c9783a 30%, #4a2a16 62%, #120d0a 100%)",
};

export default async function OgImage() {
  const marcellus = await readFile(join(process.cwd(), "node_modules/@fontsource/marcellus/files/marcellus-latin-400-normal.woff"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", background: C.ground, position: "relative", fontFamily: "Marcellus" }}>
        <div style={{ position: "absolute", left: 450, bottom: 0, width: 300, height: 330, borderRadius: "150px 150px 0 0", background: C.hearth, border: `2px solid ${C.bronze}`, display: "flex" }} />
        <div style={{ position: "absolute", left: 410, bottom: 0, width: 380, height: 370, borderRadius: "190px 190px 0 0", border: `1px solid ${C.stone}`, display: "flex" }} />
        <div style={{ marginTop: 70, fontSize: 26, color: C.label, display: "flex" }}>Héphaïstos, un pôle du Groupe BOURASSEAU</div>
        <div style={{ marginTop: 22, fontSize: 64, color: C.ink, display: "flex" }}>Les idées prennent forme.</div>
        <div style={{ fontSize: 64, color: C.ink, display: "flex" }}>Les systèmes prennent vie.</div>
      </div>
    ),
    { ...size, fonts: [{ name: "Marcellus", data: marcellus, weight: 400, style: "normal" }] },
  );
}
