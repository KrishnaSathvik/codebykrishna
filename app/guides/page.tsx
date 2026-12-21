import type { Metadata } from "next";
import Link from "next/link";
import GuideCard from "@/components/GuideCard";
import { guides } from "@/lib/guides";
import { guidesIndex } from "@/lib/search";

export const metadata: Metadata = {
  title: guidesIndex.title,
  description: guidesIndex.description,
  alternates: { canonical: "/guides" },
  openGraph: { title: guidesIndex.title, description: guidesIndex.description, url: "/guides" },
};

export default function GuidesPage() {
  return (
    <>
      <Link className="back" href="/">← Back</Link>
      <section className="sec after-back">
        <div className="sh">
          <h1 className="pt">Guides</h1>
        </div>
        <div className="packs">
          {guides.map((guide) => (
            <GuideCard key={guide.slug} guide={guide} />
          ))}
        </div>
      </section>
    </>
  );
}
