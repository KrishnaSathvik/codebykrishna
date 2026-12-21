import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "Why you can't use\nGPT-Ada yet",
    subtitle: description,
    color: "#0F7B5F",
    graphic: "brand",
  });
}
