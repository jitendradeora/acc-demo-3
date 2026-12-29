'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { FaqCategory } from '@/lib/actions/site/faqPageAction';

interface FaqCategoriesListProps {
    categories: FaqCategory[];
}

export default function FaqCategoriesList({ categories }: FaqCategoriesListProps) {
    return (
        <>
            {categories.map((category, categoryIndex) => (
                category.categoryTitle && category.faqItems && category.faqItems.length > 0 && (
                    <section key={categoryIndex} className="mb-12">
                        <div className="rounded-lg border-2 border-primary p-5 md:p-10">
                            <h2 className="text-2xl md:text-[1.75rem] font-extrabold leading-normal mb-4 text-primary">
                                {category.categoryTitle}
                                <span className="section-mark" />
                            </h2>

                            <Accordion type="single" collapsible className="w-full">
                                {category.faqItems.map((faq, index) => (
                                    faq.question && (
                                        <AccordionItem
                                            key={index}
                                            value={`item-${categoryIndex}-${index}`}
                                            className="border-b border-border last:border-b-0"
                                        >
                                            <AccordionTrigger className="text-right text-lg font-bold text-primary hover:text-club-purple py-4">
                                                {faq.question}
                                            </AccordionTrigger>
                                            <AccordionContent className="text-muted-foreground text-lg leading-relaxed pr-6">
                                                <div dangerouslySetInnerHTML={{ __html: faq.answer || '' }} />
                                            </AccordionContent>
                                        </AccordionItem>
                                    )
                                ))}
                            </Accordion>
                        </div>
                    </section>
                )
            ))}
        </>
    );
}
