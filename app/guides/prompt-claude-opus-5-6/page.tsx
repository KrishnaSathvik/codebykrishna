import type { Metadata } from "next";
import Link from "next/link";
import PromptOpusGuide from "@/components/PromptOpusGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { added, description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/prompt-claude-opus-5-6" },
  openGraph: { title, description, url: "/guides/prompt-claude-opus-5-6" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/prompt-claude-opus-5-6",
          datePublished: added,
          image: "/guides/prompt-claude-opus-5-6/img/tips.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <PromptOpusGuide />
    </>
  );
}
