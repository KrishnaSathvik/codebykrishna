import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "How SQL window functions\nwork on real data",
    subtitle: description,
    color: "#2f6fe4",
    graphic: "brand",
  });
}
