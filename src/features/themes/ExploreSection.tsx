import { Container } from '@/components/ui/Container';
import { THEME_PILLARS } from './themes.data';

export function ExploreSection() {
    return (
        <section id="explore" className="bg-cream py-20 sm:py-28 text-ink">
            <Container>
                <div className="mx-auto max-w-xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-burgundy-800 sm:text-4xl">
                        What You Will Explore
                    </h2>
                    <p className="mt-3 text-sm text-ink-muted sm:text-base">
                        Six honest conversations running through the heart of the book.
                    </p>
                </div>

                <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {THEME_PILLARS.map((item) => (
                        <article
                            key={item.title}
                            style={{ backgroundColor: item.bgColor }}
                            className="rounded-2xl p-7 text-cream sm:p-8"
                        >
                            <h3 className="text-lg font-bold leading-snug text-cream">
                                {item.title}
                            </h3>

                            <p
                                style={{ color: item.scriptColor }}
                                className="mt-1 font-script text-2xl sm:text-[1.7rem]"
                            >
                                {item.scriptLine}
                            </p>

                            <p className="mt-3 text-sm leading-relaxed text-cream/85">
                                {item.description}
                            </p>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
}