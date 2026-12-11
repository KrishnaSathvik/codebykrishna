import type { Metadata } from "next";
import Link from "next/link";
import AstraGuide from "@/components/AstraGuide";
import "./guide.css";

const title = "GPT-6.3 Astra, explained";
const description =
  "OpenAI released GPT-6.3 Astra on December 11, 2026. It can watch and listen on its own, and one request can keep working for hours. This walks through what changed, what the benchmarks really say, and what it costs.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/guides/gpt-6-3-astra" },
  openGraph: { title, description },
};

export default function AstraGuidePage() {
  return (
    <>
      <Link className="back" href="/">← Back</Link>
      <AstraGuide />
    </>
  );
}
