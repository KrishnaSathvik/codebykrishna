import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "How AI agents plan\nand check their work",
    subtitle: description,
    color: "#6d28d9",
    graphic: "brand",
  });
}
