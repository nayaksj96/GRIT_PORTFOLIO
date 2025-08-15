import React, { useState, useEffect } from 'react';
import { Link, useRoute, useLocation } from 'wouter';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { SunIcon, MenuIcon, XIcon } from './icons';

const NavLink: React.FC<{ href: string; children: React.ReactNode; onClick?: () => void }> = ({ href, children, onClick }) => {
    const [isActive] = useRoute(href);
    return (
        <Link href={href} onClick={onClick}>
            <a className={`block text-center text-lg lg:text-sm font-medium transition-colors py-2 lg:py-0 ${isActive ? 'text-white' : 'text-zinc-400 hover:text-white'}`}>
                {children}
            </a>
        </Link>
    );
};

const mobileMenuVariants: Variants = {
    hidden: {
        opacity: 0,
        y: "-100%",
        transition: { type: 'tween', duration: 0.3, ease: 'easeIn' }
    },
    visible: {
        opacity: 1,
        y: "0%",
        transition: { type: 'tween', duration: 0.3, ease: 'easeOut' }
    }
};

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [location] = useLocation();

    useEffect(() => {
        setIsOpen(false);
    }, [location]);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isOpen]);

    const navLinks = [
        { href: '/', label: 'Home' },
        { href: '/about', label: 'About' },
        { href: '/resume', label: 'Resume' },
        { href: '/portfolio', label: 'Works' },
        { href: '/blog', label: 'Blog' },
        { href: '/contact', label: 'Contact' },
    ];

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50 bg-[#1f1f1f]/80 backdrop-blur-sm border-b border-zinc-700/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        {/* Logo */}
                        <div className="flex-shrink-0">
                            <Link href="/">
                                <a className="text-2xl font-bold text-white">GridX</a>
                            </Link>
                        </div>

                        {/* Desktop Navigation */}
                        <div className="hidden lg:flex items-center gap-8">
                            <ul className="flex items-center gap-6">
                                {navLinks.map(link => (
                                    <li key={link.href}><NavLink href={link.href}>{link.label}</NavLink></li>
                                ))}
                            </ul>
                            <div className="w-px h-6 bg-zinc-700"></div>
                             <div className="flex items-center gap-4">
                                <button aria-label="Toggle theme" className="w-10 h-10 bg-zinc-900/50 rounded-full flex items-center justify-center hover:bg-zinc-800 transition-colors">
                                    <SunIcon />
                                </button>
                                <Link href="/contact">
                                    <motion.a 
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="bg-blue-600 text-white text-sm font-semibold py-2 px-5 rounded-full hover:bg-blue-700 transition-colors cursor-pointer"
                                    >
                                        Let's Talk
                                    </motion.a>
                                </Link>
                             </div>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="lg:hidden">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                aria-label="Open navigation menu"
                                className="w-10 h-10 flex items-center justify-center text-zinc-300"
                            >
                                {isOpen ? <XIcon /> : <MenuIcon />}
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        variants={mobileMenuVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        className="fixed inset-0 bg-[#141414] z-40 lg:hidden flex flex-col items-center justify-center"
                    >
                        <ul className="flex flex-col gap-6 text-center">
                            {navLinks.map(link => (
                                <li key={link.href}>
                                    <NavLink href={link.href} onClick={() => setIsOpen(false)}>{link.label}</NavLink>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-10">
                            <Link href="/contact">
                                <motion.a 
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setIsOpen(false)}
                                    className="bg-blue-600 text-white text-sm font-semibold py-3 px-8 rounded-full hover:bg-blue-700 transition-colors cursor-pointer"
                                >
                                    Let's Talk
                                </motion.a>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;