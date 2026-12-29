import { ColorTile, getTone } from '@/components/ColorTile';
import { OurProgramsPageData, OurProgramsPageMainAreasSection } from '@/lib/actions/site/ourProgramsPageAction';

/** Icons for the known programs, used while the icon field in WordPress is empty. */
const iconsByTitle: [string, string][] = [
    ['أطفال', 'baby'],
    ['اجتماعي', 'users'],
    ['ثقافي', 'book-open'],
    ['فني', 'palette'],
    ['رياضي', 'dumbbell'],
];

const getIcon = (icon: string | null, title: string | null) =>
    icon || iconsByTitle.find(([word]) => title?.includes(word))?.[1];

/** Three tiles per row; a short last row stretches to fill the full width. */
function getSpan(index: number, total: number): string {
    const rest = total % 3;
    if (rest !== 0 && index >= total - rest) {
        return rest === 1 ? 'md:col-span-6' : 'md:col-span-3';
    }
    return 'md:col-span-3 lg:col-span-2';
}

export default function OurProgramsClient({ data }: { data: OurProgramsPageData }) {
    const mainAreasSection = data.sections?.find(
        (s) => s.fieldGroupName === 'OurProgramsPageBuilderOurProgramsPageBuilderMainAreasSectionLayout',
    ) as OurProgramsPageMainAreasSection | undefined;
    const programs = mainAreasSection?.programs ?? [];

    return (
        <div className="pb-16 md:pb-20">
            {/* Hero */}
            <div className="page-masthead">
                <div className="container max-w-2xl mx-auto px-4 md:px-6 relative z-10">
                    <h1 className="text-3xl md:text-4xl font-bold text-primary leading-tight mb-4 text-black">
                        {data.pageOptions?.pageTitle || 'برامج النادي'}
                    </h1>
                    <p className="text-xl max-w-2xl mx-auto leading-relaxed text-black">
                        {data.pageOptions?.pageDescription || ''}
                    </p>
                </div>
            </div>

            <div className="container max-w-7xl mx-auto px-4 md:px-6">
                {mainAreasSection && programs.length > 0 && (
                    <section>
                        {(mainAreasSection.sectionTitle || mainAreasSection.sectionSubtitle) && (
                            <div className="mb-8">
                                {mainAreasSection.sectionTitle && (
                                    <h2 className="text-2xl md:text-[1.75rem] font-extrabold leading-normal">
                                        {mainAreasSection.sectionTitle}
                                        <span className="section-mark" />
                                    </h2>
                                )}
                                {mainAreasSection.sectionSubtitle && (
                                    <p className="text-muted-foreground text-lg max-w-3xl mt-4 whitespace-pre-line">
                                        {mainAreasSection.sectionSubtitle}
                                    </p>
                                )}
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-6 gap-5 xl:gap-6">
                            {programs.map((program, index) => {
                                const tone = getTone(index);
                                const features = program.features?.filter((f) => f.featureText) ?? [];
                                return (
                                    <div key={index} className={getSpan(index, programs.length)}>
                                        <ColorTile tone={tone} icon={getIcon(program.icon, program.title)}>
                                            {program.title && (
                                                <h3 className="text-2xl md:text-3xl font-extrabold leading-normal">
                                                    {program.title}
                                                </h3>
                                            )}
                                            {program.subtitle && (
                                                <p className={`mt-1 text-sm ${tone.body}`}>{program.subtitle}</p>
                                            )}
                                            {program.description && (
                                                <p className={`mt-3 max-w-xl leading-8 ${tone.body}`}>
                                                    {program.description}
                                                </p>
                                            )}
                                            {features.length > 0 && (
                                                <ul className="mt-auto flex flex-wrap gap-2 pt-7">
                                                    {features.map((feature, i) => (
                                                        <li
                                                            key={i}
                                                            className={`rounded-full px-4 py-1.5 text-sm font-medium ${tone.chip}`}
                                                        >
                                                            {feature.featureText}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </ColorTile>
                                    </div>
                                );
                            })}
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
}
