"use client";

import { useEffect } from "react";
import { Bookmark } from "lucide-react";
import { addToHistory, toggleSaved, useReadingList, type ReadingItem } from "@/lib/reading-list";

/** Bookmark toggle. Icon only on cards; pass `labelled` on article pages. */
export function SaveButton({
  story,
  labelled = false,
  className = "",
}: {
  story: ReadingItem;
  labelled?: boolean;
  className?: string;
}) {
  const isSaved = useReadingList("saved").some((item) => item.url === story.url);

  return (
    <button
      type="button"
      aria-pressed={isSaved}
      aria-label={`حفظ: ${story.title}`}
      title={isSaved ? "إزالة من المحفوظات" : "حفظ للقراءة لاحقاً"}
      onClick={() => toggleSaved(story)}
      className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 transition-colors hover:text-club-purple ${labelled ? "font-bold text-club-purple" : "-m-1.5 p-1.5"} ${className}`}
    >
      <Bookmark size={18} className={isSaved ? "fill-club-purple text-club-purple" : ""} aria-hidden="true" />
      {labelled && <span>{isSaved ? "محفوظ" : "حفظ"}</span>}
    </button>
  );
}

/** Adds the open article to the visitor's reading history. Renders nothing. */
export function TrackRead({ story }: { story: ReadingItem }) {
  const { url, title, image, category, date } = story;
  useEffect(() => {
    addToHistory({ url, title, image, category, date });
  }, [url, title, image, category, date]);
  return null;
}
