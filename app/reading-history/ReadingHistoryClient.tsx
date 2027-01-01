"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { Bookmark } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { SaveButton } from "@/components/ReadingList";
import { clearList, useReadingList, type ReadingItem } from "@/lib/reading-list";

export function ReadingHistoryClient() {
  const history = useReadingList("history");
  const saved = useReadingList("saved");

  return (
    <div className="container max-w-7xl mx-auto px-4 md:px-6 pt-8 pb-16 md:pt-10 md:pb-20">
      <h1 className="sr-only">سجل القراءة</h1>
      <ReadingBlock
        title="سجل القراءة"
        description="كل ما قرأته خلال آخر 30 يوماً على هذا الجهاز."
        panel="on-purple star-tile bg-club-purple text-white"
        items={history}
        onClear={() => clearList("history")}
        emptyTitle="ابدأ القراءة ليظهر سجلك هنا"
      >
        ستجد هنا الأخبار والمقالات التي تفتحها.
      </ReadingBlock>

      <div className="star-strip my-10 md:my-14" aria-hidden="true" />

      <ReadingBlock
        title="محفوظاتي"
        description="احتفظ بما يهمك لتعود إليه متى شئت."
        panel="bg-club-blue text-primary"
        items={saved}
        onClear={() => clearList("saved")}
        emptyTitle="لم تحفظ شيئاً بعد"
      >
        اضغط على علامة <Bookmark size={18} className="inline text-club-purple" aria-label="الحفظ" /> بجانب أي خبر أو مقال لتجده هنا.
      </ReadingBlock>
    </div>
  );
}

function ReadingBlock({
  title,
  description,
  panel,
  items,
  onClear,
  emptyTitle,
  children,
}: {
  title: string;
  description: string;
  panel: string;
  items: ReadingItem[];
  onClear: () => void;
  emptyTitle: string;
  children: ReactNode;
}) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-start">
      <div className={`rounded-2xl p-8 md:p-10 lg:sticky lg:top-36 ${panel}`}>
        <h2 className="text-3xl md:text-4xl font-extrabold leading-normal">{title}</h2>
        <p className="mt-2 text-lg leading-8">{description}</p>
        {items.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="mt-6 cursor-pointer rounded-full border border-current px-5 py-2 font-bold"
          >
            مسح القائمة
          </button>
        )}
      </div>

      {items.length > 0 ? (
        <ul className="lg:col-span-2 divided-grid grid-cols-1 md:grid-cols-2 [--gap-y:2.5rem]">
          {items.map((item) => (
            <li key={item.url} className="group flex items-start gap-4">
              <Link href={item.url} className="story-image w-28 sm:w-32 aspect-4/3 shrink-0" tabIndex={-1} aria-hidden="true">
                <ImageWithFallback src={item.image} alt="" className="w-full h-full object-cover" />
              </Link>
              <div className="min-w-0 grow">
                <div className="flex items-center gap-2.5 text-sm mb-1">
                  {item.category && <span className="font-bold text-club-purple">{item.category}</span>}
                  <span className="text-muted-foreground">{item.date}</span>
                  <SaveButton story={item} className="ms-auto" />
                </div>
                <Link href={item.url}>
                  <h3 className="font-bold leading-7 line-clamp-3">
                    <span className="headline-link">{item.title}</span>
                  </h3>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="lg:col-span-2 lg:py-8">
          <h3 className="text-xl font-extrabold leading-relaxed">{emptyTitle}</h3>
          <p className="mt-1 text-lg leading-8 text-muted-foreground">{children}</p>
          <Link
            href="/news"
            className="mt-5 inline-block rounded-lg bg-club-purple px-6 py-2.5 font-bold text-white transition-colors hover:bg-primary"
          >
            تصفح الأخبار
          </Link>
        </div>
      )}
    </section>
  );
}
