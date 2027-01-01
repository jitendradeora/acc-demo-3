"use client";

import { Target, Eye } from "lucide-react";
import { KhatimOrnament } from "@/components/KhatimOrnament";
import { HistoryTimeline } from "./HistoryTimeline";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import {
  AboutPageData,
  AboutPageHeroSection,
  AboutPageVisionMessageSection,
  AboutPageCoreValuesSection,
  AboutPageBoardOfDirectorsSection,
  AboutPageClubHistorySection,
} from "@/lib/actions/site/aboutPageAction";
import * as LucideIcons from "lucide-react";
import { normalizeImageUrl } from "@/lib/utils/url";

export default function AboutClient({ data }: { data: AboutPageData }) {
  const sections = data.sections || [];

  // Helper to find a section
  const findSection = <T extends AboutPageData["sections"][number]>(
    type: T["fieldGroupName"],
  ) => {
    return sections.find((s) => s.fieldGroupName === type) as T | undefined;
  };

  const heroSection = findSection<AboutPageHeroSection>(
    "AboutPageBuilderAboutPageBuilderHeroSectionLayout",
  );
  const visionSection = findSection<AboutPageVisionMessageSection>(
    "AboutPageBuilderAboutPageBuilderVisionMessageSectionLayout",
  );
  const coreValuesSection = findSection<AboutPageCoreValuesSection>(
    "AboutPageBuilderAboutPageBuilderCoreValuesSectionLayout",
  );
  const boardSection = findSection<AboutPageBoardOfDirectorsSection>(
    "AboutPageBuilderAboutPageBuilderBoardOfDirectorsSectionLayout",
  );
  const historySection = findSection<AboutPageClubHistorySection>(
    "AboutPageBuilderAboutPageBuilderClubHistorySectionLayout",
  );

  return (
    <div className="pb-16 md:pb-20">
      {/* Hero Banner Header */}
      <div className="page-masthead">
        <div className="container max-w-2xl mx-auto px-4 md:px-6 relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold text-primary leading-tight mb-4 text-black">
            {data.pageOptions?.pageTitle || "من نحن"}
          </h1>
          <p className="text-xl max-w-2xl mx-auto leading-relaxed text-black/70">
            {data.pageOptions?.pageDescription || ""}
          </p>
        </div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 md:px-6">
        {/* CEO Message / Hero Section */}
        {heroSection && (
          <section className="mb-16 md:mb-20 last:mb-0 md:last:mb-0">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-6 lg:gap-0">
              {/* Tall photo, with the text panel laid over its edge */}
              {heroSection.image?.node?.sourceUrl && (
                <div className="lg:col-start-6 lg:col-span-7 lg:row-start-1 overflow-hidden rounded-2xl bg-secondary">
                  <ImageWithFallback
                    src={normalizeImageUrl(heroSection.image.node.sourceUrl)}
                    alt={heroSection.image.node.altText || "رئيس النادي"}
                    className="block h-96 md:h-[34rem] lg:h-[42rem] w-full object-cover"
                  />
                </div>
              )}

              <div className="on-purple relative z-10 lg:col-start-1 lg:col-span-6 lg:row-start-1 self-center overflow-hidden rounded-2xl bg-club-purple p-7 md:p-12 text-white">
                <KhatimOrnament className="absolute -bottom-20 -left-20 size-72 text-club-blue/35" />
                <div className="relative">
                  {heroSection.preTitle && (
                    <p className="mb-2 font-bold text-club-blue">{heroSection.preTitle}</p>
                  )}

                  {heroSection.title && (
                    <h2 className="text-3xl md:text-4xl font-extrabold leading-normal">
                      {heroSection.title}
                    </h2>
                  )}
                  <div className="mt-4 mb-6 h-1 w-20 bg-club-blue" aria-hidden="true" />

                  {heroSection.description && (
                    <div
                      className="space-y-4 text-lg md:text-xl leading-9 md:leading-10"
                      dangerouslySetInnerHTML={{
                        __html: heroSection.description,
                      }}
                    />
                  )}

                  {(heroSection.signatureTitle ||
                    heroSection.signatureSubtitle) && (
                    <div className="mt-6">
                      {heroSection.signatureTitle && (
                        <p className="font-bold">{heroSection.signatureTitle}</p>
                      )}
                      {heroSection.signatureSubtitle && (
                        <p className="text-white/80">{heroSection.signatureSubtitle}</p>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Mission & Vision Section */}
        {visionSection &&
          visionSection.cards &&
          visionSection.cards.length > 0 && (
            <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16 md:mb-20">
              {visionSection.cards.map((card, index) => {
                // Basic icon parsing, default to Target/Eye for index 0 and 1
                let IconComponent = index === 0 ? Eye : Target;
                if (card.icon && card.icon in LucideIcons) {
                  // @ts-ignore
                  IconComponent = LucideIcons[card.icon];
                }

                return (
                  <div
                    key={index}
                    className="relative overflow-hidden rounded-2xl border border-border bg-white p-6 md:p-9"
                  >
                    <KhatimOrnament className="absolute -top-14 -left-14 size-48 text-club-blue/50" />
                    <div
                      className={`relative w-16 h-16 rounded-lg flex items-center justify-center mb-4 ${index % 2 === 0 ? "bg-club-purple text-white" : "bg-club-blue text-primary"}`}
                    >
                      <IconComponent size={32} />
                    </div>
                    {card.title && (
                      <h2 className="text-2xl font-extrabold leading-normal mb-3 text-primary">
                        {card.title}
                      </h2>
                    )}
                    {card.description && (
                      <p className="text-muted-foreground text-lg leading-9">
                        {card.description}
                      </p>
                    )}
                  </div>
                );
              })}
            </section>
          )}

        {/* Core Values */}
        {coreValuesSection &&
          coreValuesSection.values &&
          coreValuesSection.values.length > 0 && (
            <section className="mb-16 md:mb-20 last:mb-0 md:last:mb-0">
              {coreValuesSection.sectionTitle && (
                <div className="mb-8">
                  <h2 className="text-2xl md:text-[1.75rem] font-extrabold leading-normal">
                    {coreValuesSection.sectionTitle}
                    <span className="section-mark" />
                  </h2>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 xl:gap-6">
                {coreValuesSection.values.map((value, i) => {
                  let IconComponent = Target; // Default fallback

                  // Helper mapping based on the provided JSON data
                  const fallbackMap: Record<string, any> = {
                    book: LucideIcons.Book,
                    users: LucideIcons.Users,
                    award: LucideIcons.Award,
                    shield: LucideIcons.Shield,
                  };

                  if (value.icon && fallbackMap[value.icon.toLowerCase()]) {
                    IconComponent = fallbackMap[value.icon.toLowerCase()];
                  } else if (value.icon && typeof value.icon === "string") {
                    // Capitalize the first letter and try to find it in LucideIcons dynamically
                    const formattedIconName =
                      value.icon.charAt(0).toUpperCase() + value.icon.slice(1);
                    if (formattedIconName in LucideIcons) {
                      // @ts-ignore
                      IconComponent = LucideIcons[formattedIconName];
                    }
                  }

                  return (
                    <div
                      key={i}
                      className="rounded-2xl bg-secondary px-6 py-8 text-center"
                    >
                      <div className="mx-auto mb-4 flex size-18 items-center justify-center rounded-full bg-white text-club-purple">
                        <IconComponent size={32} strokeWidth={1.5} />
                      </div>
                      {value.title && (
                        <h3 className="text-xl font-extrabold leading-relaxed mb-1">
                          {value.title}
                        </h3>
                      )}
                      {value.description && (
                        <p className="text-muted-foreground leading-7">
                          {value.description}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

        {/* Board Members */}
        {boardSection &&
          boardSection.directors &&
          boardSection.directors.length > 0 && (
            <section className="mb-16 md:mb-20 last:mb-0 md:last:mb-0">
              <div className="mb-8">
                {boardSection.sectionTitle && (
                  <h2 className="text-2xl md:text-[1.75rem] font-extrabold leading-normal">
                    {boardSection.sectionTitle}
                    <span className="section-mark" />
                  </h2>
                )}
                {boardSection.sectionSubtitle && (
                  <p className="text-muted-foreground text-lg leading-relaxed mt-4">
                    {boardSection.sectionSubtitle}
                  </p>
                )}
              </div>

              {/* The first two members always lead, larger, on their own row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
                {boardSection.directors.slice(0, 2).map((member, i) => (
                  <BoardCard key={i} member={member} large />
                ))}
              </div>
              {boardSection.directors.length > 2 && (
                <div className="mt-5 md:mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
                  {boardSection.directors.slice(2).map((member, i) => (
                    <BoardCard key={i} member={member} />
                  ))}
                </div>
              )}
            </section>
          )}

        {/* Club History */}
        {historySection &&
          historySection.historyItems &&
          historySection.historyItems.length > 0 && (
            <section className="mb-16 md:mb-20 last:mb-0 md:last:mb-0">
              <div className="mb-8">
                <div className="inline-flex items-center gap-3 mb-2">
                  {historySection.sectionTitle && (
                    <h2 className="text-2xl md:text-[1.75rem] font-extrabold leading-normal">
                      {historySection.sectionTitle}
                      <span className="section-mark" />
                    </h2>
                  )}
                </div>
                {historySection.sectionSubtitle && (
                  <p className="text-muted-foreground text-lg max-w-3xl">
                    {historySection.sectionSubtitle}
                  </p>
                )}
              </div>

              <HistoryTimeline
                items={historySection.historyItems}
                footerText={historySection.footerText}
              />
            </section>
          )}
      </div>
    </div>
  );
}

function BoardCard({
  member,
  large = false,
}: {
  member: NonNullable<AboutPageBoardOfDirectorsSection["directors"]>[number];
  large?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-white text-center">
      <div
        className={`relative flex justify-center overflow-hidden bg-secondary ${large ? "py-10" : "py-8"}`}
      >
        <KhatimOrnament className="absolute -bottom-16 -left-12 size-52 text-club-purple/25" />
        <div
          className={`relative overflow-hidden rounded-full border-5 border-white bg-white ${large ? "size-48 md:size-56" : "size-40"}`}
        >
          <ImageWithFallback
            src={normalizeImageUrl(member.image?.node?.sourceUrl || "")}
            alt={
              member.image?.node?.altText || member.name || "عضو مجلس الإدارة"
            }
            className="w-full h-full object-cover object-[50%_75%]"
          />
        </div>
      </div>
      <div className="px-4 py-6">
        {member.name && (
          <h3
            className={`font-extrabold leading-relaxed ${large ? "text-xl md:text-2xl" : "text-xl"}`}
          >
            {member.name}
          </h3>
        )}
        {member.role && (
          <p className="mt-1 font-bold text-club-purple">{member.role}</p>
        )}
      </div>
    </div>
  );
}
