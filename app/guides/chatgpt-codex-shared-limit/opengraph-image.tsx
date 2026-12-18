import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "ChatGPT and Codex\nnow share one limit",
    subtitle: description,
    color: "#E5484D",
    graphic: "brand",
  });
}
