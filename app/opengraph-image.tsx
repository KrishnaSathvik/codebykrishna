import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Code by Krishna";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Skills, prompts, writing", title: "Prompt packs and AI coding skills", subtitle: "Free to copy and use.", graphic: "brand" });
}
