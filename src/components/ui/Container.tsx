import type { HTMLAttributes, ReactNode } from 'react';

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    size?: 'default' | 'narrow' | 'wide';
}

const SIZE_CLASSES: Record<NonNullable<ContainerProps['size']>, string> = {
    narrow: 'max-w-4xl',
    default: 'max-w-6xl',
    wide: 'max-w-7xl',
};

export function Container({
    children,
    size = 'wide',
    className = '',
    ...props
}: ContainerProps) {
    return (
        <div
            className={`mx-auto w-full px-5 sm:px-8 lg:px-12 ${SIZE_CLASSES[size]} ${className}`}
            {...props}
        >
            {children}
        </div>
    );
}