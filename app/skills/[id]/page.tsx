import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BackToSkills from "@/components/BackToSkills";
import CopyButton from "@/components/CopyButton";
import InstallTabs from "@/components/InstallTabs";
import SkillCard from "@/components/SkillCard";
import SkillIcon from "@/components/SkillIcon";
import { getSkill, getSkills, getWorkflows } from "@/lib/skills";
import { categorySlug } from "@/lib/skill-types";
import { skillSearchMeta } from "@/lib/search";

export const dynamicParams = false;

export function generateStaticParams() {
  return getSkills().map((s) => ({ id: s.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const skill = getSkills().find((s) => s.id === id);
  if (!skill) return {};
  const { title, description } = skillSearchMeta(skill.id, skill.name, skill.goal);
  return { title, description, alternates: { canonical: `/skills/${skill.id}` }, openGraph: { title, description } };
}

export default async function SkillPage({ params }: { params: Promise<{ id: string }> }) {
  const skill = getSkill((await params).id);
  if (!skill) notFound();
  const all = getSkills();
  const { id } = skill;

  const others = all.filter((s) => s.id !== id);
  const more = [...others.filter((s) => s.category === skill.category), ...others.filter((s) => s.category !== skill.category)].slice(0, 4);
  const usedBy = getWorkflows().agents.filter((a) => a.skill === id);
  const pairs = skill.pairs_with.map((p) => all.find((s) => s.id === p)).filter((s) => s !== undefined);

  const tabs = [
    { label: "Claude Code", path: `.claude/skills/${id}/SKILL.md`, command: `mkdir -p .claude/skills && unzip ${id}.zip -d .claude/skills/` },
    { label: "Cursor", path: `.cursor/skills/${id}/SKILL.md`, command: `mkdir -p .cursor/skills && unzip ${id}.zip -d .cursor/skills/` },
    { label: "Codex", path: `.agents/skills/${id}/SKILL.md`, command: `mkdir -p .agents/skills && unzip ${id}.zip -d .agents/skills/` },
  ];

  return (
    <div style={{ ["--c" as string]: skill.color }}>
      <BackToSkills />

      <section className="skhero">
        <span className="ic big">
          <SkillIcon name={skill.icon} size={32} />
        </span>
        <h1>{skill.name}</h1>
        <p className="lede">{skill.goal}</p>
        <div className="meta">
          {skill.tags.slice(0, -1).map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
          {/* Last tag, dot and category wrap together, so the dot never starts a line. */}
          <span className="tail">
            {skill.tags.length > 0 && <span className="chip">{skill.tags[skill.tags.length - 1]}</span>}
            <span className="dot">
              <Link href={`/skills#${categorySlug(skill.category)}`}>{skill.category}</Link>
            </span>
          </span>
        </div>
        <div className="acts">
          <CopyButton text={skill.raw} label="Copy SKILL.md" className="lg-btn" icon />
          <a className="btn ghost" href={`/skills/${id}.zip`} download>
            <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M4.5 19.5h15" />
            </svg>
            Download skill
          </a>
        </div>
      </section>

      <section className="blk">
        <h2>When to use it</h2>
        <p className="body">{skill.description}</p>
      </section>

      <section className="blk">
        <h2>Try it</h2>
        <ul className="tries">
          {skill.prompts.map((p) => (
            <li key={p}>
              <span>{p}</span>
              <CopyButton text={p} label="Copy" className="mini" icon ariaLabel={`Copy prompt: ${p}`} />
            </li>
          ))}
        </ul>
      </section>

      <section className="blk">
        <h2>Install</h2>
        <InstallTabs tabs={tabs} />
        <p className="note">
          Pasting SKILL.md into a chat works too, but it isn&apos;t a full install. What the agent can actually do (browser,
          terminal, tests) depends on the tool you use.
        </p>
      </section>

      <section className="blk">
        <h2>What&apos;s inside</h2>
        <ul className="files">
          {skill.files.map((f) => (
            <li key={f}>
              <code>
                {id}/{f}
              </code>
            </li>
          ))}
        </ul>
      </section>

      {pairs.length > 0 && (
        <section className="blk">
          <h2>Works well with</h2>
          <div className="pairs">
            {pairs.map((p) => (
              <Link key={p.id} className="pair" href={`/skills/${p.id}`} style={{ ["--c" as string]: p.color }}>
                <span className="ic sm">
                  <SkillIcon name={p.icon} size={16} />
                </span>
                {p.name}
              </Link>
            ))}
          </div>
        </section>
      )}

      {usedBy.length > 0 && (
        <section className="blk">
          <h2>Used by an agent</h2>
          <p className="body">
            {usedBy.map((a, n) => (
              <span key={a.id}>
                {n > 0 && " and "}
                <code>{a.id}</code>
              </span>
            ))}{" "}
            uses this skill to check another agent&apos;s work. It comes in the{" "}
            <Link href="/skills#together">agent pack</Link>.
          </p>
        </section>
      )}

      <section className="sec">
        <div className="sh">
          <h2>More skills</h2>
          <Link className="more tap" href="/skills">
            All skills →
          </Link>
        </div>
        <div className="sks feat">
          {more.map((s) => (
            <SkillCard key={s.id} skill={s} />
          ))}
        </div>
      </section>
    </div>
  );
}
