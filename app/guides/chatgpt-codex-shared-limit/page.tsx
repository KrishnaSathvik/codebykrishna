import type { Metadata } from "next";
import Link from "next/link";
import SharedLimitGuide from "@/components/SharedLimitGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/chatgpt-codex-shared-limit" },
  openGraph: { title, description, url: "/guides/chatgpt-codex-shared-limit" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/chatgpt-codex-shared-limit",
          datePublished: "2026-12-18",
          image: "/guides/chatgpt-codex-shared-limit/img/plus.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <SharedLimitGuide />
    </>
  );
}
