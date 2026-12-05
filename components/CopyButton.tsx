"use client";
import { useState } from "react";

function Glyph({ done }: { done: boolean }) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      {done ? (
        <path d="m5 12.5 4.5 4.5L19 7.5" />
      ) : (
        <>
          <rect x="8.5" y="8.5" width="12" height="12" rx="2.5" />
          <path d="M15.5 8.5V6a2.5 2.5 0 0 0-2.5-2.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5" />
        </>
      )}
    </svg>
  );
}

export default function CopyButton({
  text,
  label = "Copy prompt",
  className = "",
  icon = false,
  ariaLabel,
}: {
  text: string;
  label?: string;
  className?: string;
  icon?: boolean;
  ariaLabel?: string;
}) {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  async function copy() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch {
      const a = document.createElement("textarea");
      a.value = text;
      document.body.appendChild(a);
      a.select();
      try {
        ok = document.execCommand("copy");
      } catch {}
      a.remove();
    }
    setState(ok ? "ok" : "fail");
    setTimeout(() => setState("idle"), 1600);
  }
  return (
    <button className={`cp ${state === "ok" ? "ok" : ""} ${className}`} onClick={copy} aria-label={ariaLabel}>
      {icon && <Glyph done={state === "ok"} />}
      <span aria-live="polite">{state === "ok" ? "Copied" : state === "fail" ? "Select and copy" : label}</span>
    </button>
  );
}
