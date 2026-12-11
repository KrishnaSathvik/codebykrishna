import type { Metadata } from "next";
import Link from "next/link";
import PackCard from "@/components/PackCard";
import VideoCard from "@/components/VideoCard";
import FollowGrid from "@/components/FollowGrid";
import SkillCard from "@/components/SkillCard";
import RuntimeSchool from "@/components/RuntimeSchool";
import { packs } from "@/content/packs";
import { getLatestArticles, getLatestVideos, shortDate } from "@/lib/feeds";
import { getSkills } from "@/lib/skills";

export const revalidate = 10800; // refresh feeds every 3 hours

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const [videos, articles] = await Promise.all([getLatestVideos(3), getLatestArticles(6)]);
  const latestPack = [...packs].sort((a, b) => b.published.localeCompare(a.published))[0];
  const [first, ...rest] = videos;
  const featured = getSkills().filter((s) => s.featured);

  return (
    <>
      <h1 className="sr">Code by Krishna</h1>
      <section className="sec">
        <div className="sh">
          <h2>Guides</h2>
        </div>
        <Link className="pack shot" href="/guides/gpt-6-3-astra">
          <div className="l">
            <span className="k">New · Dec 11, 2026</span>
            <h3>
              GPT-6.3 Astra,
              <br />
              <span>explained.</span>
            </h3>
            <p>What&apos;s new, what it costs, and the catches. Benchmarks, pricing, and prompts you can copy into ChatGPT or Codex.</p>
            <span className="btn">Open the guide →</span>
          </div>
          <div className="r">
            <img src="/guides/gpt-6-3-astra/img/hero.jpg" alt="" />
          </div>
        </Link>
      </section>

      <section className="sec">
        <div className="sh">
          <h2>Prompt packs</h2>
          {packs.length > 1 && <Link className="more" href="/prompts">All packs →</Link>}
        </div>
        {latestPack && <PackCard pack={latestPack} isNew />}
      </section>

      {featured.length > 0 && (
        <section className="sec">
          <div className="sh">
            <h2>Skills</h2>
            <Link className="more tap" href="/skills">All skills →</Link>
          </div>
          <div className="sks feat">
            {featured.map((s) => (
              <SkillCard key={s.id} skill={s} />
            ))}
          </div>
        </section>
      )}

      <RuntimeSchool />

      {first && (
        <section className="sec">
          <div className="sh">
            <h2>Latest videos</h2>
          </div>
          <div className="vids">
            <VideoCard id={first.id} title={first.title} meta={shortDate(first.published)} big />
            {rest.length > 0 && (
              <div className="side">
                {rest.map((v) => (
                  <VideoCard key={v.id} id={v.id} title={v.title} meta={shortDate(v.published)} />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {articles.length > 0 && (
        <section className="sec">
          <div className="sh">
            <h2>Latest writing</h2>
          </div>
          <div className="arts">
            {articles.map((a) => (
              <a key={a.url} className="art" href={a.url} target="_blank" rel="noopener noreferrer">
                <span className="m">
                  <span className="badge">{a.source}</span>
                  {shortDate(a.published)}
                </span>
                <b>{a.title}</b>
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="sec">
        <div className="sh">
          <h2>Follow along</h2>
        </div>
        <FollowGrid />
      </section>
    </>
  );
}
