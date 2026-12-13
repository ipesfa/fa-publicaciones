import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

export const alt = "FA Publicaciones - IPES Florentino Ameghino"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/logos/fa-publicaciones-logo.png"))
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          padding: "0 96px",
          gap: 72,
          background: "#A4B494",
          color: "#0A0A0A",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={300} height={248} alt="" />
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>FA Publicaciones</div>
          <div style={{ fontSize: 34, lineHeight: 1.3, opacity: 0.75, maxWidth: 620 }}>
            Portal de publicaciones del IPES Florentino Ameghino
          </div>
        </div>
      </div>
    ),
    size,
  )
}
