"use client";
import { useEffect, useState } from "react";
import SkillCard from "./SkillCard";
import { FILTER_KEY } from "./BackToSkills";
import { categorySlug, type Skill } from "@/lib/skill-types";

// Filter chips + grid. The filter lives in location.hash (e.g. #design-ui) so a view can be shared.
export default function SkillCatalog({ skills }: { skills: Skill[] }) {
  const categories = Array.from(new Set(skills.map((s) => s.category)));
  const [active, setActive] = useState("all");

  useEffect(() => {
    const slugs = new Set(skills.map((s) => categorySlug(s.category)));
    const read = () => {
      const h = decodeURIComponent(location.hash.slice(1));
      const slug = slugs.has(h) ? h : "all";
      setActive(slug);
      sessionStorage.setItem(FILTER_KEY, slug);
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, [skills]);

  function pick(slug: string) {
    setActive(slug);
    sessionStorage.setItem(FILTER_KEY, slug);
    const url = slug === "all" ? location.pathname + location.search : `#${slug}`;
    history.replaceState(null, "", url);
  }

  const shown = active === "all" ? skills : skills.filter((s) => categorySlug(s.category) === active);
  const chips = [{ slug: "all", label: "All" }, ...categories.map((c) => ({ slug: categorySlug(c), label: c }))];

  return (
    <>
      <div className="filters" role="group" aria-label="Filter skills by category">
        {chips.map((c) => (
          <button key={c.slug} type="button" className="fc" aria-pressed={active === c.slug} onClick={() => pick(c.slug)}>
            {c.label}
          </button>
        ))}
      </div>
      <p className="sr" aria-live="polite">
        {shown.length} {shown.length === 1 ? "skill" : "skills"} shown
      </p>
      <div className="sks">
        {shown.map((s) => (
          <SkillCard key={s.id} skill={s} />
        ))}
      </div>
    </>
  );
}
