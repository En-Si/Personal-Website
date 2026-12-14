import { HeroPortrait } from "@/components/HeroPortrait";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { Link } from "@/i18n/navigation";
import { isLocale, type Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations("home");
  const current = locale as Locale;

  return (
    <div className="space-y-16">
      <section className="relative flex flex-col items-center gap-10 pt-4 sm:flex-row sm:items-end sm:gap-10 sm:pt-8 lg:gap-14">
        <svg
          className="constellation -right-2 top-2 hidden h-44 w-44 text-accent md:block"
          viewBox="0 0 180 180"
          fill="none"
          aria-hidden
        >
          <path d="M18 130 L78 36 L118 78 L162 24" stroke="currentColor" strokeWidth="0.9" />
          <circle cx="18" cy="130" r="2.5" fill="currentColor" />
          <circle cx="78" cy="36" r="3.2" fill="currentColor" />
          <circle cx="118" cy="78" r="2.2" fill="currentColor" />
          <circle cx="162" cy="24" r="2.8" fill="currentColor" />
        </svg>
        <svg
          className="constellation bottom-8 left-[42%] hidden h-28 w-28 text-accent lg:block"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden
        >
          <path d="M10 90 L40 30 L70 55 L100 18" stroke="currentColor" strokeWidth="0.8" />
          <circle cx="10" cy="90" r="2" fill="currentColor" />
          <circle cx="40" cy="30" r="2.4" fill="currentColor" />
          <circle cx="70" cy="55" r="1.8" fill="currentColor" />
          <circle cx="100" cy="18" r="2.2" fill="currentColor" />
        </svg>

        <HeroPortrait alt={t("portraitAlt")} />

        <div className="min-w-0 flex-1 pb-2 text-center sm:pb-8 sm:text-left">
          <p className="inline-flex rounded-full bg-accent/12 px-3.5 py-1.5 text-sm font-medium text-accent">
            {profile.locationTag[current]}
          </p>
          <h1 className="mt-4 font-display text-[2.15rem] leading-[1.25] text-foreground sm:text-5xl md:text-[3.15rem]">
            {profile.greeting[current]}
          </h1>
          <p className="mt-3 font-english text-xl italic text-accent sm:text-2xl">
            {profile.tagline[current]}
          </p>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-muted sm:mx-0">
            {profile.summary[current]}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-[color:var(--accent-ink)] shadow-[0_10px_24px_var(--glow)]"
            >
              ✦ {t("explore")}
            </Link>
            <a
              href={profile.resume}
              className="inline-flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-sm font-medium text-foreground ring-1 ring-line/80"
              download
            >
              ↓ {t("resume")}
            </a>
            <a
              href={profile.github}
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-muted hover:text-accent"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm text-muted hover:text-accent"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <section>
        <h2 className="font-display text-3xl tracking-tight text-foreground">
          {t("selected")}
        </h2>
        <p className="mt-2 text-sm text-muted">{t("selectedNote")}</p>
        <ProjectCarousel
          projects={projects}
          locale={current}
          detailLabel={t("detail")}
          imageSoonLabel={t("imageSoon")}
          prevLabel={t("prev")}
          nextLabel={t("next")}
        />
      </section>
    </div>
  );
}
