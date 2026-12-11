// Share cards are posters: big type on the left, one hard graphic on the right. 1200×630.
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { OgMark, type OgGraphic } from "./og-marks";
import type { OgIcon } from "./og-icons";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const fontDir = path.join(process.cwd(), "assets", "fonts");
const fonts = Promise.all(
  ([400, 700, 800] as const).map(async (weight) => ({
    name: "Inter",
    data: await readFile(path.join(fontDir, `inter-latin-${weight}-normal.woff`)),
    weight,
    style: "normal" as const,
  })),
);

const ink = "#0d0d0d";

// Pick a two-line break and a size that actually fits the left column.
function layoutTitle(title: string) {
  if (title.includes("\n")) {
    const longest = Math.max(...title.split("\n").map((line) => line.length));
    const size = Math.max(52, Math.min(84, Math.floor(560 / (longest * 0.56))));
    return { text: title, size };
  }
  const parts = title.split(/ |-/);
  const candidates = [title];
  for (let i = 1; i < parts.length; i++) {
    const cut = parts.slice(0, i).join(" ");
    const rest = parts.slice(i).join(" ");
    candidates.push(title.includes("-") && parts.length === 2 ? `${cut}-\n${rest}` : `${cut}\n${rest}`);
  }
  let best = { text: title, size: 56, balance: 99 };
  for (const text of candidates) {
    const lines = text.split("\n");
    if (lines.length > 2) continue;
    const longest = Math.max(...lines.map((line) => line.length));
    const size = Math.max(56, Math.min(88, Math.floor(590 / (longest * 0.58))));
    const balance = lines.length === 1 ? 0 : Math.abs(lines[0].length - lines[1].length);
    if (size > best.size || (size === best.size && balance < best.balance)) best = { text, size, balance };
  }
  return best;
}

export async function ogImage({
  eyebrow,
  title,
  subtitle,
  color = "#f08c00",
  index,
  graphic = "brand",
  icons,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  color?: string;
  index?: string;
  graphic?: OgGraphic;
  icons?: OgIcon[];
}) {
  const pip = await readFile(path.join(process.cwd(), "public", "brand", "pip.png"));
  const logo = `data:image/png;base64,${pip.toString("base64")}`;
  const lines = layoutTitle(title);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", fontFamily: "Inter", background: "#ffffff" }}>
        <div style={{ width: 700, height: 630, display: "flex", flexDirection: "column", padding: "48px 36px 56px 64px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <img src={logo} width={36} height={36} alt="" style={{ borderRadius: 8 }} />
            <span style={{ fontSize: 20, fontWeight: 700, color: ink }}>Code by Krishna</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: "auto", width: 600 }}>
            {(index || eyebrow) && (
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
                {index && <span style={{ fontSize: 18, fontWeight: 800, color }}>{index}</span>}
                {eyebrow && (
                  <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: "0.16em", color: ink }}>{eyebrow.toUpperCase()}</span>
                )}
              </div>
            )}
            <span style={{ fontSize: lines.size, fontWeight: 800, color: ink, lineHeight: 0.92, letterSpacing: "-0.045em", whiteSpace: "pre-line" }}>{lines.text}</span>
            {subtitle && <span style={{ fontSize: 26, fontWeight: 400, color: "#5a5a5a", marginTop: 22, lineHeight: 1.3 }}>{subtitle}</span>}
          </div>
        </div>
        <OgMark name={graphic} color={color} icons={icons} />
      </div>
    ),
    { ...ogSize, fonts: await fonts },
  );
}
