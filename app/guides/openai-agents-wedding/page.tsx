import type { Metadata } from "next";
import Link from "next/link";
import AgentsWeddingGuide from "@/components/AgentsWeddingGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { added, description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/openai-agents-wedding" },
  openGraph: { title, description, url: "/guides/openai-agents-wedding" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/openai-agents-wedding",
          datePublished: added,
          image: "/guides/openai-agents-wedding/img/cover.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <AgentsWeddingGuide />
    </>
  );
}
