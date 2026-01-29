import React from 'react';

interface ActionCardProps {
    title: string;
    description: string;
    icon?: React.ReactNode;
    badge?: string;
    tags?: string[];
    requirements?: string[];
    actionLabel?: string;
    onAction?: () => void;
    className?: string;
    children?: React.ReactNode;
}

export const ActionCard: React.FC<ActionCardProps> = ({
    title,
    description,
    icon,
    badge,
    tags = [],
    requirements = [],
    actionLabel,
    onAction,
    className = '',
    children,
}) => {
    return (
        <div className={`p-8 bg-slate-900/30 border border-white/5 rounded-2xl hover:border-indigo-500/20 transition-all group ${className}`}>
            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div className="flex items-start gap-6 mb-4 md:mb-0">
                    {icon && (
                        <div className="w-14 h-14 bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 rounded-xl shrink-0">
                            {icon}
                        </div>
                    )}
                    <div>
                        <h3 className="text-2xl font-black text-white mb-2 tracking-tight group-hover:text-indigo-400 transition-colors">
                            {title}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {badge && (
                                <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-black tracking-widest uppercase rounded-full">
                                    {badge}
                                </span>
                            )}
                            {tags.map((tag, idx) => (
                                <span key={idx} className="px-3 py-1 bg-white/5 border border-white/10 text-slate-400 text-xs font-bold uppercase rounded-full">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {actionLabel && (
                    <button
                        onClick={onAction}
                        className="px-6 py-3 bg-white text-black font-black text-sm rounded-xl hover:scale-105 transition-transform whitespace-nowrap"
                    >
                        {actionLabel}
                    </button>
                )}
            </div>

            {children && (
                <div className="mb-6">
                    {children}
                </div>
            )}

            <p className="text-slate-400 mb-6 leading-relaxed">
                {description}
            </p>

            {requirements.length > 0 && (
                <div>
                    <h4 className="text-white font-bold text-sm mb-3">Key Requirements:</h4>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {requirements.map((req, i) => (
                            <li key={i} className="flex items-start gap-2 text-slate-400 text-sm">
                                <div className="w-5 h-5 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 mt-0.5 shrink-0">
                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                {req}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
};
