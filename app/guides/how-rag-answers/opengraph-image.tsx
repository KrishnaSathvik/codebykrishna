import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "How RAG answers\nfrom your documents",
    subtitle: description,
    color: "#047857",
    graphic: "brand",
  });
}
