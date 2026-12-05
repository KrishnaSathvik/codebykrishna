// Flat poster marks for share images. Black, white, one accent. No gloss, no mock UI.
import { skillSite } from "@/content/skills/site";
import SkillIcon from "@/components/SkillIcon";
import type { OgIcon } from "@/lib/og-icons";

export type OgGraphic =
  | "app-ui-makeover"
  | "screenshot-to-ui"
  | "landing-page-builder"
  | "mobile-app-designer"
  | "full-app-builder"
  | "dashboard-builder"
  | "bento-component-board"
  | "micro-interactions"
  | "ui-audit-and-fix"
  | "web-app-testing"
  | "brand"
  | "stripes"
  | "bands";

const W = 500;
const H = 630;
const ink = "#0d0d0d";

export function OgMark({ name, color, icons }: { name: OgGraphic; color: string; icons?: OgIcon[] }) {
  switch (name) {
    case "app-ui-makeover":
      return <Makeover color={color} />;
    case "screenshot-to-ui":
      return <Shot color={color} />;
    case "landing-page-builder":
      return <Landing color={color} />;
    case "mobile-app-designer":
      return <Phone color={color} />;
    case "full-app-builder":
      return <System color={color} />;
    case "dashboard-builder":
      return <Bars color={color} />;
    case "bento-component-board":
      return <Bento color={color} />;
    case "micro-interactions":
      return <Motion color={color} />;
    case "ui-audit-and-fix":
      return <Audit color={color} />;
    case "web-app-testing":
      return <Checks color={color} />;
    case "brand":
      return <Brand />;
    case "stripes":
      return <Stripes />;
    case "bands":
      return <Bands icons={icons ?? []} />;
    default: {
      const never: never = name;
      return never;
    }
  }
}

function Makeover({ color }: { color: string }) {
  return (
    <div style={{ width: W, height: H, display: "flex" }}>
      <div style={{ width: 230, height: H, background: ink, display: "flex", flexDirection: "column", justifyContent: "center", padding: 32, gap: 22 }}>
        <div style={{ width: 86, height: 18, background: "#fff", marginLeft: 48 }} />
        <div style={{ width: 54, height: 54, background: "#fff" }} />
        <div style={{ width: 140, height: 18, background: "#fff", marginLeft: 24 }} />
        <div style={{ width: 36, height: 36, background: "#fff", marginLeft: 70 }} />
      </div>
      <div style={{ width: 270, height: H, background: color, display: "flex", flexDirection: "column", justifyContent: "center", padding: 36, gap: 16 }}>
        <div style={{ width: "100%", height: 18, background: "#fff" }} />
        <div style={{ width: "100%", height: 86, background: "#fff" }} />
        <div style={{ width: "72%", height: 18, background: "#fff" }} />
        <div style={{ width: "48%", height: 18, background: ink }} />
      </div>
    </div>
  );
}

function Shot({ color }: { color: string }) {
  return (
    <div style={{ width: W, height: H, display: "flex", background: "#fff", overflow: "hidden", alignItems: "flex-end" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, margin: "0 0 56px 36px" }}>
        <div style={{ display: "flex", gap: 14 }}>
          <div style={{ width: 78, height: 78, background: ink }} />
          <div style={{ width: 78, height: 78, background: ink }} />
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          <div style={{ width: 78, height: 78, background: ink }} />
          <div style={{ width: 78, height: 78, background: color }} />
        </div>
      </div>
      <div style={{ width: 460, height: 460, borderRadius: 230, background: color, marginLeft: -70, marginBottom: 40, marginRight: -160 }} />
    </div>
  );
}

function Landing({ color }: { color: string }) {
  return (
    <div style={{ width: W, height: H, background: color, display: "flex", flexDirection: "column", justifyContent: "center", padding: 40, gap: 18 }}>
      <div style={{ width: 110, height: 16, background: ink }} />
      <div style={{ width: "100%", height: 150, background: "#fff" }} />
      <div style={{ width: 150, height: 46, background: ink, borderRadius: 23 }} />
      <div style={{ display: "flex", gap: 12 }}>
        <div style={{ width: 120, height: 78, background: "#fff" }} />
        <div style={{ width: 120, height: 78, background: "#fff" }} />
        <div style={{ width: 120, height: 78, background: ink }} />
      </div>
    </div>
  );
}

