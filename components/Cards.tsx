"use client";

import React from "react";
import { Calendar, MapPin, ArrowLeft } from "lucide-react";
import Link from "next/link";

import { ImageWithFallback } from "./figma/ImageWithFallback";
import { SaveButton } from "./ReadingList";

export const EventCard = ({
  event,
  framed = false,
}: {
  event: any;
  framed?: boolean;
}) => (
  <article
    className={`group flex flex-col h-full ${framed ? "overflow-hidden rounded-2xl border border-border bg-white transition-colors hover:border-club-purple" : ""}`}
  >
    <Link href={`/events/${event.id}`} className={`story-image relative aspect-4/3 ${framed ? "rounded-none" : ""}`}>
      {/* Anchored to the top so portraits keep their faces when trimmed */}
      <ImageWithFallback
        src={event.image}
        alt={event.title}
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
    </Link>
    <div className={`flex flex-col grow ${framed ? "p-5" : "pt-4"}`}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm mb-2">
        {event.category && (
          <span className="font-bold text-club-purple">{event.category}</span>
        )}
        <span className="flex items-center gap-1.5 text-muted-foreground border-s border-border ps-3 first:border-0 first:ps-0">
          <Calendar size={14} className="shrink-0" />
          <span>{event.date}</span>
        </span>
      </div>
      <Link href={`/events/${event.id}`}>
        <h3 className="text-xl md:text-[1.375rem] font-bold leading-relaxed line-clamp-2">
          <span className="headline-link">{event.title}</span>
        </h3>
      </Link>
      {event.location && (
        <div className="flex items-center gap-1.5 text-muted-foreground text-sm mt-2">
          <MapPin size={14} className="shrink-0" />
          <span className="line-clamp-1">{event.location}</span>
        </div>
      )}
      <div className="mt-auto pt-5">
        <Link
          href={`/events/${event.id}`}
          className="flex items-center justify-between gap-2 rounded-lg border border-club-purple px-4 py-2.5 font-bold text-club-purple transition-colors hover:bg-club-purple hover:text-white"
        >
          <span>سجل الآن</span>
          <ArrowLeft size={18} />
        </Link>
      </div>
    </div>
  </article>
);

type NewsCardVariant =
  | "default"
  | "lead"
  | "side"
  | "row"
  | "portrait"
  | "compact"
  | "feature"
  | "wide";

const newsCardStyles: Record<
  NewsCardVariant,
  { image: string; title: string; excerpt: string }
> = {
  default: {
    image: "aspect-[16/11] rounded-none",
    title: "text-lg leading-[1.75] line-clamp-3",
    excerpt: "mt-2 line-clamp-3 text-[0.9375rem] leading-7",
  },
  // In "lead" and "side" the image grows, so neighbouring columns end level.
  lead: {
    image: "aspect-[10/7] grow mb-3",
    title: "text-[1.625rem] md:text-[2.125rem] font-extrabold leading-[1.55] md:leading-[1.5]",
    excerpt: "mt-4 line-clamp-3 text-[1.0625rem] leading-8",
  },
  side: {
    image: "aspect-[16/9] grow mb-2.5",
    title: "text-[1.0625rem] leading-7",
    excerpt: "mt-1.5 line-clamp-2 text-sm leading-6",
  },
  row: {
    image: "aspect-[5/3] w-32 sm:w-44 lg:w-36 xl:w-48 shrink-0",
    title: "text-[1.0625rem] xl:text-lg leading-7 xl:leading-8",
    excerpt: "mt-1.5 line-clamp-2 text-sm leading-6 hidden sm:[display:-webkit-box]",
  },
  portrait: {
    image: "aspect-[5/6] mb-3",
    title: "text-lg xl:text-xl font-extrabold leading-relaxed xl:leading-[1.7]",
    excerpt: "hidden",
  },
  compact: {
    image: "aspect-[4/3] mb-2.5",
    title: "text-[0.9375rem] leading-7 line-clamp-4",
    excerpt: "hidden",
  },
  feature: {
    image: "aspect-[16/10] grow mb-3",
    title: "text-2xl md:text-[1.75rem] font-extrabold leading-relaxed md:leading-[1.6]",
    excerpt: "mt-2 line-clamp-3 text-[1.0625rem] leading-8",
  },
  wide: {
    image: "aspect-[16/10] md:w-1/2 shrink-0",
    title: "text-2xl lg:text-[2rem] font-extrabold leading-relaxed lg:leading-[1.6]",
    excerpt: "mt-3 line-clamp-3 text-[1.0625rem] leading-8",
  },
};

const newsCardLayouts: Partial<Record<NewsCardVariant, string>> = {
  row: "items-start gap-4 xl:gap-6",
  wide: "flex-col md:flex-row md:items-center gap-4 md:gap-8",
};

