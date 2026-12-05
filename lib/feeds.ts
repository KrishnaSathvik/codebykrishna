import { XMLParser } from "fast-xml-parser";
import { site } from "./site";

// Feeds are cached and refreshed every 3 hours (see `revalidate` on the pages).
const REVALIDATE = 60 * 60 * 3;
const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "" });

export type Video = { id: string; title: string; published: string };
export type Article = { source: "Medium" | "DEV"; title: string; url: string; published: string };

const asArray = <T,>(x: T | T[] | undefined): T[] => (x === undefined ? [] : Array.isArray(x) ? x : [x]);

async function getText(url: string): Promise<string | null> {
  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE }, headers: { "User-Agent": "codebykrishna.com" } });
    return res.ok ? await res.text() : null;
  } catch {
    return null;
  }
}

/** Long-form YouTube videos only. Shorts are left out (their feed link uses /shorts/). */
export async function getLatestVideos(limit = 3): Promise<Video[]> {
  const xml = await getText(`https://www.youtube.com/feeds/videos.xml?channel_id=${site.youtubeChannelId}`);
  if (!xml) return [];
  const entries = asArray<any>(parser.parse(xml)?.feed?.entry);
  return entries
    .filter((e) => !String(e?.link?.href ?? "").includes("/shorts/"))
    .slice(0, limit)
    .map((e) => ({ id: String(e["yt:videoId"]), title: String(e.title), published: String(e.published) }));
}

async function getMedium(): Promise<Article[]> {
  const xml = await getText(`https://medium.com/feed/@${site.mediumUser}`);
  if (!xml) return [];
  const items = asArray<any>(parser.parse(xml)?.rss?.channel?.item);
  return items.map((i) => ({
    source: "Medium" as const,
    title: String(i.title),
    url: String(i.link).split("?")[0],
    published: new Date(String(i.pubDate)).toISOString(),
  }));
}

async function getDev(): Promise<Article[]> {
  try {
    const res = await fetch(`https://dev.to/api/articles?username=${site.devUser}&per_page=10`, { next: { revalidate: REVALIDATE } });
    if (!res.ok) return [];
    const data = (await res.json()) as any[];
    return data.map((a) => ({ source: "DEV" as const, title: String(a.title), url: String(a.url), published: String(a.published_at) }));
  } catch {
    return [];
  }
}

const newestFirst = (a: Article, b: Article) => b.published.localeCompare(a.published);

/**
 * Half from Medium, half from DEV, shown newest first.
 * If one site has fewer posts than its half, the other site fills the gap.
 */
export async function getLatestArticles(limit = 6): Promise<Article[]> {
  const [m, d] = (await Promise.all([getMedium(), getDev()])).map((list) => [...list].sort(newestFirst));
  const half = Math.ceil(limit / 2);
  const fromMedium = Math.min(m.length, Math.max(half, limit - d.length));
  const fromDev = Math.min(d.length, limit - fromMedium);
  return [...m.slice(0, fromMedium), ...d.slice(0, fromDev)].sort(newestFirst);
}

export const shortDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
