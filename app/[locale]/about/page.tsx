import {
  education,
  hackathon,
  learning,
  milestones,
  otherWork,
  semesters,
  spellbook,
  storyBeyond,
  storyWho,
} from "@/content/about";
import { profile } from "@/content/profile";
import { isLocale, type Locale } from "@/i18n/routing";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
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
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("title") };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations("about");
  const current = locale as Locale;

  return (
    <div className="space-y-8">
      <header className="pt-4 text-center">
        <h1 className="font-display text-4xl tracking-tight sm:text-5xl">
          {t("title")}
        </h1>
        <p className="mt-3 text-muted">{t("subtitle")}</p>
        <p className="mt-4 inline-flex rounded-full bg-accent/12 px-3.5 py-1.5 text-sm font-medium text-accent">
          {profile.locationTag[current]}
        </p>
      </header>

      <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div className="relative mx-auto w-full max-w-xl pb-8 lg:mx-0">
          <figure className="relative z-0 w-[78%] rounded-2xl bg-white p-3 pb-4 shadow-[0_16px_40px_rgba(90,60,30,0.12)]">
            <div className="aspect-[4/5] overflow-hidden rounded-xl">
              <Image
                src={profile.photos.aboutGallery}
                alt={t("galleryAlt")}
                width={1024}
                height={1024}
                className="h-full w-[128%] max-w-none -translate-x-[18%] object-cover object-[center_28%]"
              />
            </div>
            <figcaption className="mt-3 px-1 text-center text-[11px] leading-5 text-stone-600 sm:text-xs">
              ✦ {t("photoCaption")}
            </figcaption>
          </figure>

          <figure className="absolute -right-1 top-[38%] z-10 w-[42%] rotate-2 rounded-2xl bg-white p-2.5 pb-3 shadow-[0_18px_40px_rgba(90,60,30,0.16)] sm:-right-3 sm:top-[36%] sm:w-[40%]">
            <Image
              src={profile.photos.aboutAutumn}
              alt={t("autumnAlt")}
              width={640}
              height={640}
              className="aspect-[4/5] w-full rounded-xl object-cover"
            />
            <figcaption className="mt-2 px-1 text-center text-[10px] leading-4 text-stone-600 sm:text-[11px]">
              ✦ {t("polaroid")}
            </figcaption>
          </figure>
        </div>

        <div className="space-y-5">
          <article className="rounded-[1.6rem] bg-card p-6 ring-1 ring-line/80 backdrop-blur-sm">
            <h2 className="font-display text-2xl text-foreground">{t("who")}</h2>
            <p className="mt-4 text-sm leading-8 text-muted">{storyWho[current]}</p>
          </article>
          <article className="rounded-[1.6rem] bg-card p-6 ring-1 ring-line/80 backdrop-blur-sm">
            <h2 className="font-display text-2xl text-foreground">{t("beyond")}</h2>
            <p className="mt-4 text-sm leading-8 text-muted">{storyBeyond[current]}</p>
          </article>
        </div>
      </section>

      <section className="grid gap-3 pt-4 sm:grid-cols-3">
        {milestones.map((item) => (
          <article
            key={item.label.en}
            className="rounded-[1.4rem] bg-card px-4 py-4 text-center ring-1 ring-line/80"
          >
            <p className="text-xs font-medium text-accent">{item.years}</p>
            <p className="mt-1 text-sm text-foreground">{item.label[current]}</p>
          </article>
        ))}
      </section>

      <section className="rounded-[1.6rem] bg-card p-6 ring-1 ring-line/80">
        <h2 className="font-display text-2xl font-semibold">{t("spellbook")}</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {spellbook.map((item) => (
            <article key={item.title.en} className="rounded-2xl bg-background/40 p-4 ring-1 ring-line/60">
              <h3 className="font-medium text-foreground">{item.title[current]}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.body[current]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-[1.6rem] bg-card p-6 ring-1 ring-line/80">
        <h2 className="font-display text-2xl font-semibold">{t("education")}</h2>
        <div className="mt-4">
          <p className="font-medium">{education.school}</p>
          <p className="mt-1">{education.program}</p>
          <p className="mt-1 text-sm text-muted">{education.credential}</p>
          <p className="mt-3 text-sm leading-6">{education.dates[current]}</p>
          <p className="mt-2 text-sm leading-6 text-muted">{education.note[current]}</p>
        </div>
      </section>

      <section className="rounded-[1.6rem] bg-card p-6 ring-1 ring-line/80">
        <h2 className="font-display text-2xl font-semibold">{t("courses")}</h2>
        <ol className="mt-4 space-y-6">
          {semesters.map((semester) => (
            <li key={semester.term.en}>
              <p className="text-sm font-medium">{semester.term[current]}</p>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-6 text-muted">
                {semester.courses.map((course) => (
                  <li key={course}>{course}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="rounded-[1.6rem] bg-card p-6 ring-1 ring-line/80">
        <h2 className="font-display text-2xl font-semibold">{t("other")}</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6">
          {otherWork[current].map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="rounded-[1.6rem] bg-card p-6 ring-1 ring-line/80">
        <h2 className="font-display text-2xl font-semibold">{t("hackathon")}</h2>
        <p className="mt-4 text-sm leading-7">{hackathon.body[current]}</p>
        <a
          href={hackathon.href}
          className="mt-3 inline-block text-sm font-medium text-accent underline"
          target="_blank"
          rel="noreferrer"
        >
          {t("watch")}
        </a>
      </section>

      <section className="rounded-[1.6rem] bg-card p-6 ring-1 ring-line/80">
        <h2 className="font-display text-2xl font-semibold">{t("learning")}</h2>
        <p className="mt-3 text-sm leading-6 text-muted">{t("learningNote")}</p>
        <ul className="mt-4 space-y-3">
          {learning.map((item) => (
            <li key={item.title}>
              <p className="text-sm font-medium">{item.title}</p>
              <p className="text-sm text-muted">{item.date[current]}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
