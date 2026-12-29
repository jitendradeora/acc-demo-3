"use client";

import React, { useState, useTransition, useCallback } from "react";
import Link from "next/link";
import { Filter, ChevronLeft, Loader2 } from "lucide-react";

import { ListingFilters } from "@/components/ListingFilters";
import { StoryGrid } from "@/components/StoryGrid";
import {
    fetchNewsPosts,
    type NewsPost,
    type NewsCategory,
} from "@/lib/actions/site/newsAction";
import { normalizeImageUrl } from "@/lib/utils/url";
import { SITE_ORIGIN } from "@/lib/utils/site-origin";

/* ─── Props ───────────────────────────────────────────────── */

interface NewsPageClientProps {
    initialPosts: NewsPost[];
    initialHasNextPage: boolean;
    initialEndCursor: string | null;
    categories: NewsCategory[];
    pageTitle: string | null;
    pageDescription: string | null;
    canonicalUrl?: string | null;
}

/* ─── Helper: map a NewsPost to the shape NewsCard expects ── */

function mapPost(post: NewsPost) {
    return {
        id: post.databaseId,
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
        excerpt: post.excerpt?.replace(/<[^>]*>/g, "").slice(0, 140) || "",
    };
}

/* ─── Component ───────────────────────────────────────────── */

export function NewsPageClient({
    initialPosts,
    initialHasNextPage,
    initialEndCursor,
    categories,
    pageTitle,
    pageDescription,
    canonicalUrl,
}: NewsPageClientProps) {
    const [posts, setPosts] = useState(initialPosts);
    const [hasNextPage, setHasNextPage] = useState(initialHasNextPage);
    const [endCursor, setEndCursor] = useState(initialEndCursor);
    const [activeCategory, setActiveCategory] = useState<string>("all");
    const [searchTerm, setSearchTerm] = useState("");
    const [isPending, startTransition] = useTransition();
    const [isLoadingMore, setIsLoadingMore] = useState(false);

    /* ── Filter by category (server fetch) ─── */
    const handleCategoryChange = useCallback(
        (slug: string, _name: string) => {
            setActiveCategory(slug);
            setSearchTerm("");
            startTransition(async () => {
                const catToFetch = slug === "all" ? undefined : slug;
                const result = await fetchNewsPosts(8, undefined, catToFetch);
                setPosts(result.posts);
                setHasNextPage(result.hasNextPage);
                setEndCursor(result.endCursor);
            });
        },
        []
    );

    /* ── Load more posts ─── */
    const handleLoadMore = useCallback(async () => {
        if (!hasNextPage || !endCursor) return;
        setIsLoadingMore(true);
        try {
            const catToFetch = activeCategory === "all" ? undefined : activeCategory;
            const result = await fetchNewsPosts(8, endCursor, catToFetch);
            setPosts((prev) => [...prev, ...result.posts]);
            setHasNextPage(result.hasNextPage);
            setEndCursor(result.endCursor);
        } finally {
            setIsLoadingMore(false);
        }
    }, [hasNextPage, endCursor, activeCategory]);

    /* ── Client-side search filtering ─── */
    const displayedPosts = searchTerm
        ? posts.filter(
            (p) =>
                p.title.includes(searchTerm) ||
                p.excerpt?.replace(/<[^>]*>/g, "").includes(searchTerm)
        )
        : posts;

    /* ── Schema.org structured data ─── */
    const pageUrl = canonicalUrl || `${SITE_ORIGIN}/news`;

    const collectionSchema = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        ...(pageTitle && { name: pageTitle }),
        ...(pageDescription && { description: pageDescription }),
        url: pageUrl,
        inLanguage: "ar",
        mainEntity: {
            "@type": "ItemList",
            itemListElement: displayedPosts.map((post, index) => ({
                "@type": "ListItem",
                position: index + 1,
                url: `${SITE_ORIGIN}/${post.categories?.nodes?.[0]?.slug || "uncategorized"}/${post.databaseId}`,
                name: post.title,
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

            {/* Hero Header */}
            <div className="page-masthead">
                <div className="container max-w-7xl mx-auto px-4 md:px-6 relative z-10">
                    {/* Breadcrumbs */}
                    <nav className="flex items-center justify-center space-x-reverse space-x-2 text-sm text-primary/40 mb-6 font-tajawal">
                        <Link
                            href="/"
                            className="hover:text-accent-purple transition-colors"
                        >
                            الرئيسية
                        </Link>
                        <ChevronLeft size={14} />
                        <span className="text-primary/70">الأخبار</span>
                    </nav>

                    <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4 text-black">
                        {pageTitle}
                    </h1>
                    {(pageDescription || !pageTitle) && (
                        <p className="text-lg max-w-2xl mx-auto leading-relaxed text-black/70">
                            {pageDescription}
                        </p>
                    )}
                </div>
            </div>

            <div className="container max-w-7xl mx-auto px-4 md:px-6">
                {/* Filters and Search */}
                <ListingFilters
                    options={[
                        { value: "all", label: "الكل" },
                        ...categories.map((cat) => ({ value: cat.slug, label: cat.name })),
                    ]}
                    active={activeCategory}
                    onSelect={(slug) =>
                        handleCategoryChange(slug, categories.find((cat) => cat.slug === slug)?.name ?? "الكل")
                    }
                    search={searchTerm}
                    onSearch={setSearchTerm}
                    placeholder="ابحث في الأخبار والتقارير..."
                />

                {/* Loading State */}
                {isPending && (
                    <div className="flex justify-center py-20">
                        <Loader2
                            className="animate-spin text-club-purple"
                            size={40}
                        />
                    </div>
                )}

                {/* News Grid */}
                {!isPending && (
                    <>
                        {displayedPosts.length > 0 ? (
                            <StoryGrid stories={displayedPosts.map(mapPost)} />
                        ) : (
                            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-border">
                                <Filter
                                    size={48}
                                    className="mx-auto mb-4 text-muted-foreground/30"
                                />
                                <p className="text-xl text-muted-foreground mb-4">
                                    عذراً، لم نجد نتائج تطابق بحثك.
                                </p>
                                <button
                                    onClick={() => {
                                        setSearchTerm("");
                                        handleCategoryChange("all", "الكل");
                                    }}
                                    className="text-club-purple font-bold hover:underline"
                                >
                                    إعادة ضبط البحث
                                </button>
                            </div>
                        )}

                        {/* Load More */}
                        {hasNextPage && !searchTerm && (
                            <div className="mt-12 flex justify-center">
                                <button
                                    onClick={handleLoadMore}
                                    disabled={isLoadingMore}
                                    className="bg-club-purple text-white px-10 py-3.5 rounded-full font-bold hover:bg-primary transition-colors cursor-pointer disabled:opacity-60 flex items-center gap-3"
                                >
                                    {isLoadingMore ? (
                                        <>
                                            <Loader2
                                                className="animate-spin"
                                                size={18}
                                            />
                                            <span>جاري التحميل...</span>
                                        </>
                                    ) : (
                                        <span>عرض المزيد</span>
                                    )}
                                </button>
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
