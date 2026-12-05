"use client";
import { useId, useRef, useState } from "react";
import CopyButton from "./CopyButton";
import ToolIcon from "./ToolIcon";

// path is optional: leave it out when the command already shows where files go.
export type InstallTab = { label: string; path?: string; command: string };

// Accessible tabs (arrow keys move between tools). Each tab shows a folder path and a copyable command.
export default function InstallTabs({ tabs }: { tabs: InstallTab[] }) {
  const [i, setI] = useState(0);
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: React.KeyboardEvent) {
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = tabs.length - 1;
    else return;
    e.preventDefault();
    setI(n);
    refs.current[n]?.focus();
  }

  const t = tabs[i];
  return (
    <div className="itabs">
      <div className="tl" role="tablist" aria-label="Choose your tool" onKeyDown={onKey}>
        {tabs.map((tab, n) => (
          <button
            key={tab.label}
            ref={(el) => {
              refs.current[n] = el;
            }}
            type="button"
            role="tab"
            id={`${id}-t${n}`}
            aria-selected={n === i}
            aria-controls={`${id}-p`}
            tabIndex={n === i ? 0 : -1}
            onClick={() => setI(n)}
          >
            <ToolIcon tool={tab.label} />
            {tab.label}
          </button>
        ))}
      </div>
      <div className="tp" role="tabpanel" id={`${id}-p`} aria-labelledby={`${id}-t${i}`}>
        {t.path && (
          <>
            <span className="lbl">Installs to</span>
            <code className="path">{t.path}</code>
          </>
        )}
        <span className="lbl">Run in your project folder</span>
        <div className="cmd">
          {/* Wrap only between words, never inside a path or file name. */}
          <code>
            {t.command.split(" ").map((w, n) => (
              <span key={n}>
                {n > 0 && " "}
                <span className="w">{w}</span>
              </span>
            ))}
          </code>
          <CopyButton text={t.command} label="Copy" className="mini" icon ariaLabel="Copy command" />
        </div>
      </div>
    </div>
  );
}
