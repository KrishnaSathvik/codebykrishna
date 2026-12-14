import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "How agents skip\nreasoning twice",
    subtitle: description,
    color: "#1d4ed8",
    graphic: "brand",
  });
}
