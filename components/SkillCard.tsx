import Link from "next/link";
import SkillIcon from "./SkillIcon";
import type { Skill } from "@/lib/skill-types";

// The whole card links to the skill page. Accent colour shows on the icon tile and the top edge.
export default function SkillCard({ skill }: { skill: Skill }) {
  return (
    <Link className="sk" href={`/skills/${skill.id}`} style={{ ["--c" as string]: skill.color }}>
      <span className="ic">
        <SkillIcon name={skill.icon} />
      </span>
      <h3>{skill.name}</h3>
      <p>{skill.goal}</p>
      <span className="chips">
        {skill.tags.map((t) => (
          <span key={t} className="chip">
            {t}
          </span>
        ))}
      </span>
      <span className="works">Works in Claude Code · Codex · Cursor</span>
    </Link>
  );
}
