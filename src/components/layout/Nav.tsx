import Link from "next/link";
import { getContent, t, type Locale } from "@/content";
import { getDictionary, homePath, tldrPath } from "@/content/dictionary";
import { Container } from "@/components/ui/primitives";
import { MobileMenu } from "./MobileMenu";

export const SECTION_IDS = {
  activity: "activity",
  systems: "systems",
  stack: "stack",
  career: "career",
  runbook: "runbook",
  about: "about",
  contact: "contact",
} as const;

/** Barra superior fixa. @param altHref mesma página no outro idioma. */
export function Nav({ locale, altHref }: { locale: Locale; altHref: string }) {
  const d = getDictionary(locale);
  const { profile } = getContent();
  const home = homePath(locale);

  const items = (
    [
      ["systems", d.nav.systems],
      ["stack", d.nav.stack],
      ["career", d.nav.career],
      ["contact", d.nav.contact],
    ] as const
  ).map(([key, label]) => ({ href: `${home}#${SECTION_IDS[key]}`, label }));

  return (
    <header className="no-print fixed inset-x-0 top-0 z-50 border-b border-line/70 bg-bg/80 backdrop-blur-md">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
      >
        {d.nav.skip}
      </a>
      <Container className="flex h-16 items-center gap-6">
        <Link href={home} className="flex items-center gap-2.5 whitespace-nowrap text-[15px] font-semibold tracking-tight">
          <span aria-hidden className="grid size-8 place-items-center rounded-full bg-accent text-xs font-bold text-white">{profile.shortName.split(/\s+/).map((w) => w[0]).slice(0, 2).join("")}</span>
          <span className="text-fg">{profile.shortName}</span>
          <span className="hidden font-normal text-muted 2xl:inline">· {t(profile.role, locale)}</span>
        </Link>

        <nav aria-label="Principal" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-1 text-sm font-medium text-muted">
            {items.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="rounded-full px-3 py-1.5 transition-colors hover:bg-raised hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-3 md:ml-0">
          <Link
            href={tldrPath(locale)}
            className="hidden whitespace-nowrap rounded-full bg-fg px-4 py-1.5 text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-white sm:inline-block"
          >
            {d.nav.recruiter} · {d.nav.recruiterShort}
          </Link>
          <Link
            href={altHref}
            hrefLang={locale === "pt" ? "en" : "pt-BR"}
            aria-label={d.nav.switchLangLabel}
            className="rounded-full px-2 py-1.5 text-sm font-medium text-muted transition-colors hover:bg-raised hover:text-fg"
          >
            {locale === "pt" ? "EN" : "PT"}
          </Link>
          <MobileMenu
            items={[...items, { href: tldrPath(locale), label: `${d.nav.recruiter} · ${d.nav.recruiterShort}` }]}
            openLabel={d.nav.menu}
            closeLabel={d.nav.close}
          />
        </div>
      </Container>
    </header>
  );
}
