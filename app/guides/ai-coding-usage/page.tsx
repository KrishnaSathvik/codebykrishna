import type { Metadata } from "next";
import Link from "next/link";
import CodingUsageGuide from "@/components/CodingUsageGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { added, description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/ai-coding-usage" },
  openGraph: { title, description, url: "/guides/ai-coding-usage" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/ai-coding-usage",
          datePublished: added,
          image: "/guides/ai-coding-usage/img/recap.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <CodingUsageGuide />
    </>
  );
}
