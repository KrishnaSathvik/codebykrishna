import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "How ChatGPT stores data\nfor 1 billion people",
    subtitle: description,
    color: "#0D8A6A",
    graphic: "brand",
  });
}
