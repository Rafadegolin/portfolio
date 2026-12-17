import { ArrowUpRight, Briefcase, Download, Mail } from "lucide-react";
import { getContent, isPending, type Locale } from "@/content";
import { getDictionary } from "@/content/dictionary";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Panel, buttonPrimary, buttonSecondary } from "@/components/ui/primitives";
import { SECTION_IDS } from "@/components/layout/Nav";
import { TechIcon } from "@/lib/tech-icons";

export function Contact({ locale, index }: { locale: Locale; index: string }) {
  const d = getDictionary(locale);
  const { profile } = getContent();
  const email = isPending(profile.email) ? "" : profile.email;
  const cv = isPending(profile.cv[locale]) ? "" : profile.cv[locale];

  const social = [
    ["linkedin", profile.links.linkedin],
    ["github", profile.links.github],
    ["whatsapp", profile.links.whatsapp],
  ].filter(([, url]) => url && !isPending(url));

  return (
    <Panel id={SECTION_IDS.contact} index={index} title={d.nav.contact} bodyClassName="grid grid-cols-1 lg:grid-cols-[1.2fr_1fr]">
      <div className="p-5 sm:p-8 lg:p-12">
        <h3 className="text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.035em]">
          {d.contact.title}
        </h3>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted text-pretty">{d.contact.text}</p>
        <div className="mt-8 flex flex-wrap gap-2.5">
          {email && (
            <>
              <a href={`mailto:${email}`} className={buttonPrimary}>
                <Mail className="size-4" aria-hidden />
                {d.contact.email}
              </a>
              <CopyEmail email={email} label={d.hero.copyEmail} copiedLabel={d.hero.copied} className={buttonSecondary} />
            </>
          )}
          {cv && (
            <a href={cv} download className={buttonSecondary}>
              <Download className="size-4" aria-hidden />
              {d.hero.downloadCv}
            </a>
          )}
        </div>
      </div>

      {/* Canais de contato. */}
      <div className="border-t border-line bg-accent-dim/40 p-5 sm:p-8 lg:border-t-0 lg:border-l">
        <ul className="space-y-2.5">
          {email && (
            <li>
              <a
                href={`mailto:${email}`}
                className="group flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 transition-[border-color,translate] hover:-translate-y-px hover:border-accent"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-accent-dim text-accent-ink">
                  <Mail className="size-4" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-muted">E-mail</span>
                  <span className="block truncate font-medium text-fg">{email}</span>
                </span>
              </a>
            </li>
          )}
          {social.map(([label, url]) => (
            <li key={label}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 transition-[border-color,translate] hover:-translate-y-px hover:border-accent"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-raised">
                  {label === "linkedin" ? <Briefcase className="size-4 text-[#0a66c2]" aria-hidden /> : <TechIcon name={label} className="size-4" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm capitalize text-muted">{label === "linkedin" ? "LinkedIn" : label === "github" ? "GitHub" : label}</span>
                  <span className="block truncate font-medium text-fg">
                    {url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                  </span>
                </span>
                <ArrowUpRight
                  className="size-4 shrink-0 text-subtle transition-colors group-hover:text-accent-ink"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}
