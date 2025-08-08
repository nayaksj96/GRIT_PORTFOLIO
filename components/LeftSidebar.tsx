
import React from 'react';
import { ICONS } from '../constants';

const SocialLink: React.FC<{ href: string; children: React.ReactNode; ariaLabel: string }> = ({ href, children, ariaLabel }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className="text-neutral-400 hover:text-lime-400 transition-colors duration-300"
    >
        {children}
    </a>
);

const LeftSidebar: React.FC = () => {
    return (
        <aside className="fixed top-0 left-0 h-full w-[100px] bg-[#1a1a1a] z-30 hidden lg:flex flex-col items-center justify-between py-8 border-r border-[#383838]">
            <div className="font-black text-2xl text-white">D.</div>
            
            <div className="flex flex-col items-center gap-6">
                <SocialLink href="#" ariaLabel="Follow on Twitter">{ICONS.twitter}</SocialLink>
                <SocialLink href="#" ariaLabel="Follow on Dribbble">{ICONS.dribbble}</SocialLink>
                <SocialLink href="#" ariaLabel="Connect on LinkedIn">{ICONS.linkedin}</SocialLink>
                <SocialLink href="#" ariaLabel="View on GitHub">{ICONS.github}</SocialLink>
            </div>
            
            <div className="transform -rotate-90 whitespace-nowrap">
                <p className="text-sm tracking-widest text-neutral-400">&copy; 2024 All rights reserved.</p>
            </div>
        </aside>
    );
};

export default LeftSidebar;
