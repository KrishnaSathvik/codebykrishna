import type { Metadata } from "next";
import Link from "next/link";
import Claude56Guide from "@/components/Claude56Guide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { added, description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/claude-opus-sonnet-5-6" },
  openGraph: { title, description, url: "/guides/claude-opus-sonnet-5-6" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/claude-opus-sonnet-5-6",
          datePublished: added,
          image: "/guides/claude-opus-sonnet-5-6/img/hero.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <Claude56Guide />
    </>
  );
}
