import { ImageResponse } from "next/og";
import { getContent, t, visibleMetrics, type Locale } from "@/content";

export const ogSize = { width: 1200, height: 630 };

/** OG de um case: título, resumo, métricas e stack — o card que aparece ao compartilhar o link. */
export function renderProjectOgImage(locale: Locale, slug: string) {
  const { profile, projects } = getContent();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return renderOgImage(locale);
  const metrics = visibleMetrics(project.metrics, locale).slice(0, 3);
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
          background: "#fbf7f0",
          backgroundImage:
            "radial-gradient(circle at 88% 12%, #ffe3d8 0%, rgba(255,227,216,0) 45%), radial-gradient(circle at 4% 96%, #fbedd2 0%, rgba(251,237,210,0) 40%)",
          color: "#1f1a17",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, color: "#c2421b", fontWeight: 600 }}>
          {`${t(project.category, locale)} · ${profile.shortName}`}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700, lineHeight: 1, letterSpacing: -4 }}>{project.title}</div>
          <div style={{ display: "flex", fontSize: 32, color: "#5e554d", lineHeight: 1.3, maxWidth: 1000 }}>
            {t(project.tagline, locale)}
          </div>
        </div>
        <div style={{ display: "flex", gap: 56 }}>
          {metrics.map((m) => (
            <div key={m.value} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              <div style={{ display: "flex", fontSize: 44, fontWeight: 700, color: "#c2421b" }}>{m.value}</div>
              <div style={{ display: "flex", fontSize: 20, color: "#5e554d" }}>
                {t(m.label, locale)}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    ogSize,
  );
}

export function renderOgImage(locale: Locale) {
  const { profile } = getContent();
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
          background: "#fbf7f0",
          backgroundImage:
            "radial-gradient(circle at 88% 12%, #ffe3d8 0%, rgba(255,227,216,0) 45%), radial-gradient(circle at 4% 96%, #fbedd2 0%, rgba(251,237,210,0) 40%)",
          color: "#1f1a17",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#c2421b", fontWeight: 600 }}>
          {`${profile.shortName} · ${t(profile.role, locale)}`}
        </div>
        <div style={{ display: "flex", fontSize: 78, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3 }}>
          {t(profile.headline, locale)}
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#5e554d" }}>
          Next.js · NestJS · PostgreSQL · n8n · AI Agents
        </div>
      </div>
    ),
    ogSize,
  );
}
