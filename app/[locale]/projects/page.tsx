import { ProjectCard } from "@/components/ProjectCard";
import { projects } from "@/content/projects";
import { isLocale, type Locale } from "@/i18n/routing";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) {
    return {};
  }
  const t = await getTranslations({ locale, namespace: "projects" });
  return { title: t("title") };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations("projects");
  const current = locale as Locale;

  return (
    <div>
      <h1 className="text-3xl font-medium tracking-tight">{t("title")}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">{t("intro")}</p>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            locale={current}
            detailLabel={t("detail")}
            imageSoonLabel={t("imageSoon")}
          />
        ))}
      </div>
    </div>
  );
}
