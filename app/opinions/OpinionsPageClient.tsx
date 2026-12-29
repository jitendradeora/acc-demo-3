"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { Filter, ChevronLeft, Loader2 } from "lucide-react";

import { ListingFilters } from "@/components/ListingFilters";
import { StoryGrid } from "@/components/StoryGrid";
import {
    fetchOpinionPosts,
    type OpinionPost,
    type OpinionCategory,
} from "@/lib/actions/site/opinionsAction";
import { normalizeImageUrl } from "@/lib/utils/url";
import { SITE_ORIGIN } from "@/lib/utils/site-origin";

/* ─── Props ───────────────────────────────────────────────── */

interface OpinionsPageClientProps {
    initialPosts: OpinionPost[];
    initialHasNextPage: boolean;
    initialEndCursor: string | null;
    categories: OpinionCategory[];
    pageTitle: string | null;
    pageDescription: string | null;
    canonicalUrl?: string | null;
}

/* ─── Helper ──────────────────────────────────────────────── */

function mapPost(post: OpinionPost) {
    return {
        id: post.databaseId,
        title: post.title,
        image: normalizeImageUrl(post.featuredImage?.node?.sourceUrl || ""),
        category: post.opinioncategories?.nodes?.[0]?.name || "",
        categorySlug: "opinion",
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

export function OpinionsPageClient({
    initialPosts,
    initialHasNextPage,
    initialEndCursor,
    categories,
    pageTitle,
    pageDescription,
    canonicalUrl,
}: OpinionsPageClientProps) {
    const [posts, setPosts] = useState(initialPosts);
    const [hasNextPage, setHasNextPage] = useState(initialHasNextPage);
    const [endCursor, setEndCursor] = useState(initialEndCursor);
    const [activeCategory, setActiveCategory] = useState<string>("all");
    const [searchTerm, setSearchTerm] = useState("");
    const [isLoadingMore, setIsLoadingMore] = useState(false);

    /* ── Filter by category (client-side) ─── */
    const handleCategoryChange = useCallback((slug: string) => {
        setActiveCategory(slug);
        setSearchTerm("");
    }, []);

    /* ── Load more posts ─── */
    const handleLoadMore = useCallback(async () => {
        if (!hasNextPage || !endCursor) return;
        setIsLoadingMore(true);
        try {
            const result = await fetchOpinionPosts(8, endCursor);
            setPosts((prev) => [...prev, ...result.posts]);
            setHasNextPage(result.hasNextPage);
            setEndCursor(result.endCursor);
        } finally {
            setIsLoadingMore(false);
        }
    }, [hasNextPage, endCursor]);

    /* ── Client-side filtering (category + search) ─── */
    const displayedPosts = posts.filter((p) => {
        const matchesCategory =
            activeCategory === "all" ||
            p.opinioncategories?.nodes?.some((cat) => cat.slug === activeCategory);
        const matchesSearch =
            !searchTerm ||
            p.title.includes(searchTerm) ||
            p.excerpt?.replace(/<[^>]*>/g, "").includes(searchTerm);
        return matchesCategory && matchesSearch;
    });

    const pageUrl = canonicalUrl || `${SITE_ORIGIN}/opinions`;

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
                url: `${SITE_ORIGIN}/opinion/${post.databaseId}`,
                name: post.title,
            })),
        },
    };

    return (
        <div className="pb-16 md:pb-20">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
            />

            {/* Hero Header */}
            <div className="page-masthead">
                <div className="container max-w-7xl mx-auto px-4 md:px-6 relative z-10">
                    <nav className="flex items-center justify-center space-x-reverse space-x-2 text-sm text-primary/40 mb-6 font-tajawal">
                        <Link href="/" className="hover:text-accent-purple transition-colors">
                            الرئيسية
                        </Link>
                        <ChevronLeft size={14} />
                        <span className="text-primary/70">{pageTitle || "المقالات"}</span>
                    </nav>

                    <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4 text-black">
                        {pageTitle}
                    </h1>
                    {pageDescription && (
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
                    onSelect={handleCategoryChange}
                    search={searchTerm}
                    onSearch={setSearchTerm}
                    placeholder="ابحث في المقالات..."
                />

                {/* Posts Grid */}
                {(
                    <>
                        {displayedPosts.length > 0 ? (
                            <StoryGrid stories={displayedPosts.map(mapPost)} />
                        ) : (
                            <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-border">
                                <Filter size={48} className="mx-auto mb-4 text-muted-foreground/30" />
                                <p className="text-xl text-muted-foreground mb-4">
                                    عذراً، لم نجد نتائج تطابق بحثك.
                                </p>
                                <button
                                    onClick={() => {
                                        setSearchTerm("");
                                        handleCategoryChange("all");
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
                                            <Loader2 className="animate-spin" size={18} />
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
