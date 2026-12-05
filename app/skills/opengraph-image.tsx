import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = "Skills · Code by Krishna";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return ogImage({ eyebrow: "Skills", title: "Teach your AI coding agent one job", subtitle: "For Claude Code, Cursor and Codex.", graphic: "stripes" });
}
