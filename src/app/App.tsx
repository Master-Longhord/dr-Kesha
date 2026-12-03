import { AppProviders } from '@/app/providers/AppProviders';
import { PageLayout } from '@/components/layout/PageLayout';
import { HeroSection } from '@/features/hero/HeroSection';
import { AuthorSection } from '@/features/author/AuthorSection';
import { BookSection } from '@/features/book-showcase/components/BookSection';
import { ExploreSection } from '@/features/themes/ExploreSection';
import { InvitationSection } from '@/features/invitation/InvitationSection';
import { DevotionalFormatSection } from '@/features/devotional/DevotionalFormatSection';
import { WordsSection } from '@/features/words/WordsSection';
import { LaunchDetails } from '@/features/launch/LaunchDetails';
import { NewsletterSection } from '@/features/newsletter/NewsletterSection';
import { FaqSection } from '@/features/faq/FaqSection';
import { PreOrderPopup } from '@/features/launch/PreOrderPopup';

export default function App() {
    return (
        <AppProviders>
            <PageLayout>
                <HeroSection />
                <BookSection />
                <ExploreSection />
                <InvitationSection />
                <DevotionalFormatSection />
                <WordsSection />
                <LaunchDetails />
                <AuthorSection />
                <NewsletterSection />
                <FaqSection />
            </PageLayout>
            <PreOrderPopup />

            <PreOrderPopup />
        </AppProviders>
    );
}