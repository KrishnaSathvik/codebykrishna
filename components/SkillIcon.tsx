// Simple line icons for the skills, drawn inline. Stroke follows currentColor.
const icons: Record<string, React.ReactNode> = {
  paintbrush: (
    <>
      <path d="M18.4 2.6a2 2 0 0 1 2.9 2.9L12 14.8 9.2 12z" />
      <path d="M9.2 12c-2.3 0-4.2 1.7-4.2 4 0 1.7-1 3-2.5 3.5 1.3 1 3 1.5 4.7 1.5 3 0 5.3-2.2 5.3-5 0-.8-.2-1.5-.5-2" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="3.5" width="18" height="17" rx="3" />
      <circle cx="9" cy="9.5" r="1.8" />
      <path d="m21 15.5-5-5-9.5 9.8" />
    </>
  ),
  rocket: (
    <>
      <path d="M12 15.5 8.5 12c1.5-4.5 4.8-8 11-8.5-.5 6.2-4 9.5-7.5 12z" />
      <path d="M8.5 12H5l2.5-4h4M12 15.5V19l4-2.5v-4" />
      <path d="M6 16.5c-1.5.8-2 3-2 3.5.5 0 2.7-.5 3.5-2" />
    </>
  ),
  phone: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 4.5-9 4.5-9-4.5z" />
      <path d="m3 12 9 4.5 9-4.5" />
      <path d="m3 16.5 9 4.5 9-4.5" />
    </>
  ),
  chart: (
    <>
      <path d="M3.5 3.5v17h17" />
      <path d="M8 16v-4M12.5 16V8M17 16v-6" />
    </>
  ),
  grid: (
    <>
      <rect x="3" y="3" width="10" height="8" rx="2" />
      <rect x="15" y="3" width="6" height="8" rx="2" />
      <rect x="3" y="13" width="6" height="8" rx="2" />
      <rect x="11" y="13" width="10" height="8" rx="2" />
    </>
  ),
  sparkle: (
    <>
      <path d="M11 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z" />
      <path d="M18.5 15.5c.3 1.6 1.1 2.4 2.5 2.5-1.4.3-2.2 1.1-2.5 2.5-.3-1.4-1.1-2.2-2.5-2.5 1.4-.1 2.2-.9 2.5-2.5z" />
    </>
  ),
  magnifier: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.3 2.7 2.7L16.2 9.5" />
    </>
  ),
};

export default function SkillIcon({ name, size = 24, color = "currentColor" }: { name: string; size?: number; color?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      fill="none"
      stroke={color}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {icons[name] ?? icons.sparkle}
    </svg>
  );
}
