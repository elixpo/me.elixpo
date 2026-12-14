import React, { useState, useEffect } from 'react';
import { HiArrowUp } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const Navbar = ({ onOpenSocials }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const [showBackTop, setShowBackTop] = useState(false);

    useEffect(() => {
        document.documentElement.classList.add('dark');
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;
            setIsScrolled(y > 60);
            setShowBackTop(y > 400);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const sections = ['home', 'skills', 'projects', 'education', 'blogs', 'publications', 'contact'];
        const observers = [];
        sections.forEach(id => {
            const el = document.getElementById(id);
            if (!el) return;
            const obs = new IntersectionObserver(
                ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
                { rootMargin: '-40% 0px -55% 0px' }
            );
            obs.observe(el);
            observers.push(obs);
        });
        return () => observers.forEach(o => o.disconnect());
    }, []);

    const navLinks = [
        { name: 'Home', href: '/#home', id: 'home' },
        { name: 'Skills', href: '/#skills', id: 'skills' },
        { name: 'Projects', href: '/#projects', id: 'projects' },
        { name: 'Education', href: '/#education', id: 'education' },
        { name: 'Blogs', href: '/#blogs', id: 'blogs' },
        { name: 'Publications', href: '/#publications', id: 'publications' },
        { name: 'Contact', href: '/#contact', id: 'contact' },
    ];

    const mobileLinks = navLinks.map((l, i) => ({ ...l, num: `0${i + 1}` }));

    return (
        <>
            {/* ═══════════════════════════════════════════
                TOP BAR — visible when NOT scrolled
                Full-width editorial masthead with thin rule
               ═══════════════════════════════════════════ */}
            <motion.header
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'opacity-0 -translate-y-full pointer-events-none' : 'opacity-100 translate-y-0'
                    }`}
            >
                <div className="max-w-5xl mx-auto px-6 md:px-8">
                    <div className="flex items-center justify-between py-5">
                        {/* Left: Brand */}
                        <Link to="/" className="flex items-baseline gap-3">
                            <span className="font-serif text-2xl text-ivory italic tracking-wide">Souvik</span>
                            <span className="hidden sm:inline font-code text-[10px] text-ivory-dim tracking-[0.2em] uppercase">Portfolio · 2026</span>
                        </Link>

                        {/* Right: Desktop links */}
                        <div className="hidden md:flex items-center">
                            {navLinks.map((link, i) => (
                                <React.Fragment key={link.name}>
                                    <a
                                        href={link.href}
                                        className={`relative text-sm transition-all duration-300 px-1
                                            ${activeSection === link.id
                                                ? 'text-accent'
                                                : 'text-ivory-dim hover:text-ivory'
                                            }`}
                                    >
                                        {activeSection === link.id && (
                                            <motion.span
                                                layoutId="active-diamond"
                                                className="absolute -top-3 left-1/2 -translate-x-1/2 w-1 h-1 bg-accent rotate-45"
                                            />
                                        )}
                                        {link.name}
                                    </a>
                                    {i < navLinks.length - 1 && (
                                        <span className="text-ivory-dim/30 mx-3 text-xs select-none">·</span>
                                    )}
                                </React.Fragment>
                            ))}
                            <span className="text-ivory-dim/30 mx-3 text-xs select-none">·</span>
                            <button
                                onClick={onOpenSocials}
                                className="text-sm text-accent hover:text-accent-hover transition-colors"
                                aria-label="View social links"
                            >
                                Connect
                            </button>
                        </div>

                        {/* Mobile menu trigger */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px]"
                            aria-label={isOpen ? "Close Menu" : "Open Menu"}
                        >
                            <motion.span animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                                className="w-5 h-[1.5px] bg-ivory rounded-full block" />
                            <motion.span animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                                className="w-5 h-[1.5px] bg-ivory rounded-full block" />
                            <motion.span animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                                className="w-5 h-[1.5px] bg-ivory rounded-full block" />
                        </button>
                    </div>
                    {/* Thin editorial rule */}
                    <div className="h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />
                </div>
            </motion.header>

            {/* ═══════════════════════════════════════════
                SCROLL CAPSULE — appears when scrolled
                Compact floating pill at top-center
               ═══════════════════════════════════════════ */}
            <AnimatePresence>
                {isScrolled && (
                    <motion.nav
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="fixed top-4 left-1/2 -translate-x-1/2 z-50"
                    >
                        <div className="flex items-center gap-1 px-2 py-1.5 rounded-full bg-surface-card/95 backdrop-blur-xl border border-border shadow-xl shadow-black/20">
                            {/* Brand dot */}
                            <Link to="/" className="w-8 h-8 rounded-full bg-accent/15 flex items-center justify-center text-accent font-serif italic text-sm mr-1 hover:bg-accent/25 transition-colors" aria-label="Home">
                                S
                            </Link>

                            {/* Section dots */}
                            <div className="hidden md:flex items-center gap-0.5">
                                {navLinks.map((link) => (
                                    <a
                                        key={link.name}
                                        href={link.href}
                                        className={`relative px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300
                                            ${activeSection === link.id
                                                ? 'text-accent bg-accent-muted'
                                                : 'text-ivory-dim hover:text-ivory hover:bg-surface-hover'
                                            }`}
                                        title={link.name}
                                    >
                                        {link.name}
                                    </a>
                                ))}
                            </div>

                            {/* Mobile: current section label */}
                            <div className="md:hidden flex items-center gap-2 px-2">
                                <span className="text-xs font-medium text-ivory">
                                    {navLinks.find(l => l.id === activeSection)?.name || 'Home'}
                                </span>
                                {/* Mini dots */}
                                <div className="flex gap-1">
                                    {navLinks.map(link => (
                                        <a
                                            key={link.id}
                                            href={link.href}
                                            className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${activeSection === link.id ? 'bg-accent scale-125' : 'bg-border'
                                                }`}
                                            aria-label={link.name}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Connect button */}
                            <button
                                onClick={onOpenSocials}
                                className="hidden md:flex ml-1 px-3 py-1.5 rounded-full bg-accent text-surface text-xs font-medium hover:bg-accent-hover transition-colors"
                                aria-label="Connect"
                            >
                                Connect
                            </button>

                            {/* Mobile hamburger */}
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="md:hidden w-8 h-8 flex flex-col items-center justify-center gap-[4px] rounded-full hover:bg-surface-hover transition-colors ml-1"
                                aria-label="Menu"
                            >
                                <span className="w-3.5 h-[1.5px] bg-ivory rounded-full block" />
                                <span className="w-3.5 h-[1.5px] bg-ivory rounded-full block" />
                            </button>
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>

            {/* ═══════════════════════════════════════════
                COMPACT DROPDOWN MOBILE MENU
                Elegant floating card instead of full-screen
               ═══════════════════════════════════════════ */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Dim backdrop to close on click */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 z-[60] bg-surface/80 backdrop-blur-sm md:hidden"
                        />

                        {/* Dropdown Menu Card */}
                        <motion.div
                            initial={{ opacity: 0, y: -20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            className="fixed top-20 left-4 right-4 z-[61] bg-surface-card/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl shadow-black/40 overflow-hidden md:hidden"
                        >
                            <nav className="flex flex-col">
                                {mobileLinks.map((link, i) => (
                                    <motion.a
                                        key={link.name}
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className={`flex items-center gap-4 px-6 py-4 border-b border-border/50 last:border-0 transition-colors
                                            ${activeSection === link.id ? 'bg-accent/10' : 'hover:bg-surface-hover'}`}
                                    >
                                        <span className={`font-code text-[10px] w-5 ${activeSection === link.id ? 'text-accent' : 'text-ivory-dim'}`}>
                                            {link.num}
                                        </span>
                                        <span className={`font-serif text-xl tracking-wide ${activeSection === link.id ? 'text-accent' : 'text-ivory'}`}>
                                            {link.name}
                                        </span>
                                    </motion.a>
                                ))}
                            </nav>

                            {/* Connect Button inside dropdown */}
                            <div className="p-4 bg-surface-raised border-t border-border/50">
                                <button
                                    onClick={() => { setIsOpen(false); onOpenSocials(); }}
                                    className="w-full py-3 rounded-xl bg-accent text-surface font-medium text-sm hover:bg-accent-hover transition-colors"
                                >
                                    Connect with Me
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Back to Top */}
            <AnimatePresence>
                {showBackTop && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.2 }}
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="fixed bottom-6 right-6 z-50 w-10 h-10 rounded-full flex items-center justify-center
                            bg-surface-card text-ivory border border-border
                            shadow-lg hover:shadow-xl hover:border-accent hover:text-accent transition-all duration-300"
                        aria-label="Back to top"
                    >
                        <HiArrowUp className="w-4 h-4" />
                    </motion.button>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
