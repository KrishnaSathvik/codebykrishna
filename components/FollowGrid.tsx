import { socials } from "@/lib/site";
import SocialIcon from "./SocialIcon";

export default function FollowGrid() {
  return (
    <div className="fol">
      {socials.map((s) => (
        <a
          key={s.key}
          className="fo"
          href={s.href}
          aria-label={s.handle ? undefined : `${s.name}: ${s.href.replace("mailto:", "")}`}
          {...(s.href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noopener noreferrer" })}
        >
          <span className="si" style={{ background: s.bg }}>
            <SocialIcon name={s.key} size={22} />
          </span>
          <b>{s.name}</b>
          {s.handle && <span className="h">{s.handle}</span>}
        </a>
      ))}
    </div>
  );
}
