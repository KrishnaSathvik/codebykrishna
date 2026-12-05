"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export const FILTER_KEY = "skills-filter";

// "← Back" from a skill page. Returns to /skills with the category filter the visitor had picked.
export default function BackToSkills() {
  const [href, setHref] = useState("/skills");
  useEffect(() => {
    const slug = sessionStorage.getItem(FILTER_KEY);
    if (slug && slug !== "all") setHref(`/skills#${slug}`);
  }, []);
  return (
    <Link className="back" href={href}>
      ← Back
    </Link>
  );
}
