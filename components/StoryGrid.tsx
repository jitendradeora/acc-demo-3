import { NewsCard } from "@/components/Cards";

/**
 * Card grid shared by the news, opinions, search, category, tag and author
 * pages: four in a row on desktop, two on tablets, one on phones.
 */
export function StoryGrid({ stories }: { stories: any[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 min-[68.75rem]:grid-cols-4 gap-5 xl:gap-6">
      {stories.map((story) => (
        <NewsCard key={story.id} news={story} />
      ))}
    </div>
  );
}
