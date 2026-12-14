"use client";

import { ThemeToggle } from "@/components/ThemeToggle";
import { profile } from "@/content/profile";
import { Link, usePathname } from "@/i18n/navigation";
import { type Locale } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";

export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const nextLocale: Locale = locale === "zh-TW" ? "en" : "zh-TW";

  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-header/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link
          href="/"
          className="font-display text-lg tracking-tight text-foreground"
        >
          ✦ {profile.name[locale]}
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-3 text-sm sm:gap-5">
          <Link href="/projects" className="text-foreground/90 hover:text-accent">
            {t("projects")}
          </Link>
          <Link href="/about" className="text-foreground/90 hover:text-accent">
            {t("about")}
          </Link>
          <a
            href={profile.resume}
            className="hidden text-foreground/90 hover:text-accent sm:inline"
            download
          >
            {t("resume")}
          </a>
          <Link
            href={pathname}
            locale={nextLocale}
            hrefLang={nextLocale}
            className="text-foreground/90 hover:text-accent"
          >
            {t("switchTo")}
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
