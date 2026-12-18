import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "Gemini Helium costs the same\nand uses fewer tokens",
    subtitle: description,
    color: "#1A73E8",
    graphic: "brand",
  });
}
