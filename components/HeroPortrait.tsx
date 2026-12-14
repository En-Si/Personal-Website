import { profile } from "@/content/profile";
import Image from "next/image";

export function HeroPortrait({ alt }: { alt: string }) {
  return (
    <div className="relative shrink-0">
      <div className="hero-swirl" aria-hidden />
      <span
        aria-hidden
        className="pointer-events-none absolute -left-3 top-8 text-xl text-accent opacity-70 dark:opacity-100 dark:drop-shadow-[0_0_8px_rgba(232,196,122,0.8)]"
      >
        ✦
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute -right-2 top-16 text-sm text-accent opacity-60 dark:opacity-100 dark:drop-shadow-[0_0_10px_rgba(167,139,250,0.9)]"
      >
        ✦
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-16 -left-5 text-base text-accent opacity-50 dark:opacity-90 dark:drop-shadow-[0_0_8px_rgba(96,165,250,0.8)]"
      >
        ✦
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute -right-4 bottom-28 text-lg text-accent opacity-55 dark:opacity-95 dark:drop-shadow-[0_0_10px_rgba(232,196,122,0.85)]"
      >
        ✦
      </span>
      <div className="hero-arch relative h-[22rem] w-[15.5rem] overflow-hidden sm:h-[28rem] sm:w-[19.5rem] lg:h-[30rem] lg:w-[21rem]">
        <Image
          src={profile.photos.portraitDay}
          alt={alt}
          width={768}
          height={1024}
          className="h-full w-full object-cover object-[50%_18%]"
          priority
        />
      </div>
    </div>
  );
}
