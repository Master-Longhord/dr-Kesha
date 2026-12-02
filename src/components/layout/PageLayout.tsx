import type { ReactNode } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

interface PageLayoutProps {
    children: ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
    return (
        <div className="relative min-h-screen flex flex-col bg-cream text-ink">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
        </div>
    );
}