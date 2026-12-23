import { ogContentType, ogImage, ogSize } from "@/lib/og";
import { description, title } from "./share";

export const alt = title;
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({
    eyebrow: "Guide",
    title: "What happened when OpenAI's\nagents held a wedding",
    subtitle: description,
    color: "#B3261E",
    graphic: "brand",
  });
}
