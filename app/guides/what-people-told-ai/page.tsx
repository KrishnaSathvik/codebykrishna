import type { Metadata } from "next";
import Link from "next/link";
import PeopleToldAiGuide from "@/components/PeopleToldAiGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/what-people-told-ai" },
  openGraph: { title, description, url: "/guides/what-people-told-ai" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/what-people-told-ai",
          datePublished: "2026-12-11",
          image: "/guides/what-people-told-ai/img/map.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <PeopleToldAiGuide />
    </>
  );
}
