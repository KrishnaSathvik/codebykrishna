import type { Metadata } from "next";
import Link from "next/link";
import AstraGuide from "@/components/AstraGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/gpt-6-3-astra" },
  openGraph: { title, description, url: "/guides/gpt-6-3-astra" },
};

export default function AstraGuidePage() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/gpt-6-3-astra",
          datePublished: "2026-12-11",
          image: "/guides/gpt-6-3-astra/img/hero.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <AstraGuide />
    </>
  );
}
