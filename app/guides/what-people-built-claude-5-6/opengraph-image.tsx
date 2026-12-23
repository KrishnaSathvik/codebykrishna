import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "What people built\nwith Claude 5.6",
    subtitle: description,
    color: "#B4532F",
    graphic: "brand",
  });
}
