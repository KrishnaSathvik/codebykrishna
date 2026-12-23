import type { Metadata } from "next";
import Link from "next/link";
import WindowFunctionsGuide from "@/components/WindowFunctionsGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/sql-window-functions" },
  openGraph: { title, description, url: "/guides/sql-window-functions" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/sql-window-functions",
          datePublished: "2026-12-18",
          image: "/guides/sql-window-functions/img/playground.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <WindowFunctionsGuide />
    </>
  );
}
