import type { Metadata } from "next";
import Link from "next/link";
import AiYearGuide from "@/components/AiYearGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { added, description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/ai-in-2026" },
  openGraph: { title, description, url: "/guides/ai-in-2026" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/ai-in-2026",
          datePublished: added,
          image: "/guides/ai-in-2026/img/astra63.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <AiYearGuide />
    </>
  );
}
