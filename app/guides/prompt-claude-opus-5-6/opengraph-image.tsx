import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "How to prompt Claude\nOpus 5.6 for big projects",
    subtitle: description,
    color: "#B4532F",
    graphic: "brand",
  });
}
