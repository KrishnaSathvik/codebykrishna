import type { Metadata } from "next";
import Link from "next/link";
import LearnAiGuide from "@/components/LearnAiGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { added, description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/learn-ai-engineering-2027" },
  openGraph: { title, description, url: "/guides/learn-ai-engineering-2027" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/learn-ai-engineering-2027",
          datePublished: added,
          image: "/guides/learn-ai-engineering-2027/opengraph-image",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <LearnAiGuide />
    </>
  );
}
