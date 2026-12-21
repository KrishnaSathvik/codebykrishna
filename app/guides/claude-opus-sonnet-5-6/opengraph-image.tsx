import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "Claude Opus 5.6 and\nSonnet 5.6 are out",
    subtitle: description,
    color: "#B4532F",
    graphic: "brand",
  });
}
