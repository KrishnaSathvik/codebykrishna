// Raster copies of the SVG logos, so the share image can draw them. Paths are literal so the deploy trace stays inside these folders.
import { readFile } from "node:fs/promises";
import path from "node:path";

export type OgIcon = { src: string; width: number; height: number };

function png(data: Buffer, width: number, height: number): OgIcon {
  return { src: `data:image/png;base64,${data.toString("base64")}`, width, height };
}

export async function loadOgIcon(publicPath: string): Promise<OgIcon> {
  switch (publicPath) {
    case "/logos/spotify.svg":
      return png(await readFile(path.join(process.cwd(), "assets/og-logos/spotify.png")), 78, 78);
    case "/logos/netflix.svg":
      return png(await readFile(path.join(process.cwd(), "assets/og-logos/netflix.png")), 78, 78);
    case "/logos/youtube.svg":
      return png(await readFile(path.join(process.cwd(), "assets/og-logos/youtube.png")), 92, 64);
    case "/logos/google.svg":
      return png(await readFile(path.join(process.cwd(), "assets/og-logos/google.png")), 72, 72);
    case "/logos/chatgpt.png":
      return png(await readFile(path.join(process.cwd(), "public/logos/chatgpt.png")), 78, 78);
    case "/brand/pip.png":
      return png(await readFile(path.join(process.cwd(), "public/brand/pip.png")), 78, 78);
    default:
      throw new Error(`No share icon for ${publicPath}`);
  }
}
