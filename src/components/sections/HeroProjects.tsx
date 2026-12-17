import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getContent, t, type Locale } from "@/content";
import { getDictionary, projectPath } from "@/content/dictionary";

/**
 * Prévia dos projetos no hero: três screenshots reais empilhados e
 * levemente girados. No desktop o card endireita e sobe no hover; no
 * celular vira uma fileira com rolagem lateral.
 */

// Posição de cada card na pilha (do da frente para o de trás).
const placement = [
  "lg:left-[6%] lg:top-[36%] lg:z-30 lg:rotate-[-2deg]",
  "lg:left-0 lg:top-[2%] lg:z-20 lg:rotate-[-7deg]",
  "lg:right-0 lg:top-[10%] lg:z-10 lg:rotate-[5deg]",
];

export function HeroProjects({ locale }: { locale: Locale }) {
  const d = getDictionary(locale);
  const projects = getContent()
    .projects.filter((p) => p.kind === "case" && p.status !== "archived" && p.cover)
    .sort((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 3);

  if (projects.length === 0) return null;

  return (
    <div aria-label={d.hero.projectsLabel} role="group" className="relative">
      <ul className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:block lg:h-[480px] lg:overflow-visible lg:p-0">
        {projects.map((project, i) => (
          <li
            key={project.slug}
            className={`w-[82%] max-w-[420px] shrink-0 snap-center sm:w-[60%] lg:absolute lg:w-[70%] lg:max-w-none ${placement[i]} lg:hover:z-40 lg:hover:rotate-0 lg:focus-within:z-40 lg:focus-within:rotate-0 motion-safe:transition-[rotate] motion-safe:duration-300`}
          >
            <Link
              href={projectPath(locale, project.slug)}
              className="group block overflow-hidden rounded-2xl border border-line bg-white shadow-[0_2px_4px_rgb(60_40_20/0.05),0_24px_48px_-24px_rgb(60_40_20/0.35)] motion-safe:transition-[translate,box-shadow] motion-safe:duration-300 lg:hover:shadow-[0_2px_4px_rgb(60_40_20/0.05),0_32px_60px_-24px_rgb(60_40_20/0.45)] motion-safe:lg:hover:-translate-y-2"
            >
              <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-raised">
                <Image
                  src={project.cover}
                  alt=""
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1024px) 460px, 80vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="flex items-center gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-fg">{project.title}</p>
                  <p className="truncate text-sm text-muted">{t(project.tagline, locale)}</p>
                </div>
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent-dim text-accent-ink transition-colors group-hover:bg-accent group-hover:text-white">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
