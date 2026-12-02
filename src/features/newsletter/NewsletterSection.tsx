import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';

export function NewsletterSection() {
    const [email, setEmail] = useState('');
    const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);
    const [error, setError] = useState('');

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const trimmed = email.trim();
        if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
            setError('Please enter a valid email address.');
            return;
        }
        setError('');
        setSubmittedEmail(trimmed);
        setEmail('');
    };

    return (
        <section id="newsletter" className="bg-cream pb-20 pt-6 sm:pb-24 text-ink">
            <Container>
                <div className="flex flex-col gap-6 border-t border-burgundy-800/15 pt-10 lg:flex-row lg:items-center lg:justify-between">
                    <div className="max-w-lg">
                        <p className="font-script text-2xl text-terracotta">
                            Not ready to order yet?
                        </p>
                        <p className="mt-1 text-sm text-ink-muted">
                            Join the launch list for publication updates and release
                            announcements.
                        </p>
                    </div>

                    <div className="w-full max-w-md">
                        {submittedEmail ? (
                            <div className="flex items-center gap-2.5 rounded-lg bg-tint-olive px-4 py-3 text-xs text-ink">
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-olive-700" />
                                <span>
                                    Confirmed—updates for <strong>{submittedEmail}</strong> are on
                                    the way.
                                </span>
                            </div>
                        ) : (
                            <form
                                onSubmit={handleSubmit}
                                noValidate
                                className="flex flex-col gap-3 sm:flex-row"
                            >
                                <label htmlFor="launch-email" className="sr-only">
                                    Email address
                                </label>
                                <input
                                    id="launch-email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (error) setError('');
                                    }}
                                    placeholder="Enter your email address"
                                    className="w-full rounded-lg border border-burgundy-800/20 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink-muted/70 focus:border-burgundy-800 focus:outline-none"
                                />
                                <button type="submit" className="btn-primary shrink-0">
                                    Join List
                                </button>
                            </form>
                        )}

                        {error && (
                            <p className="mt-2 text-xs text-terracotta" role="alert">
                                {error}
                            </p>
                        )}
                    </div>
                </div>
            </Container>
        </section>
    );
}