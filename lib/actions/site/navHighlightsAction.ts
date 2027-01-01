import "server-only";

import { fetchEvents } from "@/lib/actions/site/eventsAction";
import { fetchNewsCategories, fetchNewsPosts } from "@/lib/actions/site/newsAction";
import { fetchOpinionPosts } from "@/lib/actions/site/opinionsAction";
import { normalizeImageUrl } from "@/lib/utils/url";

/** Latest stories shown in the header drop-downs, keyed by menu path. */
export interface NavHighlights {
  [path: string]: {
    stories: { title: string; url: string; image: string; date: string }[];
    links?: { title: string; url: string }[];
  };
}

const PER_MENU = 5;

const formatDate = (date?: string | null, timeZone?: string) => {
  const parsed = date ? new Date(date) : null;
  return parsed && !isNaN(parsed.getTime())
    ? parsed.toLocaleDateString("ar-AE", { year: "numeric", month: "long", day: "numeric", timeZone })
    : "";
};

export async function fetchNavHighlights(): Promise<NavHighlights> {
  const [news, categories, opinions, events] = await Promise.all([
    fetchNewsPosts(PER_MENU),
    fetchNewsCategories(),
    fetchOpinionPosts(PER_MENU),
    fetchEvents(PER_MENU),
  ]);

  return {
    "/news": {
      stories: news.posts.map((post) => ({
        title: post.title,
        url: `/${post.categories?.nodes?.[0]?.slug || "uncategorized"}/${post.databaseId}`,
        image: normalizeImageUrl(post.featuredImage?.node?.sourceUrl || ""),
        date: formatDate(post.date),
      })),
      links: categories.map(({ name, slug }) => ({ title: name, url: `/category/${slug}` })),
    },
    "/opinions": {
      stories: opinions.posts.map((post) => ({
        title: post.title,
        url: `/opinion/${post.databaseId}`,
        image: normalizeImageUrl(post.featuredImage?.node?.sourceUrl || ""),
        date: formatDate(post.date),
      })),
    },
    "/events": {
      stories: events.nodes.map((event) => ({
        title: event.title,
        url: `/events/${event.eventId}`,
        image: normalizeImageUrl(event.featuredImage?.node?.sourceUrl || ""),
        date: formatDate(event.eventOptions?.eventStartDateAndTime, "UTC"),
      })),
    },
  };
}
