import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "4 AI projects that match\nreal job posts",
    subtitle: description,
    color: "#6D28D9",
    graphic: "brand",
  });
}
