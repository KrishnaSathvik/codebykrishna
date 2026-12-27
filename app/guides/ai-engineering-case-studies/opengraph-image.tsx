import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "How Netflix, Uber\nand DoorDash ship AI",
    subtitle: description,
    color: "#C2410C",
    graphic: "brand",
  });
}
