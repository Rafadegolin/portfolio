import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Download, MapPin } from "lucide-react";
import { getContent, isPending, t, visibleMetrics, type Locale } from "@/content";
import { getDictionary, tldrPath } from "@/content/dictionary";
import type { GithubStats } from "@/lib/github";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Container, Readout, buttonPrimary, buttonSecondary } from "@/components/ui/primitives";
import { HeroProjects } from "@/components/sections/HeroProjects";
import { SECTION_IDS } from "@/components/layout/Nav";

const nf = (locale: Locale) => new Intl.NumberFormat(locale === "pt" ? "pt-BR" : "en-US");

/** Separa as duas últimas palavras da headline para ganharem o marca-texto. */
function splitHeadline(text: string): [string, string] {
  const words = text.trim().split(/\s+/);
  if (words.length < 4) return ["", text];
  const tail = words.slice(-2).join(" ");
  return [words.slice(0, -2).join(" ") + " ", tail];
}

export function Hero({ locale, github }: { locale: Locale; github: GithubStats | null }) {
  const d = getDictionary(locale);
  const { profile } = getContent();
  const availability = t(profile.availability, locale);
  const location = t(profile.location, locale);
  const cv = isPending(profile.cv[locale]) ? "" : profile.cv[locale];
  const email = isPending(profile.email) ? "" : profile.email;
  const format = nf(locale);
  const [head, tail] = splitHeadline(t(profile.headline, locale));

  // Só números reais: os do admin que estão preenchidos + os do GitHub.
  const readouts = [
    ...(github
      ? [
          { value: format.format(github.total), label: `${d.github.total} / 12m`, accent: true },
          { value: format.format(github.activeDays), label: d.github.activeDays, accent: false },
        ]
      : []),
    ...visibleMetrics(profile.stats, locale).map((m) => ({
      value: m.value,
      label: t(m.label, locale),
      accent: false,
    })),
  ].slice(0, 4);

  return (
    <section className="relative overflow-hidden pt-16">
      <div aria-hidden className="bg-warm pointer-events-none absolute inset-0" />
      <Container className="relative">
        <div className="grid grid-cols-1 items-center gap-12 py-12 sm:py-20 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <div className="boot flex flex-wrap items-center gap-x-4 gap-y-3" style={{ "--i": 0 } as React.CSSProperties}>
              {profile.photo.src && (
                <Image
                  src={profile.photo.src}
                  alt=""
                  width={48}
                  height={48}
                  priority
                  className="size-12 rounded-full object-cover object-top ring-4 ring-white shadow-sm"
                />
              )}
              <div className="flex flex-col gap-1.5">
                {availability && (
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-mint-dim px-3 py-1 text-sm font-medium text-mint">
                    <span aria-hidden className="size-1.5 rounded-full bg-mint" />
                    {availability}
                  </span>
                )}
                {location && (
                  <span className="inline-flex items-center gap-1.5 text-sm text-muted">
                    <MapPin className="size-3.5" aria-hidden />
                    {location}
                  </span>
                )}
              </div>
            </div>

            <h1
              className="boot mt-8 text-[clamp(2.5rem,5.2vw,4.4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-balance"
              style={{ "--i": 1 } as React.CSSProperties}
            >
              {head}
              <span className="highlight">{tail}</span>
            </h1>

            <p
              className="boot mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              {t(profile.subheadline, locale)}
            </p>

            <div className="boot mt-9 flex flex-wrap gap-3" style={{ "--i": 3 } as React.CSSProperties}>
              <a href={`#${SECTION_IDS.systems}`} className={buttonPrimary}>
                {d.hero.seeWork}
                <ArrowDown className="size-4" aria-hidden />
              </a>
              {cv && (
                <a href={cv} download className={buttonSecondary}>
                  <Download className="size-4" aria-hidden />
                  {d.hero.downloadCv}
                </a>
              )}
              {email && (
                <CopyEmail email={email} label={d.hero.copyEmail} copiedLabel={d.hero.copied} className={buttonSecondary} />
              )}
            </div>

            <Link
              href={tldrPath(locale)}
              className="boot mt-6 inline-block text-sm text-muted underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent"
              style={{ "--i": 4 } as React.CSSProperties}
            >
              {d.hero.tldr} →
            </Link>
          </div>

          <div className="boot" style={{ "--i": 2 } as React.CSSProperties}>
            <HeroProjects locale={locale} />
          </div>
        </div>

        {readouts.length > 0 && (
          <dl className="flex flex-wrap gap-3 pb-6 sm:gap-4">
            {readouts.map((r) => (
              <div key={r.label} className="min-w-[160px] flex-1 rounded-2xl border border-line bg-white/80 p-5 backdrop-blur-sm sm:max-w-[280px]">
                <Readout value={r.value} label={r.label} accent={r.accent} size="lg" />
              </div>
            ))}
          </dl>
        )}
      </Container>
    </section>
  );
}
