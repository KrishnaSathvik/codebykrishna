import type { Metadata } from "next";
import Link from "next/link";
import VoyagerGuide from "@/components/VoyagerGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/openai-voyager" },
  openGraph: { title, description, url: "/guides/openai-voyager" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/openai-voyager",
          datePublished: "2026-12-21",
          image: "/guides/openai-voyager/img/hero.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <VoyagerGuide />
    </>
  );
}
