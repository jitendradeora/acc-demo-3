import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { normalizeImageUrl } from "@/lib/utils/url";

/**
 * Club history as a timeline: photo and text swap sides at each step around a
 * central line. On phones the line moves to the edge and each step stacks.
 */
export function HistoryTimeline({
  items,
  footerText,
}: {
  items: any[];
  footerText: string | null;
}) {
  return (
    <>
      <ol className="relative space-y-10 lg:space-y-6 ps-11 lg:ps-0">
        <span
          aria-hidden="true"
          className="absolute inset-y-4 start-4 lg:start-1/2 w-0.5 -translate-x-1/2 rtl:translate-x-1/2 bg-club-blue"
        />
        {items.map((item, i) => {
          const photoFirst = i % 2 === 0;

          return (
            <li
              key={i}
              className="relative grid grid-cols-1 lg:grid-cols-2 lg:items-center gap-5 lg:gap-x-28"
            >
              <span
                aria-hidden="true"
                className="khatim absolute top-3 -start-11 text-[4rem] lg:text-[5rem] lg:top-1/2 lg:-translate-y-1/2 lg:start-1/2 lg:translate-x-1/2 bg-club-purple shadow-none"
              />
              <div
                className={`overflow-hidden rounded-2xl bg-secondary ${photoFirst ? "" : "lg:order-2"}`}
              >
                <ImageWithFallback
                  src={normalizeImageUrl(item.image?.node?.sourceUrl || "")}
                  alt={item.image?.node?.altText || item.title || ""}
                  className="block aspect-[16/10] w-full object-cover"
                />
              </div>
              <div className={photoFirst ? "" : "lg:order-1"}>
                {item.year && (
                  <span className="mb-3 inline-block rounded-full bg-club-blue px-4 py-1 font-bold text-primary">
                    {item.year}
                  </span>
                )}
                {item.title && (
                  <h3 className="text-xl md:text-2xl font-extrabold leading-relaxed">
                    {item.title}
                  </h3>
                )}
                {item.description && (
                  <p className="mt-2 text-lg leading-9 text-muted-foreground">
                    {item.description}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      {footerText && (
        <p className="mt-12 rounded-2xl bg-secondary px-6 py-8 text-center font-headline text-lg md:text-xl font-bold leading-loose whitespace-pre-line">
          {footerText}
        </p>
      )}
    </>
  );
}
