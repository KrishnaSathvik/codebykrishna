import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { guidesIndex } from "@/lib/search";

export const alt = "Guides · Code by Krishna";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guides",
    title: "Every guide,\nready to open",
    subtitle: guidesIndex.description,
    graphic: "stripes",
  });
}
