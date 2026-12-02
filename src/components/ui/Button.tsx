import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'pill-dark';

interface BaseProps {
    variant?: Variant;
    children: ReactNode;
    className?: string;
}

type ButtonAsButton = BaseProps &
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps | 'href'> & {
        href?: undefined;
    };

type ButtonAsAnchor = BaseProps &
    Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps | 'href'> & {
        href: string;
    };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

function isAnchorProps(props: ButtonProps): props is ButtonAsAnchor {
    return typeof props.href === 'string';
}

const VARIANT_CLASSES: Record<Variant, string> = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    'pill-dark':
        'inline-flex items-center justify-center gap-2 rounded-lg border border-gold-500/35 bg-burgundy-900/90 px-4 py-2 text-xs font-medium text-gold-100 transition-colors hover:border-gold-500 hover:bg-burgundy-700',
};

export function Button(props: ButtonProps) {
    if (isAnchorProps(props)) {
        const { variant = 'primary', children, className = '', ...anchorProps } = props;
        const classes = `${VARIANT_CLASSES[variant]} ${className}`.trim();

        return (
            <a className={classes} {...anchorProps}>
                {children}
            </a>
        );
    }

    const { variant = 'primary', children, className = '', ...buttonProps } = props;
    const classes = `${VARIANT_CLASSES[variant]} ${className}`.trim();

    return (
        <button className={classes} {...buttonProps}>
            {children}
        </button>
    );
}