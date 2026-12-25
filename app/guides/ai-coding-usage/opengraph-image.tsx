import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "How to check your\n2026 AI coding usage",
    subtitle: description,
    color: "#2563EB",
    graphic: "brand",
  });
}
