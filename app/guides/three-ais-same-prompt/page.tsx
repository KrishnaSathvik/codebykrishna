import type { Metadata } from "next";
import Link from "next/link";
import SamePromptGuide from "@/components/SamePromptGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/three-ais-same-prompt" },
  openGraph: { title, description, url: "/guides/three-ais-same-prompt" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/three-ais-same-prompt",
          datePublished: "2026-12-12",
          image: "/guides/three-ais-same-prompt/img/f_home.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <SamePromptGuide />
    </>
  );
}
