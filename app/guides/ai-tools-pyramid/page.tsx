import type { Metadata } from "next";
import Link from "next/link";
import PyramidGuide from "@/components/PyramidGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/ai-tools-pyramid" },
  openGraph: { title, description, url: "/guides/ai-tools-pyramid" },
};

export default function PyramidGuidePage() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/ai-tools-pyramid",
          datePublished: "2026-12-11",
          image: "/guides/ai-tools-pyramid/img/chatgpt.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <PyramidGuide />
    </>
  );
}
