import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { loadOgIcon } from "@/lib/og-icons";
import { packs } from "@/content/packs";

export const alt = "Prompt pack · Code by Krishna";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
  return packs.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = packs.find((x) => x.slug === slug);
  if (!p) return ogImage({ title: "Prompt packs", graphic: "brand" });
  return ogImage({
    eyebrow: "Prompt pack",
    title: `${p.titleTop} ${p.titleBottom}`,
    subtitle: "Copy one. Paste it. See your year.",
    color: "#f08c00",
    graphic: "bands",
    icons: await Promise.all(p.cover.map((src) => loadOgIcon(src))),
  });
}
