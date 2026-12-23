import type { Metadata } from "next";
import Link from "next/link";
import ClaudeBuildsGuide from "@/components/ClaudeBuildsGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { added, description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/what-people-built-claude-5-6" },
  openGraph: { title, description, url: "/guides/what-people-built-claude-5-6" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/what-people-built-claude-5-6",
          datePublished: added,
          image: "/guides/what-people-built-claude-5-6/img/bike_street.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <ClaudeBuildsGuide />
    </>
  );
}
