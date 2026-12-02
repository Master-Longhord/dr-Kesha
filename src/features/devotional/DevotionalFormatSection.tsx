import { useState } from 'react';
import { Container } from '@/components/ui/Container';

const DEVOTIONAL_PILLARS = [
    {
        title: 'Grit & Grace Devotionals',
        copy: 'Each reflection invites readers to find meaning in their pain, recognise purpose in their struggles, and connect the lessons with their own lives.',
    },
    {
        title: 'Personalised Prayers',
        copy: 'Some sections offer room to personalise prayers and reflect on specific situations—making the experience personal without turning it into a conventional workbook.',
    },
    {
        title: 'Space to Grow',
        copy: 'Rather than rushing from page to page, the invitation is simple: take your time, reflect honestly, and allow yourself room to grow.',
    },
] as const;

export function DevotionalFormatSection() {
    const [photoError, setPhotoError] = useState(false);

    return (
        <section id="devotional-format" aria-label="More Than a Story to Read">
            {/* Soft Terracotta Tint Band */}
            <div className="bg-tint-terracotta py-20 sm:py-24 text-ink">
                <Container>
                    <div className="max-w-2xl">
                        <h2 className="text-3xl font-bold tracking-tight text-burgundy-800 sm:text-4xl">
                            More Than a Story to Read
                        </h2>
                        <p className="mt-4 text-[15px] leading-relaxed text-ink/85">
                            A continuation of her memoir,{' '}
                            <em className="italic">The Currency of Grit</em>, this book is
                            more than another chapter of Dr. Kesha Christie’s story; it is a
                            reflection of her spiritual evolution and a gift to others.
                        </p>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
                        {DEVOTIONAL_PILLARS.map((item) => (
                            <div key={item.title}>
                                <h3 className="border-b border-terracotta/40 pb-3 text-lg font-bold text-ink">
                                    {item.title}
                                </h3>
                                <p className="mt-4 text-sm leading-relaxed text-ink/80">
                                    {item.copy}
                                </p>
                            </div>
                        ))}
                    </div>
                </Container>
            </div>

            {/* Cream Finale: Your Story Is Still Unfolding + Dedicated Photo Slot */}
            <div className="bg-cream py-20 sm:py-28 text-ink">
                <Container>
                    <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
                        <div className="lg:col-span-5">
                            <div className="aspect-[4/4.5] overflow-hidden rounded-lg bg-sand">
                                {!photoError ? (
                                    <img
                                        src="/assets/authors/dr-kesha-story.jpg"
                                        alt="Dr. Kesha Christie"
                                        onError={() => setPhotoError(true)}
                                        className="h-full w-full object-cover object-center"
                                    />
                                ) : (
                                    <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-ink-muted">
                                        <p className="font-script text-3xl text-burgundy-800">
                                            Dr. Kesha Christie
                                        </p>
                                        <p className="mt-2 text-xs">
                                            Add photo at public/assets/authors/dr-kesha-story.jpg
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="lg:col-span-7">
                            <h2 className="font-script text-4xl leading-tight text-terracotta sm:text-6xl">
                                Your Story Is Still Unfolding
                            </h2>

                            <div className="mt-6 max-w-[58ch] space-y-4 text-[15px] leading-relaxed text-ink-muted">
                                <p>
                                    Healing is not always immediate, and growth does not always
                                    happen in the way we expect. Sometimes, the next step is to
                                    release what we cannot control. Sometimes, it is to forgive,
                                    establish a boundary, practise gratitude, or simply make room
                                    to rest.
                                </p>
                                <p>
                                    Through{' '}
                                    <em className="italic text-ink">
                                        Anchored in Grit, Rooted in Grace: Transforming Trials into
                                        Testimonies of Healing
                                    </em>
                                    , Dr. Kesha Christie invites you to approach your journey with
                                    faith, honesty, and grace.
                                </p>
                                <p className="pt-2 font-semibold text-burgundy-800">
                                    You do not have to deny where you have been to embrace where
                                    God may be leading you.
                                </p>
                            </div>
                        </div>
                    </div>
                </Container>
            </div>
        </section>
    );
}