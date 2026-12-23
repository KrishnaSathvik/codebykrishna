import type { Metadata } from "next";
import Link from "next/link";
import SkydiveGuide from "@/components/SkydiveGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/chatgpt-can-use-your-mac" },
  openGraph: { title, description, url: "/guides/chatgpt-can-use-your-mac" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/chatgpt-can-use-your-mac",
          datePublished: "2026-12-14",
          image: "/guides/chatgpt-can-use-your-mac/img/dock.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <SkydiveGuide />
    </>
  );
}
