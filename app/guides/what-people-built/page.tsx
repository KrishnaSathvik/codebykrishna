import type { Metadata } from "next";
import Link from "next/link";
import AstraBuildsGuide from "@/components/AstraBuildsGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/what-people-built" },
  openGraph: { title, description, url: "/guides/what-people-built" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/what-people-built",
          datePublished: "2026-12-14",
          image: "/guides/what-people-built/img/cabin_3d.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <AstraBuildsGuide />
    </>
  );
}
