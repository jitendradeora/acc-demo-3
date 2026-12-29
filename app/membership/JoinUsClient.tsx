import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ColorTile, getTone } from '@/components/ColorTile';
import { JoinUsPageData, JoinUsCardsSection } from '@/lib/actions/site/joinUsPageAction';

export default function JoinUsClient({ data }: { data: JoinUsPageData }) {
    const cardsSection = data.sections?.find(
        (s) => s.fieldGroupName === 'JoinUsPageBuilderJoinUsPageBuilderCardsSectionLayout',
    ) as JoinUsCardsSection | undefined;
    const cards = cardsSection?.cards ?? [];

    return (
        <div className="pb-16 md:pb-20">
            {/* Hero */}
            <div className="page-masthead">
                <div className="container max-w-2xl mx-auto px-4 md:px-6 relative z-10">
                    <h1 className="text-3xl md:text-4xl font-bold text-primary leading-tight mb-4 text-black">
                        {data.pageOptions?.pageTitle || 'انضم إلى عائلة النادي'}
                    </h1>
                    <p className="text-xl max-w-2xl mx-auto leading-relaxed text-black">
                        {data.pageOptions?.pageDescription || 'اختر الطريقة التي تناسبك للمشاركة في أنشطة النادي والاستفادة من خدماته المتنوعة.'}
                    </p>
                </div>
            </div>

            <div className="container max-w-7xl mx-auto px-4 md:px-6">
                {cards.length > 0 && (
                    <section className="grid grid-cols-1 md:grid-cols-2 gap-5 xl:gap-6">
                        {cards.map((card, index) => {
                            const tone = getTone(index);
                            return (
                                <Link
                                    key={index}
                                    href={card.linkUrl || '#'}
                                    className="group block rounded-3xl md:last:odd:col-span-2"
                                >
                                    <ColorTile tone={tone} icon={card.icon}>
                                        {card.title && (
                                            <h2 className="text-2xl md:text-3xl font-extrabold leading-normal">
                                                {card.title}
                                            </h2>
                                        )}
                                        {card.description && (
                                            <p className={`mt-3 max-w-md text-lg leading-8 ${tone.body}`}>
                                                {card.description}
                                            </p>
                                        )}
                                        <div className="mt-auto pt-8">
                                            <span
                                                className={`inline-flex items-center gap-3 rounded-full border px-6 py-2.5 font-bold transition-colors ${tone.button}`}
                                            >
                                                {card.linkLabel || 'انتقل إلى الصفحة'}
                                                <ArrowLeft size={18} aria-hidden="true" />
                                            </span>
                                        </div>
                                    </ColorTile>
                                </Link>
                            );
                        })}
                    </section>
                )}
            </div>
        </div>
    );
}
