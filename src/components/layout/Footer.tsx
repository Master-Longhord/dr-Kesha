import { Container } from '@/components/ui/Container';
import { siteConfig } from '@/config/site.config';

export function Footer() {
    return (
        <footer className="bg-burgundy-900 py-14 text-cream">
            <Container className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
                <div className="max-w-sm">
                    <p className="font-serif text-lg font-bold text-cream">
                        {siteConfig.author.name}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-cream/70">
                        Chartered accountant, cross-border taxation strategist, Kingdom
                        Builder, and author of{' '}
                        <em className="italic">The Currency of Grit</em> and{' '}
                        <em className="italic">Anchored in Grit, Rooted in Grace</em>.
                    </p>
                </div>

                <div className="max-w-sm sm:text-right">
                    <p className="font-serif text-sm italic text-cream/90">
                        “We have this hope as an anchor for the soul, firm and secure.”
                    </p>
                    <p className="mt-1 text-xs text-gold-300">Hebrews 6:19</p>
                    <p className="mt-4 text-[11px] text-cream/50">
                        © {new Date().getFullYear()} {siteConfig.author.name} • Living Grace
                        Imprints
                    </p>
                </div>
            </Container>
        </footer>
    );
}