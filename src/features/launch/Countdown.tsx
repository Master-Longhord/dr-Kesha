import { useEffect, useState } from 'react';
import { siteConfig } from '@/config/site.config';

interface TimeLeft {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isLaunched: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
    const diff = new Date(targetIso).getTime() - Date.now();
    if (Number.isNaN(diff) || diff <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0, isLaunched: true };
    }

    return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
        isLaunched: false,
    };
}

export function Countdown() {
    const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
        calculateTimeLeft(siteConfig.launchDate)
    );

    useEffect(() => {
        const timer = window.setInterval(() => {
            setTimeLeft(calculateTimeLeft(siteConfig.launchDate));
        }, 1000);

        return () => window.clearInterval(timer);
    }, []);

    if (timeLeft.isLaunched) {
        return (
            <div className="inline-flex items-center gap-2 rounded-lg border border-gold-500/35 bg-white/80 px-3.5 py-1.5 font-mono text-xs text-burgundy-800">
                <span className="h-1.5 w-1.5 rounded-full bg-terracotta" />
                <span>First edition now available</span>
            </div>
        );
    }

    const units = [
        { label: 'd', value: timeLeft.days },
        { label: 'h', value: timeLeft.hours },
        { label: 'm', value: timeLeft.minutes },
        { label: 's', value: timeLeft.seconds },
    ];

    return (
        <div className="inline-flex flex-wrap items-center gap-3 rounded-lg border border-burgundy-800/12 bg-white/80 px-3.5 py-2">
            <span className="font-mono text-xs text-terracotta">
                Release countdown
            </span>
            <span className="h-3.5 w-[1px] bg-burgundy-800/15" aria-hidden="true" />
            <div className="flex items-center gap-2.5 font-mono text-xs tabular-nums text-text-primary">
                {units.map((u) => (
                    <span key={u.label} className="inline-flex items-baseline gap-0.5">
                        <span className="font-medium text-burgundy-800">
                            {String(u.value).padStart(2, '0')}
                        </span>
                        <span className="text-text-muted">
                            {u.label}
                        </span>
                    </span>
                ))}
            </div>
        </div>
    );
}