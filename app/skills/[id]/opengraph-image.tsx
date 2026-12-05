import { ogContentType, ogImage, ogSize } from "@/lib/og";
import type { OgGraphic } from "@/lib/og-marks";
import { getSkills } from "@/lib/skills";

export const alt = "Skill · Code by Krishna";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return getSkills().map((s) => ({ id: s.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = getSkills().find((x) => x.id === id);
  if (!s) return ogImage({ title: "Skills", graphic: "stripes" });
  const index = String(getSkills().findIndex((x) => x.id === s.id) + 1).padStart(2, "0");
  return ogImage({ eyebrow: s.category, title: s.name, subtitle: s.share, color: s.color, index, graphic: s.id as OgGraphic });
}
