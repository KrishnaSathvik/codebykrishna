import type { Metadata } from "next";
import Link from "next/link";
import SkipReasoningGuide from "@/components/SkipReasoningGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/how-agents-skip-reasoning" },
  openGraph: { title, description, url: "/guides/how-agents-skip-reasoning" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/how-agents-skip-reasoning",
          datePublished: "2026-12-14",
          image: "/guides/how-agents-skip-reasoning/img/loop.png",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <SkipReasoningGuide />
    </>
  );
}
