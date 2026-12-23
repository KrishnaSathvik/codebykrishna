import type { Metadata } from "next";
import Link from "next/link";
import ChatgptDataGuide from "@/components/ChatgptDataGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { added, description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/how-chatgpt-stores-data" },
  openGraph: { title, description, url: "/guides/how-chatgpt-stores-data" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/how-chatgpt-stores-data",
          datePublished: added,
          image: "/guides/how-chatgpt-stores-data/img/habitat.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <ChatgptDataGuide />
    </>
  );
}
