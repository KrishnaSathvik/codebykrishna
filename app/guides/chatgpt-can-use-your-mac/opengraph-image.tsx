import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "ChatGPT can now\nuse your Mac",
    subtitle: description,
    color: "#c2410c",
    graphic: "brand",
  });
}
