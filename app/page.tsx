import { Fragment } from "react";
import Link from "next/link";
import type { Metadata } from "next";

export const revalidate = 3600;

import { ArrowLeft } from "lucide-react";
import { SectionTitle } from "@/components/SectionTitle";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { EventCard, MostReadItem, NewsCard, OverlayCard } from "@/components/Cards";
import { VideoModal } from "@/components/HomeClient";
import { getMetadataImages, stripHtml, SITE_ORIGIN } from "@/lib/utils/seo";
import { normalizeImageUrl } from "@/lib/utils/url";
import {
  fetchHomePageData,
  type HeroSection,
  type MissionVisionSection,
  type EventsSection,
  type AboutSection,
  type NewsSection,
  type PostNode,
  type HomePageSection,
} from "@/lib/actions/site/homePageAction";
import { fetchOpinionPosts, type OpinionPost } from "@/lib/actions/site/opinionsAction";
import {
  fetchFeaturedPosts,
  fetchNewsCategories,
  fetchNewsPosts,
  type NewsCategory,
  type NewsPost,
} from "@/lib/actions/site/newsAction";
import { MOST_READ } from "@/lib/data/mostRead";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchHomePageData();
  const seo = data?.seoOptions;

  // Use the hero image as the featured image fallback for OG/Twitter
  const heroSection = data?.sections?.find(
    (s) => s.fieldGroupName === "HomePageBuilderHomePageBuilderHeroSectionLayout"
  ) as HeroSection | undefined;
  const featuredImageUrl = heroSection?.heroImage?.node?.sourceUrl;

  const canonicalUrl = seo?.canonicalUrl || `${SITE_ORIGIN}/`;
  const images = await getMetadataImages(undefined, featuredImageUrl);

  const title = seo?.seoTitle || undefined;
  const description = stripHtml(seo?.metaDescription) || undefined;

  return {
    title,
    description,
    keywords: seo?.focusKeyword || undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "النادي الثقافي العربي",
      type: "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((img) => img.url),
    },
  };
}


/* The hero stays editable in WordPress and still supplies the social-sharing
   image above; set this to true to show it on the page again. */
const SHOW_HERO: boolean = false;

/* ─── Section Renderers ───────────────────────────────────── */

function ViewAllLink({ button }: { button: { title: string; url: string; target: string } }) {
  return (
    <Link
      href={button.url}
      target={button.target || undefined}
      className="hidden md:flex items-center gap-1.5 shrink-0 text-club-purple font-bold hover:underline underline-offset-4"
    >
      {button.title}
      <ArrowLeft size={18} />
    </Link>
  );
}

function ViewAllButton({ button }: { button: { title: string; url: string; target: string } }) {
  return (
    <div className="mt-8 md:hidden">
      <Link
        href={button.url}
        target={button.target || undefined}
        className="block w-full rounded-lg bg-club-purple px-8 py-3 text-center font-bold text-white"
      >
        {button.title}
      </Link>
    </div>
  );
}

