"use client";

import { ListingFilters } from "@/components/ListingFilters";
import React, { useState } from "react";
import { motion } from "motion/react";
import { EventCard } from "@/components/Cards";
import { Filter } from "lucide-react";
import { fetchEvents, EventNode } from "@/lib/actions/site/eventsAction";
import { normalizeImageUrl } from "@/lib/utils/url";
import { SITE_ORIGIN } from "@/lib/utils/site-origin";

const ARABIC_MONTHS = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

function formatDate(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  return `${d.getUTCDate()} ${ARABIC_MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}

function formatTime(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  const h = d.getUTCHours().toString().padStart(2, "0");
  const m = d.getUTCMinutes().toString().padStart(2, "0");
  return `${h}:${m}`;
}

interface EventsPageClientProps {
  initialNodes: EventNode[];
  initialHasNextPage: boolean;
  initialEndCursor: string | null;
  pageTitle: string | null;
  pageDescription: string | null;
  canonicalUrl?: string | null;
}

export function EventsPageClient({
  initialNodes,
  initialHasNextPage,
  initialEndCursor,
  pageTitle,
  pageDescription,
  canonicalUrl,
}: EventsPageClientProps) {
  const [events, setEvents] = useState<EventNode[]>(initialNodes);
  const [hasNextPage, setHasNextPage] = useState(initialHasNextPage);
  const [endCursor, setEndCursor] = useState(initialEndCursor);
  const [loadingMore, setLoadingMore] = useState(false);
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [searchQuery, setSearchQuery] = useState("");

  // Extract categories dynamically from *all* loaded events
  const categories = [
    "الكل",
    ...Array.from(
      new Set(
        events.flatMap(
          (event) => event.categories?.nodes.map((cat) => cat.name) || [],
        ),
      ),
    ),
  ];

  const mappedEvents = events.map((event) => {
    const startDate = formatDate(event.eventOptions.eventStartDateAndTime);
    const endDate = formatDate(event.eventOptions.eventEndDateAndTime);
    const startTime = formatTime(event.eventOptions.eventStartDateAndTime);
    const endTime = formatTime(event.eventOptions.eventEndDateAndTime);
    return {
      id: event.eventId,
      title: event.title,
      date:
        startDate && endDate && startDate !== endDate
          ? `${startDate} – ${endDate}`
          : startDate,
      time:
        startTime && endTime && startTime !== endTime
          ? `${startTime} – ${endTime}`
          : startTime,
      location: event.eventOptions.eventLocation || "",
      category: event.categories?.nodes[0]?.name || "عام",
      image: normalizeImageUrl(event.featuredImage?.node.sourceUrl || ""),
      description: event.content,
    };
  });

  const filteredEvents = mappedEvents.filter((event) => {
    const matchesCategory =
      activeCategory === "الكل" || event.category === activeCategory;
    const matchesSearch = event.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleLoadMore = async () => {
    if (!hasNextPage || !endCursor || loadingMore) return;

    setLoadingMore(true);
    try {
      const data = await fetchEvents(9, endCursor);
      setEvents((prev) => [...prev, ...data.nodes]);
      setHasNextPage(data.hasNextPage);
      setEndCursor(data.endCursor);
    } catch (error) {
      console.error("Error loading more events:", error);
    } finally {
      setLoadingMore(false);
    }
  };

  const pageUrl = canonicalUrl || `${SITE_ORIGIN}/events`;

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    ...(pageTitle && { name: pageTitle }),
    ...(pageDescription && { description: pageDescription }),
    url: pageUrl,
    inLanguage: "ar",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: filteredEvents.map((event, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_ORIGIN}/events/${event.id}`,
        name: event.title,
      })),
    },
  };

  return (
    <div className="pb-16 md:pb-20">
      {/* CollectionPage JSON-LD — WebPage + BreadcrumbList rendered by <SEO> in parent */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(collectionSchema),
        }}
      />

      {(pageTitle || pageDescription) && (
        <div className="page-masthead">
          <div className="container max-w-7xl mx-auto px-4 md:px-6">
            {pageTitle && <h1>{pageTitle}</h1>}
            {pageDescription && <p>{pageDescription}</p>}
          </div>
        </div>
      )}

      <div className={`container max-w-7xl mx-auto px-4 md:px-6 ${pageTitle || pageDescription ? "" : "pt-8"}`}>
        <ListingFilters
                    options={categories.map((cat) => ({ value: cat, label: cat }))}
                    active={activeCategory}
                    onSelect={setActiveCategory}
                    search={searchQuery}
                    onSearch={setSearchQuery}
                    placeholder="ابحث عن فعالية..."
                />

                {/* Results */}
        {filteredEvents.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 xl:gap-6">
              {filteredEvents.map((event) => (
                <div key={event.id}>
                  <EventCard event={event} framed />
                </div>
              ))}
            </div>

            {hasNextPage && (
              <div className="mt-16 text-center">
                <button
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                  className="inline-flex items-center gap-2 bg-white border-2 border-club-purple text-club-purple hover:bg-club-purple hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all font-bold px-10 py-4 rounded-xl shadow-lg"
                >
                  {loadingMore
                    ? "جاري التحميل..."
                    : "تحميل المزيد من الفعاليات"}
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-border">
            <Filter
              size={48}
              className="mx-auto mb-4 text-muted-foreground/30"
            />
            <p className="text-xl text-muted-foreground">
              عذراً، لم نجد نتائج تطابق بحثك.
            </p>
            <button
              onClick={() => {
                setActiveCategory("الكل");
                setSearchQuery("");
              }}
              className="mt-4 text-club-purple font-bold hover:underline"
            >
              إعادة تعيين المرشحات
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
