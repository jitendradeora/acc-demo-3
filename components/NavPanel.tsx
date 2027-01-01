import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import type { NavHighlights } from "@/lib/actions/site/navHighlightsAction";

interface NavPanelProps {
  id: string;
  title: string;
  path: string;
  content: NavHighlights[string];
}

/** Drop-down under the main menu: section links and its latest stories. */
export function NavPanel({ id, title, path, content }: NavPanelProps) {
  return (
    <div id={id} className="absolute inset-x-0 top-full z-10 border-b border-border bg-white text-primary shadow-xl">
      <div className="container max-w-7xl mx-auto px-6 py-6">
        <div className="mb-5 flex items-center gap-6">
          <span className="font-headline text-xl font-extrabold">
            {title}
            <span className="section-mark" />
          </span>
          {content.links && content.links.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {content.links.map((link) => (
                <li key={link.url}>
                  <Link
                    href={link.url}
                    className="block rounded-full bg-secondary px-3.5 py-1 text-sm font-medium transition-colors hover:bg-club-purple hover:text-white"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
          <Link
            href={path}
            className="ms-auto flex shrink-0 items-center gap-1.5 font-bold text-club-purple hover:underline underline-offset-4"
          >
            عرض الكل
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul className="grid grid-cols-5 gap-5 xl:gap-6">
          {content.stories.map((story) => (
            <li key={story.url}>
              <Link href={story.url} className="group block">
                <span className="story-image aspect-[16/10]">
                  <ImageWithFallback src={story.image} alt="" className="w-full h-full object-cover object-top" />
                </span>
                <span className="mt-2.5 block text-sm text-muted-foreground">{story.date}</span>
                <span className="mt-0.5 line-clamp-2 text-[0.9375rem] font-bold leading-7">
                  <span className="headline-link">{story.title}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
