import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "What half a million people\ntold AI",
    subtitle: description,
    color: "#c2552d",
    graphic: "brand",
  });
}
