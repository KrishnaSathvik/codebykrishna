import Link from "next/link";
import type { Pack } from "@/content/packs";

export default function PackCard({ pack, isNew = false }: { pack: Pack; isNew?: boolean }) {
  return (
    <Link className="pack" href={`/prompts/${pack.slug}`}>
      <div className="l">
        <span className="k">{isNew ? `New · ${pack.label}` : pack.label}</span>
        <h3>
          {pack.titleTop}
          <br />
          <span>{pack.titleBottom}</span>
        </h3>
        <p>{pack.summary}</p>
        <span className="btn">Open the pack →</span>
      </div>
      <div className="r">
        {pack.cover.map((src) => (
          <div key={src}>
            <img src={src} alt="" />
          </div>
        ))}
      </div>
    </Link>
  );
}
