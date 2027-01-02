import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "How to learn AI\nengineering in 2027",
    subtitle: description,
    color: "#6D28D9",
    graphic: "brand",
  });
}
