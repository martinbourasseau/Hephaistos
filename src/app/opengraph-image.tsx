import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Héphaïstos — Les idées prennent forme. Les systèmes prennent vie.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const marcellus = await readFile(join(process.cwd(), "node_modules/@fontsource/marcellus/files/marcellus-latin-400-normal.woff"));
  const mono = await readFile(join(process.cwd(), "node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff"));
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", background: "#0b0a09", position: "relative", fontFamily: "Marcellus" }}>
        <div
          style={{
            position: "absolute",
            left: 450,
            bottom: 0,
            width: 300,
            height: 330,
            borderRadius: "150px 150px 0 0",
            background: "radial-gradient(60% 50% at 50% 92%, #f2b866 0%, #c9783a 30%, #4a2a16 62%, #120d0a 100%)",
            border: "2px solid #8a6a43",
            display: "flex",
          }}
        />
        <div style={{ position: "absolute", left: 410, bottom: 0, width: 380, height: 370, borderRadius: "190px 190px 0 0", border: "1px solid #3e3229", display: "flex" }} />
        <div style={{ marginTop: 70, fontFamily: "Plex", fontSize: 20, letterSpacing: 6, color: "#b8a48a", display: "flex" }}>HÉPHAÏSTOS · GROUPE BOURASSEAU</div>
        <div style={{ marginTop: 26, fontSize: 64, color: "#e9e2d6", display: "flex" }}>Les idées prennent forme.</div>
        <div style={{ fontSize: 64, color: "#d8be98", display: "flex" }}>Les systèmes prennent vie.</div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Marcellus", data: marcellus, weight: 400, style: "normal" },
        { name: "Plex", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
