import { getContent, t, tList, type Locale } from "@/content";
import { formatMonth, getDictionary } from "@/content/dictionary";
import { Panel, TagList } from "@/components/ui/primitives";
import { SECTION_IDS } from "@/components/layout/Nav";

export function Career({ locale, index }: { locale: Locale; index: string }) {
  const d = getDictionary(locale);
  const { experiences } = getContent();
  const total = experiences.length;

  return (
    <Panel id={SECTION_IDS.career} index={index} title={d.career.title} meta={d.career.meta} bodyClassName="">
      <p className="max-w-3xl px-5 pb-6 pt-2 leading-relaxed text-muted sm:px-7">
        {d.career.intro}
      </p>
      <ol>
        {experiences.map((job, i) => {
          const current = i === 0;
          return (
            <li
              key={i}
              className="reveal grid grid-cols-1 gap-4 border-t border-line px-5 py-8 sm:px-7 md:grid-cols-[200px_1fr] md:gap-10"
            >
              <div className="text-sm">
                <span
                  className={`inline-block rounded-full px-3 py-1 font-medium ${current ? "bg-accent-dim text-accent-ink" : "bg-raised text-muted"}`}
                >
                  {formatMonth(job.start, locale)} – {t(job.end, locale)}
                </span>
                <p className="mt-3 text-base font-semibold text-fg">{job.company}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{t(job.role, locale)}</h3>
                {t(job.summary, locale) && (
                  <p className="mt-2 max-w-2xl leading-relaxed text-muted text-pretty">{t(job.summary, locale)}</p>
                )}
                <ul className="mt-4 max-w-2xl space-y-2">
                  {tList(job.achievements, locale).map((item, j) => (
                    <li key={j} className="grid grid-cols-[1.25rem_1fr] leading-relaxed">
                      <span className="mt-[0.6em] size-1.5 rounded-full bg-accent" aria-hidden />
                      <span className="text-pretty">{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <TagList items={job.stack} />
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </Panel>
  );
}
