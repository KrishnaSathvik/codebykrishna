import Link from "next/link";
import { shortDate } from "@/lib/feeds";
import type { Guide } from "@/lib/guides";

export default function GuideCard({ guide }: { guide: Guide }) {
  return (
    <Link className="pack" href={`/guides/${guide.slug}`}>
      <div className="l">
        <span className="k">{shortDate(guide.added)}</span>
        <h3>
          {guide.line}
          <br />
          <span>{guide.rest}</span>
        </h3>
        <p>{guide.description}</p>
        <span className="btn">Open the guide →</span>
      </div>
      <div className="r">
        {guide.logos.map((src) => (
          <div key={src}>
            <img src={src} alt="" />
          </div>
        ))}
      </div>
    </Link>
  );
}
