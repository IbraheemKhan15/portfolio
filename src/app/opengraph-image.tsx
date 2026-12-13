import { ImageResponse } from "next/og";
import { profile, stats } from "@/content";

// Preview card shown when the link is shared on LinkedIn, WhatsApp, Slack, etc.
export const alt = `${profile.shortName}: AI Engineer building production voice agents`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0a0a0a",
          color: "#ededed",
          backgroundImage: "radial-gradient(circle at 80% 0%, rgba(34,197,94,0.18), transparent 55%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#a3a3a3" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#22c55e" }} />
          Open to roles · Islamabad or remote
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 30, color: "#22c55e" }}>{`${profile.name} · AI Engineer`}</div>
          <div style={{ marginTop: 18, fontSize: 64, fontWeight: 700, lineHeight: 1.1, maxWidth: 1000 }}>
            {profile.headline}
          </div>
        </div>

        <div style={{ display: "flex", gap: 56 }}>
          {stats.map((s) => (
            <div key={s.label} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 40, fontWeight: 700, color: "#22c55e" }}>{s.value}</div>
              <div style={{ fontSize: 20, color: "#a3a3a3", maxWidth: 220 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
