import Image from "next/image";
import { getContent, t, tList, type Locale } from "@/content";
import { getDictionary } from "@/content/dictionary";
import { Led, Panel } from "@/components/ui/primitives";
import { SECTION_IDS } from "@/components/layout/Nav";

export function About({ locale, index }: { locale: Locale; index: string }) {
  const d = getDictionary(locale);
  const { profile, education } = getContent();
  const paragraphs = tList(profile.about, locale);
  const visibleEducation = education.filter((e) => t(e.course, locale));
  const location = t(profile.location, locale);

  return (
    <Panel id={SECTION_IDS.about} index={index} title={d.about.title} className="h-full">
      {/* Foto + identificação. */}
      <div className="grid grid-cols-[112px_1fr] items-end gap-5 border-b border-line pb-6 sm:grid-cols-[148px_1fr]">
        {profile.photo.src ? (
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-raised ring-4 ring-white shadow-md rotate-[-2deg]">
            <Image
              src={profile.photo.src}
              alt={t(profile.photo.alt, locale) || profile.name}
              fill
              sizes="148px"
              className="object-cover"
            />
          </div>
        ) : (
          <div />
        )}
        <div className="min-w-0 text-sm">
          <p className="text-xl font-semibold tracking-tight text-fg">{profile.name}</p>
          <p className="mt-1 text-muted">{t(profile.role, locale)}</p>
          {location && <p className="mt-1 text-subtle">{location}</p>}
          <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-mint-dim px-3 py-1 font-medium text-mint">
            <Led />
            {t(profile.availability, locale) || "online"}
          </p>
        </div>
      </div>

      <div className="mt-6 space-y-4 leading-relaxed text-pretty">
        {paragraphs.map((p, i) => (
          <p key={i} className={i === 0 ? "text-lg text-fg" : "text-muted"}>
            {p}
          </p>
        ))}
      </div>
      {visibleEducation.length > 0 && (
        <div className="mt-8 border-t border-line pt-5">
          <h3 className="text-sm font-semibold text-accent-ink">{d.about.education}</h3>
          <ul className="mt-3 space-y-2">
            {visibleEducation.map((e, i) => (
              <li key={i}>
                <p className="font-medium">{t(e.course, locale)}</p>
                <p className="text-sm text-subtle">
                  {[e.institution, e.period].filter((v) => v && !v.startsWith("TODO")).join(" · ")}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </Panel>
  );
}
