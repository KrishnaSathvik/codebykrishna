import type { Metadata } from "next";
import Link from "next/link";
import RagGuide from "@/components/RagGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/how-rag-answers" },
  openGraph: { title, description, url: "/guides/how-rag-answers" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/how-rag-answers",
          datePublished: "2026-12-11",
          image: "/guides/how-rag-answers/img/fig1.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <RagGuide />
    </>
  );
}
