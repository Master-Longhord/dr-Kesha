import { Container } from '@/components/ui/Container';
import { openPreOrderModal } from '@/features/launch/bankDetails.data';

const NAV_LINKS = [
    { label: 'About', href: '#author' },
    { label: 'The Book', href: '#book-showcase' },
    { label: 'Explore', href: '#explore' },
    { label: 'For You', href: '#invitation' },
    { label: 'FAQ', href: '#faq' },
] as const;

export function Navbar() {
    return (
        <header className="sticky top-0 z-40 border-b border-burgundy-800/10 bg-cream/95 py-3 backdrop-blur-md">
            <Container className="flex items-center justify-between gap-4">
                <a
                    href="#hero"
                    className="font-script whitespace-nowrap text-2xl leading-none text-burgundy-800 transition hover:text-terracotta sm:text-[1.85rem]"
                >
                    Dr. Kesha Christie
                </a>

                <nav
                    aria-label="Primary Navigation"
                    className="hidden md:flex items-center gap-7"
                >
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-xs font-medium tracking-wide text-ink-muted transition hover:text-burgundy-800"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                <button
                    type="button"
                    onClick={() => openPreOrderModal()}
                    className="cursor-pointer rounded-full bg-burgundy-800 px-5 py-2 text-xs font-semibold tracking-wide text-cream transition hover:bg-burgundy-900"
                >
                    Pre-Order
                </button>
            </Container>
        </header>
    );
}