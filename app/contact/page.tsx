import { Metadata } from 'next';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';

export const revalidate = 86400;
import {
  fetchContactPageData,
  findContactSection,
  ContactFormAndInfoSection,
  MapSection,
} from '@/lib/actions/site/contactPageAction';
import { SEO } from '@/components/SEO';
import { SocialIcon } from '@/components/Footer';
import ContactForm from './ContactForm';

import { getMetadataImages, stripHtml, SITE_ORIGIN} from '@/lib/utils/seo';
import { normalizeImageUrl } from '@/lib/utils/url';
import { fetchLogoData } from '@/lib/actions/site/logoAction';
import { fetchFooterSettings } from '@/lib/actions/site/footerAction';

// ── Icon map for dynamic rendering ────────────────────────────────
const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  'map-pin': MapPin,
  'phone': Phone,
  'mail': Mail,
};

/**
 * Google Maps directions to the club, taken from the place link the editors
 * keep in the CMS map block so the destination stays editable in WordPress.
 */
function getDirectionsUrl(mapEmbedCode?: string | null): string {
  const pin = mapEmbedCode?.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/);
  return pin
    ? `https://www.google.com/maps/dir/?api=1&destination=${pin[1]},${pin[2]}`
    : 'https://maps.app.goo.gl/RW8sQuoG3pV2DBqPA';
}

// ── SEO Metadata ──────────────────────────────────────────────────
export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchContactPageData();
  const seo = data?.seoOptions;
  const pageTitle = data?.pageTitle;

  const title = seo?.seoTitle || pageTitle || undefined;
  const description = stripHtml(seo?.metaDescription) || data?.pageDescription || undefined;
  const canonicalUrl = seo?.canonicalUrl || `${SITE_ORIGIN}/contact`;
  const featuredImageUrl = normalizeImageUrl(data?.featuredImage?.node?.sourceUrl ?? "");
  const images = await getMetadataImages(undefined, featuredImageUrl);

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
      siteName: 'النادي الثقافي العربي',
      type: 'website',
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: images.map(img => img.url),
    },
  };
}


