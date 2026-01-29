import React from 'react';

interface SectionHeaderProps {
    badge?: string;
    title: string | React.ReactNode;
    subtitle?: string;
    align?: 'left' | 'center';
    className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
    badge,
    title,
    subtitle,
    align = 'center',
    className = '',
}) => {
    return (
        <div className={`mb-20 ${align === 'center' ? 'text-center' : 'text-left'} ${className}`}>
            {badge && (
                <span className="hud-text mb-6 block">
                    {badge}
                </span>
            )}
            <h1 className="text-6xl md:text-8xl font-black text-white mb-8 tracking-tighter">
                {title}
            </h1>
            {subtitle && (
                <p className={`text-slate-400 text-xl leading-relaxed font-medium max-w-3xl ${align === 'center' ? 'mx-auto' : ''}`}>
                    {subtitle}
                </p>
            )}
        </div>
    );
};