function HeroSectionBlock({ hero }: { hero: HeroSection }) {
  const hasTitle = Boolean(hero.heroContentTitle);

  return (
    <section
      className="bg-cover bg-center"
      style={
        hero.sectionBackgroundImage?.node?.sourceUrl
          ? {
              backgroundImage: `linear-gradient(rgb(255 255 255 / 0.92), rgb(255 255 255 / 0.92)), url(${normalizeImageUrl(hero.sectionBackgroundImage.node.sourceUrl)})`,
            }
          : undefined
      }
    >
      <div className="container max-w-7xl mx-auto px-4 md:px-6 pt-8 md:pt-10 pb-12 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Content Side */}
          <div className="order-2 lg:order-none lg:col-span-5 flex flex-col">
            {hero.heroContentTag && (
              <span className="mb-3 font-bold text-club-purple">
                {hero.heroContentTag}
              </span>
            )}

            {hero.heroContentTitle && (
              <h1 className="text-4xl md:text-5xl font-extrabold leading-snug md:leading-snug text-primary">
                {hero.heroContentTitle}
              </h1>
            )}

            {hero.heroContentDescription && (
              <p
                className={
                  hasTitle
                    ? "mt-4 text-lg leading-9 text-muted-foreground"
                    : "font-headline text-pretty text-[1.375rem] md:text-[1.75rem] font-bold leading-[1.8] md:leading-[1.75] text-primary"
                }
              >
                {hero.heroContentDescription}
              </p>
            )}

            <div className="w-2/5 h-1 bg-primary mt-6 mb-auto" aria-hidden="true" />

            <div className="mt-6 divide-y divide-border">
              {hero.heroContentButtoon && (
                <Link
                  href={hero.heroContentButtoon.url}
                  target={hero.heroContentButtoon.target || undefined}
                  className="group flex items-center gap-4 py-4"
                >
                  <span className="order-first w-12 h-12 shrink-0 rounded-lg bg-club-purple text-white flex items-center justify-center transition-colors group-hover:bg-primary">
                    <ArrowLeft size={20} />
                  </span>
                  <span className="font-headline text-lg font-bold leading-relaxed text-primary">
                    <span className="headline-link">{hero.heroContentButtoon.title}</span>
                  </span>
                </Link>
              )}

              {hero.heroVideoLink && hero.heroVideoButtonLabel && (
                <div className="py-4 lg:pb-0">
                  <VideoModal
                    videoLink={hero.heroVideoLink}
                    videoLabel={hero.heroVideoButtonLabel}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Image Side */}
          {hero.heroImage?.node?.sourceUrl && (
            <div className="lg:col-span-7">
              <div className="story-image relative aspect-4/3 lg:aspect-[7/5]">
                <ImageWithFallback
                  src={normalizeImageUrl(hero.heroImage.node.sourceUrl)}
                  alt={hero.heroImage.node.altText || "ثقافة الشارقة"}
                  className="w-full h-full object-cover object-[center_72%]"
                />
                {(hero.heroImageTag || hero.heroImageTitle) && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary to-transparent p-6 pt-20">
                    {hero.heroImageTag && (
                      <span className="mb-2 inline-block rounded-lg bg-club-blue px-3 py-1 text-sm font-bold text-primary">
                        {hero.heroImageTag}
                      </span>
                    )}
                    {hero.heroImageTitle && (
                      <h4 className="text-2xl font-bold leading-normal text-white">
                        {hero.heroImageTitle}
                      </h4>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function MissionVisionBlock({ data }: { data: MissionVisionSection }) {
  return (
    <section className="container max-w-7xl mx-auto px-4 md:px-6 pb-14 md:pb-18">
      <div className="rounded-lg border-2 border-primary p-5 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Image */}
          {data.imageMissionVision?.node?.sourceUrl && (
            <div className="lg:col-span-5">
              <div className="story-image aspect-3/2">
                <ImageWithFallback
                  src={normalizeImageUrl(data.imageMissionVision.node.sourceUrl)}
                  alt={
                    data.imageMissionVision.node.altText || "رسالة النادي"
                  }
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          {/* Content */}
          <div className="lg:col-span-7">
            {data.heading && (
              <div className="[&>div]:mb-3">
                <SectionTitle title={data.heading} />
              </div>
            )}
            {data.description && (
              <p className="text-lg md:text-[1.375rem] leading-9 md:leading-[1.9] text-primary">
                {data.description}
              </p>
            )}
          </div>
        </div>

        {data.lists && data.lists.length > 0 && (
          <ul className="mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 border-t border-border">
            {data.lists.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-3 border-b border-border py-5 last:border-b-0 lg:border-b-0 lg:pb-0"
              >
                <span className="khatim mt-1.5 text-3xl bg-club-blue" />
                <span className="font-bold leading-8 text-primary">
                  {item.addList}
                </span>
              </li>
            ))}
          </ul>
        )}

        {data.button && (
          <Link
            href={data.button.url}
            target={data.button.target || undefined}
            className="mt-4 md:mt-7 inline-flex items-center gap-2 rounded-lg bg-club-purple px-6 py-2.5 font-bold text-white transition-colors hover:bg-primary"
          >
            <span>{data.button.title}</span>
            <ArrowLeft size={18} />
          </Link>
        )}
      </div>
    </section>
  );
}

function EventsBlock({ data }: { data: EventsSection }) {
  return (
    <section className="container max-w-7xl mx-auto px-4 md:px-6 pb-14 md:pb-18">
      <div className="flex justify-between items-baseline gap-6 mb-6">
        {data.sectionTitle && (
          <div className="[&>div]:mb-0">
            <SectionTitle title={data.sectionTitle} />
          </div>
        )}
        {data.viewAllButton && <ViewAllLink button={data.viewAllButton} />}
      </div>

      {data.selectEvents?.nodes &&
        data.selectEvents.nodes.length > 0 && (
          <div className="divided-grid grid-cols-1 md:grid-cols-3">
            {data.selectEvents.nodes.map((event) => (
              <div key={event.eventId}>
              <EventCard
                                event={{
                  id: event.eventId,
                  title: event.title,
                  image: normalizeImageUrl(event.featuredImage?.node?.sourceUrl || ""),
                  date: (() => {
                    const iso = event.eventOptions?.eventStartDateAndTime;
                    if (!iso) return "";
                    const d = new Date(iso);
                    if (isNaN(d.getTime())) return "";
                    const months = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
                    return `${d.getUTCDate()} ${months[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
                  })(),
                  location: event.eventOptions?.eventLocation || "",
                  category: event.categories?.nodes?.[0]?.name || "",
                }}
              />
              </div>
            ))}
          </div>
        )}

      {data.viewAllButton && <ViewAllButton button={data.viewAllButton} />}
    </section>
  );
}

function AboutBlock({ data }: { data: AboutSection }) {
  return (
    <section className="on-purple relative overflow-hidden bg-primary text-white py-14 md:py-18 mb-14 md:mb-18">
      {data.sectionBackgroundImage?.node?.sourceUrl && (
        <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
          <ImageWithFallback
            src={normalizeImageUrl(data.sectionBackgroundImage.node.sourceUrl)}
            alt={data.sectionBackgroundImage.node.altText || "Pattern"}
            className="w-[800px]"
          />
        </div>
      )}
      <div className="container max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl">
          {data.heading && (
            <h2 className="text-3xl md:text-4xl font-extrabold leading-normal">
              {data.heading}
            </h2>
          )}
          {data.description && (
            <p className="mt-4 text-lg leading-9 text-white/85">
              {data.description}
            </p>
          )}
        </div>

        {data.blocks && data.blocks.length > 0 && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.blocks.map((block, idx) => (
              <div key={idx} className="border-t-4 border-club-blue pt-5">
                {block.blockTitle && (
                  <h4 className="text-xl font-bold leading-relaxed mb-2">
                    {block.blockTitle}
                  </h4>
                )}
                {block.blockDescription && (
                  <p className="leading-8 text-white/80">
                    {block.blockDescription}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

type StorySource = {
  title: string;
  date: string;
  excerpt: string;
  categories: { nodes: { name: string; slug: string }[] } | null;
  featuredImage: { node: { sourceUrl: string } | null } | null;
};

function toStory(id: number, post: StorySource) {
  return {
    id,
    title: post.title,
    image: normalizeImageUrl(post.featuredImage?.node?.sourceUrl || ""),
    category: post.categories?.nodes?.[0]?.name || "",
    categorySlug: post.categories?.nodes?.[0]?.slug || "uncategorized",
    date: post.date
      ? new Date(post.date).toLocaleDateString("ar-AE", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
      : "",
    excerpt:
      post.excerpt
        ?.replace(/<[^>]*>/g, "")
        .replace(/\s*\[&hellip;\]/g, "…")
        .replace(/&nbsp;/g, " ") || "",
  };
}

function NewsBlock({ data, posts }: { data: NewsSection; posts: PostNode[] }) {
  if (posts.length === 0) return null;

  // Front page: the newest story leads in the centre with two stories under
  // it, three more run down the right, and Most Read fills the left column.
  const [lead, ...rest] = posts.map((post) => toStory(post.postId, post));
  const underLead = rest.slice(0, 2);
  const side = rest.slice(2);

  return (
    <section className="container max-w-7xl mx-auto px-4 md:px-6 pt-7 pb-14 md:pb-18">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)] gap-x-8 xl:gap-x-10 gap-y-12">
        <div className="flex flex-col">
          <div className="flex justify-between items-baseline gap-6 mb-5">
            {data.sectionHeading && (
              <div className="[&>div]:mb-0">
                <SectionTitle title={data.sectionHeading} />
              </div>
            )}
            {data.viewAllButton && <ViewAllLink button={data.viewAllButton} />}
          </div>

          <div className="grow grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-8 xl:gap-10">
            <div className="lg:order-2 flex flex-col">
              <div className="grow flex flex-col">
                <NewsCard news={lead} variant="lead" />
              </div>
              {underLead.map((item) => (
                <div key={item.id} className="mt-5 border-t border-border pt-5">
                  <NewsCard news={item} variant="row" />
                </div>
              ))}
            </div>

            {side.length > 0 && (
              <div className="lg:order-1 grid grid-cols-1 sm:grid-cols-3 lg:flex lg:flex-col gap-6 lg:gap-0 lg:divide-y lg:divide-border border-t border-border pt-8 lg:border-t-0 lg:pt-0">
                {side.map((item) => (
                  <div key={item.id} className="flex flex-col lg:grow lg:py-5 lg:first:pt-0 lg:last:pb-0">
                    <NewsCard news={item} variant="side" />
                  </div>
                ))}
              </div>
            )}
          </div>

          {data.viewAllButton && <ViewAllButton button={data.viewAllButton} />}
        </div>

        {MOST_READ.length > 0 && (
          <aside className="flex flex-col">
            <div className="[&>div]:mb-5">
              <SectionTitle title="الأكثر قراءة" />
            </div>
            {/* The rows share the leftover height, so the list ends level with
                the stories beside it. */}
            <ol className="grow grid grid-cols-1 sm:grid-cols-2 gap-x-8 lg:flex lg:flex-col">
              {MOST_READ.map((story, i) => (
                <li
                  key={story.id}
                  className="flex border-b border-border lg:last:border-b-0 lg:grow lg:items-center lg:first:items-start lg:first:[&>a]:pt-0 lg:last:items-end lg:last:[&>a]:pb-0"
                >
                  <MostReadItem news={story} rank={i + 1} />
                </li>
              ))}
            </ol>
          </aside>
        )}
      </div>
    </section>
  );
}

type Story = ReturnType<typeof toStory>;

const newsToStory = (post: NewsPost) => toStory(post.databaseId, post);

const opinionToStory = (post: OpinionPost): Story => ({
  ...toStory(post.databaseId, { ...post, categories: post.opinioncategories ?? null }),
  categorySlug: "opinion",
});

/* Featured: four tall cards over a row of six small ones. */
function FeaturedBlock({ stories }: { stories: Story[] }) {
  if (stories.length === 0) return null;

  return (
    <section className="container max-w-7xl mx-auto px-4 md:px-6 pb-10 md:pb-12">
      <SectionTitle title="قصص مميزة" />
      <div className="divided-grid grid-cols-2 lg:grid-cols-4 max-lg:[--gap-x:1.5rem]">
        {stories.slice(0, 4).map((story) => (
          <div key={story.id}>
            <NewsCard news={story} variant="portrait" />
          </div>
        ))}
      </div>
      {stories.length > 4 && (
        <div className="mt-8 border-t border-border pt-8">
          <div className="divided-grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 [--gap-x:1.5rem] [--gap-y:2rem]">
            {stories.slice(4, 10).map((story) => (
              <div key={story.id}>
                <NewsCard news={story} variant="compact" />
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function QuickLinks({ categories }: { categories: NewsCategory[] }) {
  if (categories.length === 0) return null;

  return (
    <nav aria-label="روابط سريعة" className="container max-w-7xl mx-auto px-4 md:px-6 pb-10 md:pb-12">
      <ul className="flex flex-wrap items-center gap-2.5">
        <li className="me-2 font-bold text-club-purple">روابط سريعة:</li>
        {categories.map((category) => (
          <li key={category.databaseId}>
            <Link
              href={`/category/${category.slug}`}
              className="block rounded-lg bg-secondary px-4 py-1.5 font-medium transition-colors hover:bg-club-purple hover:text-white"
            >
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* Articles: a framed panel with one wide story over three photo cards. */
function OpinionsBlock({ stories }: { stories: Story[] }) {
  if (stories.length === 0) return null;
  const [lead, ...rest] = stories;

  return (
    <section className="container max-w-7xl mx-auto px-4 md:px-6 pb-14 md:pb-18">
      <div className="rounded-lg border-2 border-primary p-5 md:p-8">
        <div className="flex justify-between items-baseline gap-6 mb-6 [&>div]:mb-0">
          <SectionTitle title="المقالات" />
          <ViewAllLink button={{ title: "عرض الكل", url: "/opinions", target: "" }} />
        </div>
        <NewsCard news={lead} variant="wide" />
        {rest.length > 0 && (
          <div className="mt-6 md:mt-8 border-t border-border pt-6 md:pt-8 grid grid-cols-1 md:grid-cols-3 gap-5 xl:gap-6">
            {rest.map((story) => (
              <OverlayCard key={story.id} news={story} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/* What to read: one large article beside a two-by-two grid. */
function WhatToReadBlock({ stories }: { stories: Story[] }) {
  if (stories.length === 0) return null;
  const [lead, ...rest] = stories;

  return (
    <section className="container max-w-7xl mx-auto px-4 md:px-6 pb-14 md:pb-18">
      <SectionTitle title="ماذا تقرأ؟" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-8">
        <div className="flex flex-col">
          <NewsCard news={lead} variant="feature" />
        </div>
        <div className="divided-grid grid-cols-2 [--gap-x:2rem] [--gap-y:2.5rem]">
          {rest.map((story) => (
            <div key={story.id}>
              <NewsCard news={story} variant="compact" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* More news: a compact two-column list. */
function MoreNewsBlock({ stories }: { stories: Story[] }) {
  if (stories.length === 0) return null;
  const button = { title: "عرض الكل", url: "/news", target: "" };

  return (
    <section className="container max-w-7xl mx-auto px-4 md:px-6 pb-14 md:pb-18">
      <div className="flex justify-between items-baseline gap-6 mb-6 [&>div]:mb-0">
        <SectionTitle title="المزيد من الأخبار" />
        <ViewAllLink button={button} />
      </div>
      <div className="divided-grid grid-cols-1 lg:grid-cols-2 [--gap-x:4rem] [--gap-y:2.5rem]">
        {stories.map((story) => (
          <div key={story.id}>
            <NewsCard news={{ ...story, excerpt: "" }} variant="row" />
          </div>
        ))}
      </div>
      <ViewAllButton button={button} />
    </section>
  );
}

/* ─── Section Router ──────────────────────────────────────── */
// Maps each fieldGroupName to its renderer. The front page opens with the
// news grid, then events; everything else keeps its WordPress order.

const LEADING_SECTIONS: string[] = [
  "HomePageBuilderHomePageBuilderNewsSectionLayout",
  "HomePageBuilderHomePageBuilderEventsLayout",
];

function frontPageOrder(sections: HomePageSection[]): HomePageSection[] {
  const rank = (section: HomePageSection) => {
    const index = LEADING_SECTIONS.indexOf(section.fieldGroupName);
    return index === -1 ? LEADING_SECTIONS.length : index;
  };
  return [...sections].sort((a, b) => rank(a) - rank(b));
}

function renderSection(section: HomePageSection, index: number, posts: PostNode[]) {
  switch (section.fieldGroupName) {
    case "HomePageBuilderHomePageBuilderHeroSectionLayout":
      if (!SHOW_HERO) return null;
      return <HeroSectionBlock key={index} hero={section as HeroSection} />;

    case "HomePageBuilderHomePageBuilderMissionVisionSectionLayout":
      return <MissionVisionBlock key={index} data={section as MissionVisionSection} />;

    case "HomePageBuilderHomePageBuilderEventsLayout":
      return <EventsBlock key={index} data={section as EventsSection} />;

    case "HomePageBuilderHomePageBuilderAboutSectionLayout":
      return <AboutBlock key={index} data={section as AboutSection} />;

    case "HomePageBuilderHomePageBuilderNewsSectionLayout":
      return <NewsBlock key={index} data={section as NewsSection} posts={posts} />;

    default:
      return null;
  }
}

/* ─── Page Component ──────────────────────────────────────── */

export default async function Home() {
  const [data, opinions, news, sticky, categories] = await Promise.all([
    fetchHomePageData(),
    fetchOpinionPosts(9),
    fetchNewsPosts(40),
    fetchFeaturedPosts(),
    fetchNewsCategories(),
  ]);

  const sections = data?.sections ?? [];
  const posts = data?.posts ?? [];
  const seo = data?.seoOptions;

  // No story appears twice on the page. Featured takes the posts marked
  // "Stick to the top" in WordPress first, then the newest ones left.
  const used = new Set([...posts.map((p) => p.postId), ...MOST_READ.map((s) => s.id)]);
  const takeNews = (pool: NewsPost[], count: number) => {
    const picked = pool.filter((p) => !used.has(p.databaseId)).slice(0, count);
    picked.forEach((p) => used.add(p.databaseId));
    return picked;
  };
  const pinned = takeNews(sticky, 10);
  const featured = [...pinned, ...takeNews(news.posts, 10 - pinned.length)].map(newsToStory);
  const moreNews = takeNews(news.posts, 10).map(newsToStory);
  const articles = opinions.posts.map(opinionToStory);

  const homeUrl = seo?.canonicalUrl || `${SITE_ORIGIN}/`;

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${homeUrl}#webpage`,
    ...(seo?.seoTitle && { "name": seo.seoTitle }),
    ...(seo?.metaDescription && { "description": seo.metaDescription }),
    "url": homeUrl,
    "inLanguage": "ar",
    "isPartOf": { "@id": "https://shjarabclub.ae/#website" },
    "about": { "@id": "https://shjarabclub.ae/#organization" },
    "breadcrumb": { "@id": `${homeUrl}#breadcrumb` },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "@id": `${homeUrl}#breadcrumb`,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "الرئيسية",
        "item": `${SITE_ORIGIN}/`
      }
    ]
  };

  return (
    <div className="flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {frontPageOrder(sections).map((section, index) => (
        <Fragment key={index}>
          {renderSection(section, index, posts)}
          {section.fieldGroupName === LEADING_SECTIONS[0] && (
            <>
              <FeaturedBlock stories={featured} />
              <QuickLinks categories={categories} />
              <OpinionsBlock stories={articles.slice(0, 4)} />
            </>
          )}
          {section.fieldGroupName === LEADING_SECTIONS[1] && (
            <>
              <WhatToReadBlock stories={articles.slice(4)} />
              <MoreNewsBlock stories={moreNews} />
            </>
          )}
        </Fragment>
      ))}
    </div>
  );
}
