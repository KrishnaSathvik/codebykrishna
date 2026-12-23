import type { Metadata } from "next";
import Link from "next/link";
import HeliumGuide from "@/components/HeliumGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/gemini-helium" },
  openGraph: { title, description, url: "/guides/gemini-helium" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/gemini-helium",
          datePublished: "2026-12-18",
          image: "/guides/gemini-helium/img/hero.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <HeliumGuide />
    </>
  );
}
