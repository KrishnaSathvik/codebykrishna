import { site, socials } from "@/lib/site";

export const personId = `${site.url}/#person`;

const description = "Prompt packs, AI coding skills, videos and writing from Code by Krishna.";

function emailAddress() {
  const href = socials.find((s) => s.key === "email")?.href ?? "";
  return href.replace(/^mailto:/, "");
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: site.name,
    url: site.url,
    email: emailAddress(),
    description,
    image: `${site.url}/brand/pip.png`,
    sameAs: socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    description,
    publisher: { "@id": personId },
  };
}

export function articleJsonLd(article: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  image: string;
}) {
  const url = `${site.url}${article.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.headline,
    description: article.description,
    datePublished: article.datePublished,
    dateModified: article.datePublished,
    image: `${site.url}${article.image}`,
    mainEntityOfPage: url,
    url,
    author: { "@id": personId },
    publisher: { "@id": personId },
  };
}
