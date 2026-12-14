import type { Project } from "@/content/projects";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import Image from "next/image";

export function ProjectCard({
  project,
  locale,
  detailLabel,
  imageSoonLabel,
}: {
  project: Project;
  locale: Locale;
  detailLabel: string;
  imageSoonLabel: string;
  index?: number;
}) {
  const copy = project.copy[locale];

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] bg-[color:var(--project-card)] p-4 shadow-[0_10px_28px_rgba(31,41,55,0.06)] ring-1 ring-[color:var(--project-divider)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_32px_var(--project-glow)] hover:ring-accent/45 dark:shadow-[0_0_24px_rgba(0,0,0,0.35)] dark:ring-accent/20">
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[color:var(--project-divider)] bg-[#10182d]">
        {project.coverImage ? (
          <Image
            src={project.coverImage}
            alt={copy.cardTitle}
            fill
            className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center text-sm text-muted">
            {imageSoonLabel}
          </div>
        )}
      </div>
      <div className="mt-4 flex flex-1 flex-col border-t border-[color:var(--project-divider)] pt-4">
        <ul className="flex flex-wrap gap-2">
          {copy.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
            >
              {tag}
            </li>
          ))}
        </ul>
        <h3 className="mt-3 font-display text-xl leading-snug tracking-tight text-foreground sm:text-[1.35rem]">
          <Link href={`/projects/${project.slug}`} className="hover:text-accent">
            {copy.cardTitle}
          </Link>
        </h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-full bg-background/40 px-2.5 py-1 text-xs text-foreground ring-1 ring-[color:var(--project-divider)]"
            >
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-3 flex-1 text-sm leading-7 text-muted">{copy.summary}</p>
        <div className="mt-5">
          <Link
            href={`/projects/${project.slug}`}
            className="text-sm font-medium text-accent hover:underline"
          >
            {detailLabel}
          </Link>
        </div>
      </div>
    </article>
  );
}