function Phone({ color }: { color: string }) {
  return (
    <div style={{ width: W, height: H, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 250, height: 520, background: ink, borderRadius: 40, display: "flex", padding: 14 }}>
        <div style={{ display: "flex", flex: 1, background: color, borderRadius: 28, flexDirection: "column", justifyContent: "space-between", padding: 22 }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ width: 80, height: 12, background: "#fff" }} />
            <div style={{ width: "100%", height: 88, background: "#fff" }} />
            <div style={{ width: "70%", height: 12, background: "#fff" }} />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ width: 52, height: 36, background: ink }} />
            <div style={{ width: 52, height: 36, background: "#fff" }} />
            <div style={{ width: 52, height: 36, background: "#fff" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

function System({ color }: { color: string }) {
  return (
    <div style={{ width: W, height: H, background: ink, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 48px", gap: 26 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ width: 130, height: 130, borderRadius: 65, background: color }} />
        <div style={{ width: 130, height: 130, background: "#fff" }} />
      </div>
      <div style={{ height: 14, background: color }} />
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <div style={{ width: 130, height: 130, background: "#fff" }} />
        <div style={{ width: 130, height: 130, borderRadius: 65, background: color }} />
      </div>
    </div>
  );
}

function Bars({ color }: { color: string }) {
  const heights = [160, 300, 220, 380, 250];
  return (
    <div style={{ width: W, height: H, background: "#fff", display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 18, padding: "0 36px 0" }}>
      {heights.map((height, i) => (
        <div key={i} style={{ width: 62, height, background: i % 2 === 0 ? color : ink }} />
      ))}
    </div>
  );
}

function Bento({ color }: { color: string }) {
  return (
    <div style={{ width: W, height: H, background: "#fff", display: "flex", flexDirection: "column" }}>
      <div style={{ display: "flex", height: 280 }}>
        <div style={{ width: 300, height: 280, background: color }} />
        <div style={{ width: 200, height: 280, background: ink }} />
      </div>
      <div style={{ display: "flex", height: 160 }}>
        <div style={{ width: 180, height: 160, background: ink }} />
        <div style={{ width: 320, height: 160, background: "#fff" }} />
      </div>
      <div style={{ display: "flex", height: 190 }}>
        <div style={{ width: 220, height: 190, background: color }} />
        <div style={{ width: 280, height: 190, background: ink }} />
      </div>
    </div>
  );
}

function Motion({ color }: { color: string }) {
  return (
    <div style={{ width: W, height: H, background: "#fff", display: "flex", alignItems: "center", justifyContent: "flex-end", overflow: "hidden" }}>
      <div style={{ width: 620, height: 620, borderRadius: 310, background: color, marginRight: -210, display: "flex", alignItems: "center" }}>
        <div style={{ width: 150, height: 150, borderRadius: 75, background: ink, marginLeft: 78 }} />
      </div>
    </div>
  );
}

function Audit({ color }: { color: string }) {
  return (
    <div style={{ width: W, height: H, background: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ width: 420, height: 420, borderRadius: 210, border: `36px solid ${color}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ width: 56, height: 56, background: ink, marginTop: 48, marginLeft: 64 }} />
      </div>
    </div>
  );
}

function Checks({ color }: { color: string }) {
  const rows = [340, 270, 150];
  return (
    <div style={{ width: W, height: H, background: ink, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 48px", gap: 36 }}>
      {rows.map((width, i) => (
        <div key={width} style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 64, height: 64, background: i === rows.length - 1 ? "#fff" : color }} />
          <div style={{ width, height: 22, background: i === rows.length - 1 ? "#fff" : color }} />
        </div>
      ))}
    </div>
  );
}

function Brand() {
  const widths = [400, 260, 140];
  return (
    <div style={{ width: W, height: H, background: ink, display: "flex", flexDirection: "column", justifyContent: "center", gap: 28, paddingLeft: 48 }}>
      {widths.map((width) => (
        <div key={width} style={{ width, height: 76, background: "#f08c00" }} />
      ))}
    </div>
  );
}

function Stripes() {
  const rows = [skillSite.slice(0, 5), skillSite.slice(5)];
  return (
    <div style={{ width: W, height: H, background: "#fff", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 12 }}>
      {rows.map((row) => (
        <div key={row[0]?.id} style={{ display: "flex", gap: 12 }}>
          {row.map((s) => (
            <div key={s.id} style={{ width: 84, height: 84, borderRadius: 22, background: s.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <SkillIcon name={s.icon} size={38} color="#ffffff" />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Bands({ icons }: { icons: OgIcon[] }) {
  return (
    <div style={{ width: W, height: H, background: "#fff", display: "flex", flexWrap: "wrap", alignContent: "center", justifyContent: "center", gap: 14, padding: 28 }}>
      {icons.map((icon) => (
        <div key={icon.src} style={{ width: 136, height: 136, borderRadius: 32, background: "#f4f4f5", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <img src={icon.src} width={icon.width} height={icon.height} alt="" />
        </div>
      ))}
    </div>
  );
}
