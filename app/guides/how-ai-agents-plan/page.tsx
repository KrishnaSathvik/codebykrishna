import type { Metadata } from "next";
import Link from "next/link";
import AgentPatternsGuide from "@/components/AgentPatternsGuide";
import JsonLd from "@/components/JsonLd";
import { articleJsonLd } from "@/lib/jsonld";
import { description, title } from "./share";
import "./guide.css";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/how-ai-agents-plan" },
  openGraph: { title, description, url: "/guides/how-ai-agents-plan" },
};

export default function Page() {
  return (
    <>
      <JsonLd
        data={articleJsonLd({
          headline: title,
          description,
          path: "/guides/how-ai-agents-plan",
          datePublished: "2026-12-13",
          image: "/guides/how-ai-agents-plan/img/agent.png",
        })}
      />
      <Link className="back" href="/guides">← Back</Link>
      <AgentPatternsGuide />
    </>
  );
}
