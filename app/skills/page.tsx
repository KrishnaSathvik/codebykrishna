import type { Metadata } from "next";
import Link from "next/link";
import SkillCatalog from "@/components/SkillCatalog";
import InstallTabs, { type InstallTab } from "@/components/InstallTabs";
import { getSkills, getWorkflows } from "@/lib/skills";
import { skillsIndex } from "@/lib/search";

export const metadata: Metadata = {
  title: skillsIndex.title,
  description: skillsIndex.description,
  alternates: { canonical: "/skills" },
  openGraph: { title: skillsIndex.title, description: skillsIndex.description },
};

const allInstall: InstallTab[] = [
  { label: "Claude Code", command: "mkdir -p .claude/skills && unzip all-skills.zip -d .claude/skills/" },
  { label: "Cursor", command: "mkdir -p .cursor/skills && unzip all-skills.zip -d .cursor/skills/" },
  { label: "Codex", command: "mkdir -p .agents/skills && unzip all-skills.zip -d .agents/skills/" },
];

const agentInstall: InstallTab[] = [
  { label: "Claude Code", command: "mkdir -p .claude/agents && unzip -j agent-team.zip 'agents/claude-code/*' -d .claude/agents" },
  { label: "Cursor", command: "mkdir -p .cursor/agents && unzip -j agent-team.zip 'agents/cursor/*' -d .cursor/agents" },
  { label: "Codex", command: "mkdir -p .codex/agents && unzip -j agent-team.zip 'agents/codex/*' -d .codex/agents" },
];

const agentNotes: Record<string, string> = {
  "read-only": "Read-only. Reports problems, never edits.",
  "test files only": "Runs tests. May only change test files.",
};

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M4.5 19.5h15" />
    </svg>
  );
}

export default function SkillsPage() {
  const skills = getSkills();
  const { agents, workflows } = getWorkflows();

  return (
    <>
      <Link className="back" href="/">← Back</Link>
      <section className="sec after-back">
        <h1 className="pt">Skills</h1>
        <p className="lede">Drop-in instructions that teach your AI coding agent one job.</p>
        <div className="cat">
          <SkillCatalog skills={skills} />
        </div>
      </section>

      <section className="sec" aria-labelledby="together">
        <div className="sh">
          <h2 id="together">Use them together</h2>
        </div>
        <p className="lede sub">Big job? Let one agent build while reviewer agents check its work.</p>

        <div className="agents">
          {agents.map((a) => {
            const skill = skills.find((s) => s.id === a.skill);
            return (
              <div key={a.id} className="agent" style={{ ["--c" as string]: skill?.color }}>
                <code>{a.id}</code>
                <span>{agentNotes[a.mode] ?? a.mode}</span>
                {skill && (
                  <Link href={`/skills/${skill.id}`}>
                    Uses {skill.name}
                  </Link>
                )}
              </div>
            );
          })}
        </div>

        <ul className="flows">
          {workflows.map((f) => (
            <li key={f.id}>
              <b>{f.title}</b>
              <span className="chain">
                {f.build && <span className="chip strong"><code>{f.build}</code></span>}
                {(f.then ?? []).map((t) => (
                  <span key={t} className="seg">
                    <span className="op" aria-label="then">→</span>
                    <span className="chip strong"><code>{t}</code></span>
                  </span>
                ))}
                {f.reviewers.map((r, n) => (
                  <span key={r} className="seg">
                    {(f.build || n > 0) && (
                      <span className="op" aria-label={n > 0 && f.parallel ? "plus, in parallel" : "then"}>
                        {n > 0 && f.parallel ? "+" : "→"}
                      </span>
                    )}
                    <span className="chip">
                      <code>{r}</code>
                    </span>
                  </span>
                ))}
              </span>
            </li>
          ))}
        </ul>

        <div className="pack-dl">
          <div>
            <b>Agent pack</b>
            <p>
              Three reviewer agents that check another agent&apos;s work. Install the skills they use too:{" "}
              {agents.map((a, n) => {
                const skill = skills.find((s) => s.id === a.skill);
                return (
                  <span key={a.id}>
                    {n > 0 && (n === agents.length - 1 ? " and " : ", ")}
                    {skill ? <Link href={`/skills/${skill.id}`}>{skill.name}</Link> : a.skill}
                  </span>
                );
              })}
              .
            </p>
            <a className="btn" href="/skills/agent-team.zip" download>
              Download agent pack
            </a>
          </div>
          <div>
            <InstallTabs tabs={agentInstall} />
            <p className="note">Agents use more tokens, so save them for bigger jobs.</p>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="install">
        <div className="howto">
          <h2 id="install">Install all skills</h2>
          <p>
            For one skill, use the command on its page instead.
          </p>
          <a className="btn howto-dl" href="/skills/all-skills.zip" download>
            <DownloadIcon />
            Download all skills
          </a>
          <InstallTabs tabs={allInstall} />
        </div>
      </section>
    </>
  );
}
