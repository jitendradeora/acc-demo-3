import Link from "next/link";
import { PenLine } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { fetchFooterSettings } from "@/lib/actions/site/footerAction";
import { fetchLogoData } from "@/lib/actions/site/logoAction";
import { normalizeImageUrl } from "@/lib/utils/url";

interface AuthorCardProps {
  author: {
    databaseId: number;
    name: string;
    userProfileImage?: {
      authorInfo?: string | null;
      profileImage?: {
        node: { altText?: string | null; sourceUrl: string };
      } | null;
    } | null;
  };
}

/** Writer panel shown under a story. Bio and photo come from the WordPress profile. */
export async function AuthorCard({ author }: AuthorCardProps) {
  const [logoData, footerData] = await Promise.all([
    fetchLogoData(),
    fetchFooterSettings(),
  ]);

  // Stories published under the club's own name use the club description.
  const isClub = author.name === logoData?.siteInfo?.siteName;
  const bio =
    author.userProfileImage?.authorInfo ||
    (isClub ? footerData?.about?.description : null);
  const photo = author.userProfileImage?.profileImage?.node;

  return (
    <div className="mt-14 flex flex-col items-center gap-5 rounded-2xl border border-club-blue/60 bg-club-blue/15 p-6 text-center sm:flex-row sm:text-right">
      <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-white text-club-purple">
        {photo?.sourceUrl ? (
          <ImageWithFallback
            src={normalizeImageUrl(photo.sourceUrl)}
            alt={photo.altText || author.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <PenLine size={28} strokeWidth={1.75} aria-hidden="true" />
        )}
      </div>
      <div className="min-w-0 grow">
        <div className="text-sm font-bold text-club-purple">كاتب المقال</div>
        <h3 className="text-xl font-extrabold leading-relaxed">{author.name}</h3>
        {bio && (
          <p className="mt-1 text-[0.9375rem] leading-7 text-muted-foreground">
            {bio}
          </p>
        )}
      </div>
      <Link
        href={`/author/${author.databaseId}`}
        className="shrink-0 rounded-full border border-club-purple px-5 py-2.5 text-sm font-bold text-club-purple transition-colors hover:bg-club-purple hover:text-white"
      >
        عرض المزيد من مقالات الكاتب
      </Link>
    </div>
  );
}
