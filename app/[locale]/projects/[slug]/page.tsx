import { getProject, projects } from "@/content/projects";
import { Link } from "@/i18n/navigation";
import { isLocale, routing, type Locale } from "@/i18n/routing";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, slug: project.slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) {
    return {};
  }
  return { title: project.copy[locale].title };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const project = getProject(slug);
  if (!project) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations("project");
  const current = locale as Locale;
  const copy = project.copy[current];

  return (
    <article className="max-w-3xl rounded-[1.75rem] bg-card p-6 ring-1 ring-line/80 sm:p-8">
      <Link href="/projects" className="text-sm font-medium text-accent">
        {t("back")}
      </Link>
      <p className="mt-6 text-xs tracking-wide text-muted">
        {project.year}
        <span className="px-1.5">·</span>
        {copy.role}
      </p>
      <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight">{copy.title}</h1>
      <p className="mt-4 text-base leading-7">{copy.summary}</p>

      <section className="mt-8">
        <h2 className="text-sm font-medium text-muted">{t("problem")}</h2>
        <p className="mt-2 leading-7">{copy.problem}</p>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-medium text-muted">{t("contributions")}</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
          {copy.contributions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-medium text-muted">{t("stack")}</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-full border border-line bg-card px-3 py-1 text-sm"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-sm font-medium text-muted">{t("outcome")}</h2>
        <p className="mt-2 leading-7">{copy.outcome}</p>
        {project.links.length > 0 ? (
          <div className="mt-4 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white"
                target="_blank"
                rel="noreferrer"
              >
                {link.label[current]}
              </a>
            ))}
          </div>
        ) : null}
      </section>
    </article>
  );
}
