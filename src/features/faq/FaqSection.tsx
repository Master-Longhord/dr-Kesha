import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { FAQ_ITEMS } from './faq.data';

export function FaqSection() {
    const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

    return (
        <section id="faq" className="bg-sand py-20 sm:py-28 text-ink">
            <Container size="narrow">
                <h2 className="text-3xl font-bold tracking-tight text-burgundy-800 sm:text-4xl">
                    Frequently Asked Questions
                </h2>

                <div className="mt-10 divide-y divide-burgundy-800/15 border-y border-burgundy-800/15">
                    {FAQ_ITEMS.map((item) => {
                        const isOpen = openId === item.id;
                        return (
                            <div key={item.id}>
                                <button
                                    type="button"
                                    onClick={() => setOpenId(isOpen ? null : item.id)}
                                    aria-expanded={isOpen}
                                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                                >
                                    <span className="text-base font-semibold text-ink sm:text-lg">
                                        {item.question}
                                    </span>
                                    <ChevronDown
                                        className={`h-4 w-4 shrink-0 text-burgundy-800 transition-transform duration-200 ${isOpen ? 'rotate-180 text-terracotta' : ''
                                            }`}
                                    />
                                </button>

                                {isOpen && (
                                    <p className="pb-6 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                                        {item.answer}
                                    </p>
                                )}
                            </div>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}