"use client";

import type { Locale } from "@/i18n/routing";
import { useEffect, useMemo, useRef, useState } from "react";

type Semester = {
  term: Record<Locale, string>;
  courses: string[];
};

export function SemesterCarousel({
  semesters,
  locale,
}: {
  semesters: Semester[];
  locale: Locale;
}) {
  const items = useMemo(() => [...semesters].reverse(), [semesters]);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [perPage, setPerPage] = useState(2);

  const pageCount = useMemo(
    () => Math.max(1, Math.ceil(items.length / perPage)),
    [items.length, perPage],
  );

  useEffect(() => {
    function updatePerPage() {
      setPerPage(window.matchMedia("(min-width: 640px)").matches ? 2 : 1);
    }
    updatePerPage();
    window.addEventListener("resize", updatePerPage);
    return () => window.removeEventListener("resize", updatePerPage);
  }, []);

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) return;

    function onScroll() {
      if (!node) return;
      const maxScroll = node.scrollWidth - node.clientWidth;
      if (maxScroll <= 0) {
        setPage(0);
        return;
      }
      const next = Math.round((node.scrollLeft / maxScroll) * (pageCount - 1));
      setPage(Math.min(pageCount - 1, Math.max(0, next)));
    }

    onScroll();
    node.addEventListener("scroll", onScroll, { passive: true });
    return () => node.removeEventListener("scroll", onScroll);
  }, [pageCount]);

  function goToPage(index: number) {
    const node = scrollerRef.current;
    if (!node) return;
    const maxScroll = node.scrollWidth - node.clientWidth;
    const target =
      pageCount <= 1 ? 0 : (maxScroll * index) / Math.max(1, pageCount - 1);
    node.scrollTo({ left: target, behavior: "smooth" });
  }

  return (
    <div className="relative mt-6">
      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((semester, index) => (
          <article
            key={semester.term.en}
            className="flex w-[min(100%,22rem)] shrink-0 snap-start flex-col rounded-[1.4rem] bg-background/50 p-5 ring-1 ring-line/70 sm:w-[calc(50%-0.625rem)]"
          >
            <p className="text-xs font-medium text-accent">
              {locale === "zh-TW" ? `第 ${items.length - index} 學期` : `Semester ${items.length - index}`}
            </p>
            <h3 className="mt-1 font-display text-xl text-foreground">
              {semester.term[locale]}
            </h3>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-muted">
              {semester.courses.map((course) => (
                <li key={course} className="border-t border-line/50 pt-2 first:border-t-0 first:pt-0">
                  {course}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div
        className="mt-5 flex items-center justify-center gap-2.5"
        role="tablist"
        aria-label="Semesters"
      >
        {Array.from({ length: pageCount }, (_, index) => {
          const active = index === page;
          return (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`${index + 1} / ${pageCount}`}
              onClick={() => goToPage(index)}
              className={
                active
                  ? "h-2.5 w-6 rounded-full bg-accent transition-all"
                  : "h-2.5 w-2.5 rounded-full bg-accent/30 transition-all hover:bg-accent/55"
              }
            />
          );
        })}
      </div>
    </div>
  );
}
