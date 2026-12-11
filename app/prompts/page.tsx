import type { Metadata } from "next";
import PackCard from "@/components/PackCard";
import { packs } from "@/content/packs";
import { promptsIndex } from "@/lib/search";

export const metadata: Metadata = {
  title: promptsIndex.title,
  description: promptsIndex.description,
  alternates: { canonical: "/prompts" },
  openGraph: { title: promptsIndex.title, description: promptsIndex.description },
};

export default function PromptsPage() {
  const list = [...packs].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <section className="sec">
      <div className="sh">
        <h1 className="pt">Prompt packs</h1>
      </div>
      <div className="packs">
        {list.map((p, i) => (
          <PackCard key={p.slug} pack={p} isNew={i === 0} />
        ))}
      </div>
    </section>
  );
}
