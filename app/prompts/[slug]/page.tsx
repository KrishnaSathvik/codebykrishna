import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyButton from "@/components/CopyButton";
import { getPack, packs } from "@/content/packs";

export function generateStaticParams() {
  return packs.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const pack = getPack((await params).slug);
  if (!pack) return {};
  const title = pack.seoTitle ?? `${pack.titleTop} ${pack.titleBottom}`;
  const description = pack.seoDescription ?? pack.summary;
  return { title, description, alternates: { canonical: `/prompts/${pack.slug}` }, openGraph: { title, description } };
}

export default async function PackPage({ params }: { params: Promise<{ slug: string }> }) {
  const pack = getPack((await params).slug);
  if (!pack) notFound();
  const all = pack.prompts.map((p, i) => `${i + 1}. ${p.title}\n${p.text}`).join("\n\n");

  return (
    <>
      <Link className="back" href="/">← Back</Link>
      <section className="hero">
        <div>
          <h1>
            {pack.titleTop}
            <br />
            <span>{pack.titleBottom}</span>
          </h1>
          <p className="lede">{pack.summary}</p>
        </div>
        <div className="how">
          <b>How to use</b>
          <ol>
            {pack.howTo.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          <div className="apps">
            <img src="/logos/chatgpt.png" alt="ChatGPT" />
            <img src="/logos/claude.png" alt="Claude" />
            <img src="/logos/gemini.png" alt="Gemini" />
            <span>ChatGPT, Claude or Gemini</span>
          </div>
          <CopyButton text={all} label={`Copy all ${pack.prompts.length} prompts`} className="all" />
        </div>
      </section>

      <section className="grid">
        {pack.prompts.map((p, i) => (
          <article key={p.title} className="card" style={{ ["--c" as string]: p.color }}>
            <header>
              <div className="lg">
                {p.logos.map((l) => (
                  <img key={l} src={l} alt="" />
                ))}
              </div>
              <div>
                <span className="num">
                  Prompt {i + 1} of {pack.prompts.length}
                </span>
                <h2>{p.title}</h2>
              </div>
            </header>
            <p className="hook">{p.hook}</p>
            <blockquote>{p.text}</blockquote>
            <div className="row">
              <span className="tag">{p.tagline}</span>
              <CopyButton text={p.text} />
            </div>
          </article>
        ))}
      </section>

      <section className="tips">
        {pack.tips.map((t) => (
          <div key={t.title}>
            <b>{t.title}</b>
            <span>{t.text}</span>
          </div>
        ))}
      </section>
    </>
  );
}