// ── Page Component ────────────────────────────────────────────────
export default async function ContactPage() {
  const [data, logoData, footerData] = await Promise.all([
    fetchContactPageData(),
    fetchLogoData(),
    fetchFooterSettings(),
  ]);
  const rawLogoUrl = logoData?.siteLogoUrl ? normalizeImageUrl(logoData.siteLogoUrl) : null;
  const logoUrl = rawLogoUrl?.startsWith("/") ? `https://shjarabclub.ae${rawLogoUrl}` : (rawLogoUrl || "https://shjarabclub.ae/logo.png");

  if (!data) {
    return (
      <div className="pt-14 pb-20 container max-w-7xl mx-auto px-4 md:px-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-primary leading-tight mb-4">اتصل بنا</h1>
        <p className="text-xl max-w-2xl mx-auto leading-relaxed text-primary/70">
          عذراً، لم نتمكن من تحميل بيانات الصفحة. يرجى المحاولة لاحقاً.
        </p>
      </div>
    );
  }

  const { pageTitle, pageDescription, sections, seoOptions } = data;
  const pageUrl = seoOptions?.canonicalUrl || `${SITE_ORIGIN}/contact`;

  const culturalOrgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://shjarabclub.ae/#organization",
    "name": "النادي الثقافي العربي - الشارقة",
    "alternateName": "Arab Cultural Club - Sharjah",
    "url": "https://shjarabclub.ae/",
    "logo": {
      "@type": "ImageObject",
      "url": logoUrl,
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+97165560077",
      "contactType": "customer service",
      "areaServed": "AE",
      "availableLanguage": "ar",
    },
    "sameAs": [
      "https://www.facebook.com/shjarabclub/",
      "https://www.instagram.com/shjarabclub/",
      "https://www.threads.com/@shjarabclub",
      "https://x.com/shjarabclub",
      "https://www.youtube.com/@shjarabclub",
      "https://www.linkedin.com/company/shjarabclub",
    ],
  };

  const placeSchema = {
    "@context": "https://schema.org",
    "@type": "Place",
    "@id": "https://shjarabclub.ae/#place",
    "name": "النادي الثقافي العربي - الشارقة",
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 25.346306,
      "longitude": 55.420889,
    },
    "hasMap": "https://maps.app.goo.gl/RW8sQuoG3pV2DBqPA",
  };

  const contactFormAndInfo = findContactSection<ContactFormAndInfoSection>(
    sections,
    'ContactPageBuilderContactPageBuilderContactFormAndInfoLayout'
  );

  const mapSection = findContactSection<MapSection>(
    sections,
    'ContactPageBuilderContactPageBuilderMapSectionLayout'
  );

  const directionsUrl = getDirectionsUrl(mapSection?.mapEmbedCode);

  return (
    <div className="pb-16 md:pb-20">
      <SEO
        title={seoOptions?.seoTitle || pageTitle || undefined}
        description={seoOptions?.metaDescription || pageDescription || undefined}
        url={pageUrl}
        pageType="ContactPage"
        breadcrumbs={[
          { name: 'الرئيسية', item: `${SITE_ORIGIN}/` },
          { name: pageTitle || 'تواصل معنا', item: pageUrl },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(culturalOrgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(placeSchema) }}
      />

      {/* Page Header */}
      {(pageTitle || pageDescription) && (
        <div className="page-masthead">
          <div className="container max-w-2xl mx-auto px-4 md:px-6 relative z-10">
            {pageTitle && (
              <h1 className="text-3xl md:text-4xl font-bold leading-tight mb-4 text-primary">{pageTitle}</h1>
            )}
            {pageDescription && (
              <p className="text-xl max-w-2xl mx-auto leading-relaxed text-primary">{pageDescription}</p>
            )}
          </div>
        </div>
      )}

      <div className="container max-w-7xl mx-auto px-4 md:px-6">
        {contactFormAndInfo && (
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-6 lg:gap-10">
            <div className="flex flex-col gap-4">
              {/* Contact details */}
              {contactFormAndInfo.contactInfoCards?.map((card, index) => {
                const IconComponent = iconMap[card.iconName || 'mail'];

                return (
                  <div
                    key={index}
                    className="flex items-center gap-4 rounded-2xl border border-border bg-white p-5"
                  >
                    {IconComponent && (
                      <span className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-club-blue/30 text-club-purple">
                        <IconComponent size={24} />
                      </span>
                    )}
                    <div className="min-w-0">
                      {card.title && (
                        <h3 className="text-lg font-extrabold leading-relaxed">{card.title}</h3>
                      )}
                      {card.details && (
                        <div
                          className="leading-7 text-muted-foreground [&_a]:transition-colors [&_a:hover]:text-club-purple"
                          dangerouslySetInnerHTML={{ __html: card.details }}
                        />
                      )}
                    </div>
                  </div>
                );
              })}

              {/* Location */}
              <div className="on-purple star-tile flex grow flex-col items-center justify-center gap-5 rounded-2xl bg-club-purple px-6 py-10 text-center text-white">
                <span className="flex size-17 -rotate-45 items-center justify-center rounded-full rounded-bl-none bg-club-blue text-primary ring-10 ring-club-blue/20">
                  <MapPin size={28} className="rotate-45" />
                </span>
                {logoData?.siteInfo?.siteName && (
                  <p className="mt-2 font-headline text-xl md:text-2xl font-bold leading-relaxed">
                    {logoData.siteInfo.siteName}
                  </p>
                )}
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-club-blue px-7 py-3 font-bold text-primary transition-colors hover:bg-white"
                >
                  <span>افتح في خرائط جوجل</span>
                  <ExternalLink size={18} />
                </a>
              </div>

              {/* Social links */}
              {footerData?.socialLinks && footerData.socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-2.5">
                  {footerData.socialLinks.map((social) => (
                    <a
                      key={social.url}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex size-12 items-center justify-center rounded-full border border-club-purple text-club-purple transition-colors hover:bg-club-purple hover:text-white"
                    >
                      <SocialIcon name={social.iconName.toLowerCase()} size={19} />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Contact form */}
            {contactFormAndInfo.contactFormId && (
              <ContactForm formId={contactFormAndInfo.contactFormId} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
