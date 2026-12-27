import type { Metadata } from "next";
import Link from "next/link";
import CaseStudiesGuide from "@/components/CaseStudiesGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { added, description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/ai-engineering-case-studies" },
  openGraph: { title, description, url: "/guides/ai-engineering-case-studies" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/ai-engineering-case-studies",
          datePublished: added,
          image: "/guides/ai-engineering-case-studies/img/doordash.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <CaseStudiesGuide />
    </>
  );
}
