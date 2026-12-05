import { Container } from '@/components/ui/Container';
import { openPreOrderModal } from './bankDetails.data';

export function LaunchDetails() {
    return (
        <section id="launch" className="bg-cream pt-20 pb-12 sm:pt-28 text-ink">
            <Container>
                <div className="max-w-2xl">
                    <h2 className="text-3xl font-bold tracking-tight text-burgundy-800 sm:text-4xl">
                        Pre-order Your Copy
                    </h2>
                    <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
                        Be among the first to read{' '}
                        <em className="italic text-ink">
                            Anchored in Grit, Rooted in Grace
                        </em>
                        . Reserve your copy today and start your own conversation with the
                        girl you once were, and the God who has been with you all along.
                    </p>
                    <p className="mt-3 text-xs font-medium text-terracotta">
                        Hardcover available for pre-order • Paperback coming soon • Release
                        date: [TBC]
                    </p>
                </div>

                <div className="mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
                    {/* Active Edition: Hardcover */}
                    <div className="flex flex-col justify-between rounded-xl border border-burgundy-800/20 bg-sand p-7 sm:p-8">
                        <div>
                            <h3 className="text-xl font-bold text-burgundy-800">Hardcover</h3>
                            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                                Archival keepsake edition built to live beside you for years.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => openPreOrderModal('Hardcover')}
                            className="btn-primary mt-7 w-full"
                        >
                            Pre-order Copy
                        </button>
                    </div>

                    {/* Upcoming Edition: Paperback */}
                    <div className="flex flex-col justify-between rounded-xl border border-burgundy-800/12 bg-cream p-7 sm:p-8">
                        <div>
                            <div className="flex items-center justify-between gap-3">
                                <h3 className="text-xl font-bold text-burgundy-800">
                                    Paperback
                                </h3>
                                <span className="rounded-full bg-sand px-3 py-1 text-[11px] font-semibold tracking-wide text-terracotta">
                                    Coming Soon
                                </span>
                            </div>
                            <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                                Soft-touch edition with space for quiet morning reflections.
                            </p>
                        </div>

                        <a href="#newsletter" className="btn-secondary mt-7 w-full">
                            Notify Me When Available
                        </a>
                    </div>
                </div>
            </Container>
        </section>
    );
}