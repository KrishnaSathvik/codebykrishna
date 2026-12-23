import type { Metadata } from "next";
import Link from "next/link";
import PortfolioProjectsGuide from "@/components/PortfolioProjectsGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { added, description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/ai-portfolio-projects" },
  openGraph: { title, description, url: "/guides/ai-portfolio-projects" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/ai-portfolio-projects",
          datePublished: added,
          image: "/guides/ai-portfolio-projects/img/mcp_intro.jpg",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <PortfolioProjectsGuide />
    </>
  );
}