export const NewsCard = ({
  news,
  variant = "default",
}: {
  news: any;
  variant?: NewsCardVariant;
}) => {
  // Build URL: /{categorySlug}/{id}
  const postUrl = `/${news.categorySlug || "uncategorized"}/${news.id}`;
  const styles = newsCardStyles[variant];
  const imageGrows = variant === "lead" || variant === "side" || variant === "feature";
  // The default variant is a framed card; the others sit open in a layout.
  const isCard = variant === "default";

  return (
    <article
      className={`group flex h-full ${newsCardLayouts[variant] ?? "grow flex-col"} ${isCard ? "overflow-hidden rounded-2xl border border-border bg-white transition-colors hover:border-club-purple" : ""}`}
    >
      <Link href={postUrl} className={`story-image relative ${styles.image}`}>
        <ImageWithFallback
          src={news.image}
          alt={news.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        {isCard && news.category && (
          <span className="absolute bottom-3 right-3 max-w-[85%] truncate rounded-full bg-club-blue px-3.5 py-1 text-sm font-bold text-primary">
            {news.category}
          </span>
        )}
      </Link>

      <div className={`flex min-w-0 flex-col ${imageGrows || variant === "wide" ? "" : "grow"} ${isCard ? "p-5" : ""}`}>
        <div className="flex items-start gap-2 text-sm mb-1">
          <div className="flex grow flex-wrap items-center gap-x-2.5">
            {isCard && <Calendar size={16} className="shrink-0 text-club-purple" />}
            {!isCard && news.category && (
              <Link href={postUrl} className="font-bold text-club-purple">
                {news.category}
              </Link>
            )}
            <span
              className={`text-muted-foreground ${isCard ? "" : "border-s border-border ps-2.5 leading-4 first:border-0 first:ps-0"}`}
            >
              {news.date}
            </span>
          </div>
          <SaveButton
            story={{ url: postUrl, title: news.title, image: news.image, category: news.category, date: news.date }}
          />
        </div>

        <Link href={postUrl} className="block">
          <h3 className={`font-bold ${styles.title}`}>
            <span className="headline-link">{news.title}</span>
          </h3>
        </Link>

        {variant === "lead" && (
          <div className="w-2/5 h-1 bg-primary mt-4" aria-hidden="true" />
        )}

        {news.excerpt && (
          <p className={`text-muted-foreground ${styles.excerpt}`}>{news.excerpt}</p>
        )}

        {isCard && (
          <div className="mt-auto pt-4">
            <Link
              href={postUrl}
              className="group/btn inline-flex items-center gap-2 font-bold text-club-purple hover:underline underline-offset-4"
            >
              <span>اقرأ المزيد</span>
              <ArrowLeft
                size={16}
                className="transition-transform group-hover/btn:-translate-x-1"
              />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
};

/** Photo card with the headline over the image, on a dark fade. */
export const OverlayCard = ({ news }: { news: any }) => (
  <Link
    href={`/${news.categorySlug || "uncategorized"}/${news.id}`}
    className="group story-image relative flex aspect-[4/3] items-end"
  >
    <ImageWithFallback
      src={news.image}
      alt={news.title}
      className="absolute inset-0 w-full h-full object-cover"
    />
    <span className="absolute inset-0 bg-linear-to-t from-primary via-primary/55 to-transparent" aria-hidden="true" />
    <span className="relative block p-5 text-white">
      <span className="block text-sm font-medium text-club-blue">{news.date}</span>
      <h3 className="mt-1 text-lg font-bold leading-[1.75] line-clamp-3">
        <span className="headline-link">{news.title}</span>
      </h3>
    </span>
  </Link>
);

/** Numbered sidebar list, as in the reference's "Most Read" column. */
export const MostReadItem = ({ news, rank }: { news: any; rank: number }) => {
  const postUrl = `/${news.categorySlug || "uncategorized"}/${news.id}`;

  return (
    <Link href={postUrl} className="group flex w-full items-start gap-3 lg:gap-2.5 xl:gap-3 py-4">
      <span className="khatim-badge lg:size-8 lg:text-sm xl:size-10 xl:text-lg" aria-hidden="true">
        {rank}
      </span>
      <h3 className="grow text-[0.9375rem] lg:text-sm xl:text-[0.9375rem] font-bold leading-[1.7] lg:leading-[1.65] xl:leading-[1.7]">
        <span className="headline-link">{news.title}</span>
      </h3>
      <span className="story-image w-19 h-15 lg:w-14 lg:h-12 xl:w-19 xl:h-15 shrink-0">
        <ImageWithFallback
          src={news.image}
          alt={news.title}
          className="w-full h-full object-cover"
        />
      </span>
    </Link>
  );
};
