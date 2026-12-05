import type { Metadata } from "next";
import PackCard from "@/components/PackCard";
import { packs } from "@/content/packs";

export const metadata: Metadata = { title: "Prompt packs", description: "Copy-and-paste prompt packs for ChatGPT, Claude and Gemini.", alternates: { canonical: "/prompts" } };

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
