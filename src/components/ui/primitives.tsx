import type { ProjectStatus } from "@/content";
import { TechIcon } from "@/lib/tech-icons";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

/** Cabeçalho de painel: título em sans, número discreto e meta à direita. */
export function PanelHeader({
  index,
  title,
  meta,
  id,
}: {
  index?: string;
  title: string;
  meta?: React.ReactNode;
  id?: string;
}) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 px-5 pt-5 sm:px-7 sm:pt-7">
      {index && <span className="text-sm font-semibold text-accent-ink tabular">{index}</span>}
      <h2 id={id} className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">
        {title}
      </h2>
      {meta && <span className="ml-auto text-sm text-muted">{meta}</span>}
    </div>
  );
}

export function Panel({
  index,
  title,
  meta,
  id,
  className = "",
  bodyClassName = "p-5 sm:p-7",
  children,
}: {
  index?: string;
  title: string;
  meta?: React.ReactNode;
  id?: string;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={`panel ${className}`}>
      <PanelHeader index={index} title={title} meta={meta} id={id ? `${id}-title` : undefined} />
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

const ledColor: Record<ProjectStatus | "ok", string> = {
  ok: "bg-mint",
  production: "bg-accent",
  side: "bg-amber",
  archived: "bg-subtle",
};

/** Ponto de status, estático. */
export function Led({ status = "ok" }: { status?: ProjectStatus | "ok"; live?: boolean }) {
  return <span aria-hidden className={`inline-block size-1.5 shrink-0 rounded-full ${ledColor[status]}`} />;
}

const badgeColor: Record<ProjectStatus, string> = {
  production: "bg-accent-dim text-accent-ink",
  side: "bg-amber-dim text-amber",
  archived: "bg-raised text-muted",
};

export function StatusBadge({ status, label }: { status: ProjectStatus; label: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${badgeColor[status]}`}>
      <Led status={status} />
      {label}
    </span>
  );
}

export function Tag({ children, icon }: { children: React.ReactNode; icon?: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-raised/70 px-2.5 py-1 text-xs text-muted">
      {icon && <TechIcon name={icon} className="size-3.5" />}
      {children}
    </span>
  );
}

export function TagList({ items, className = "" }: { items: string[]; className?: string }) {
  if (items.length === 0) return null;
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((item) => (
        <li key={item}>
          <Tag icon={item}>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}

/** Stack resumida: Next.js · NestJS · PostgreSQL */
export function Pipeline({ items, max = 4 }: { items: string[]; max?: number }) {
  const shown = items.slice(0, max);
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
      {shown.map((item) => (
        <span key={item} className="inline-flex items-center gap-1.5">
          <TechIcon name={item} className="size-3.5" />
          {item}
        </span>
      ))}
      {items.length > max && <span className="text-subtle">+{items.length - max}</span>}
    </span>
  );
}

/** Bloco de número: valor grande + legenda. */
export function Readout({
  value,
  label,
  accent = false,
  size = "md",
}: {
  value: string;
  label: string;
  accent?: boolean;
  size?: "md" | "lg";
}) {
  return (
    <div className="flex flex-col-reverse gap-1.5">
      <dt className="text-sm text-muted">{label}</dt>
      <dd
        className={`tabular font-semibold leading-none tracking-tight ${accent ? "text-accent-ink" : "text-fg"} ${size === "lg" ? "text-4xl sm:text-5xl" : "text-2xl sm:text-3xl"}`}
      >
        {value}
      </dd>
    </div>
  );
}

export const buttonPrimary =
  "inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-[0_6px_16px_-8px_rgb(242_100_61/0.7)] transition-[background-color,transform] hover:-translate-y-px hover:bg-accent-ink";

export const buttonSecondary =
  "inline-flex items-center gap-2 rounded-full border border-line-strong bg-white px-5 py-2.5 text-sm font-medium text-fg transition-[border-color,color,transform] hover:-translate-y-px hover:border-accent hover:text-accent-ink";
