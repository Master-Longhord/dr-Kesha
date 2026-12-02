import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/config/site.config';

export function AuthorSection() {
    const [imgError, setImgError] = useState(false);

    return (
        <section id="author" className="bg-cream py-20 sm:py-28 text-ink">
            <Container>
                <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
                    {/* Portrait + Single Floating Handwritten Quote Card */}
                    <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
                        <div className="aspect-[4/4.6] overflow-hidden rounded-lg bg-sand">
                            {!imgError ? (
                                <img
                                    src="/assets/authors/dr-kesha.jpg"
                                    alt={siteConfig.author.name}
                                    onError={() => setImgError(true)}
                                    className="h-full w-full object-cover object-center"
                                />
                            ) : (
                                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-ink-muted">
                                    <p className="font-serif text-xl font-bold text-burgundy-800">
                                        {siteConfig.author.name}
                                    </p>
                                    <p className="mt-2 text-xs">
                                        Add portrait at public/assets/authors/dr-kesha.jpg
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* Handwritten Note Overlapping Bottom Corner */}
                        <blockquote className="relative z-10 -mt-10 ml-6 mr-2 rounded-xl bg-burgundy-800 px-6 py-5 text-cream sm:absolute sm:-bottom-8 sm:-right-6 sm:left-12 sm:m-0 sm:max-w-xs">
                            <p className="font-script text-2xl leading-snug text-cream sm:text-3xl">
                                “Your healing matters. Your growth matters. And your story is
                                still unfolding.”
                            </p>
                        </blockquote>
                    </div>

                    {/* Clean Editorial Bio */}
                    <div className="lg:col-span-7 lg:pl-6">
                        <h2 className="text-3xl font-bold tracking-tight text-burgundy-800 sm:text-4xl">
                            About Dr. Kesha Christie
                        </h2>

                        <p className="mt-2 font-script text-3xl text-terracotta sm:text-4x1">
                            Chartered Accountant • Cross-Border Taxation Strategist • Kingdom Builder
                        </p>

                        <div className="mt-6 max-w-[60ch] space-y-4 text-[15px] leading-relaxed text-ink">
                            <p>
                                Dr. Kesha Christie is a chartered accountant, cross-border
                                taxation strategist and founder of KCLH. Born and raised in
                                Jamaica, she is a mother of two sons, a woman of faith, and a
                                self-described Kingdom Builder who has walked with the Lord for
                                a few years.
                            </p>

                            <p>
                                She is the author of{' '}
                                <em className="italic">The Currency of Grit</em> and{' '}
                                <em className="italic">
                                    Anchored in Grit, Rooted in Grace: Transforming Trials into
                                    Testimonies of Healing
                                </em>
                                . Her work brings together personal experience, faith,
                                resilience, and purpose. Through her writing, she creates space
                                for honest conversations about life’s difficult seasons and the
                                lessons that can emerge when we approach them with reflection
                                and faith.
                            </p>

                            <p>
                                In this new book, Dr. Christie invites readers to look beyond
                                simply getting through difficult experiences and consider how
                                healing, forgiveness, gratitude, and spiritual growth can shape
                                the next chapter of their lives. She is passionate about reaching
                                and uplifting people who are hurting, especially young women
                                facing hardship, and about showing that God does not waste our
                                pain.
                            </p>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-4">
                            <a href="#launch" className="btn-primary">
                                Pre-Order Now
                            </a>
                            <a href="#book-showcase" className="btn-secondary">
                                See the Book
                            </a>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
}