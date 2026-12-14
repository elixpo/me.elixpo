import React from 'react';
import { FaGithub, FaLinkedinIn, FaEnvelope, FaHeart, FaCalendarAlt } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const Footer = () => {
    const socials = [
        { icon: <FaGithub />, href: 'https://github.com/dasouvik122005', label: 'GitHub' },
        { icon: <FaLinkedinIn />, href: 'https://www.linkedin.com/in/souvik-das-597a0b300/', label: 'LinkedIn' },
        { icon: <FaCalendarAlt />, href: 'https://cal.com/souvik1210', label: 'Book a Meeting' },
        { icon: <FaXTwitter />, href: 'https://x.com/souvik_1210', label: 'X (Twitter)' },
        { icon: <FaEnvelope />, href: 'mailto:dasouvik122005@gmail.com', label: 'Email' },
    ];

    return (
        <footer className="border-t border-border mt-8 py-6 px-6 md:px-8">
            <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between flex-wrap gap-4">

                {/* Brand */}
                <p className="font-serif text-base text-ivory italic tracking-wide shrink-0">
                    Souvik
                </p>

                {/* Social icons */}
                <div className="flex items-center gap-2 shrink-0 order-first sm:order-none">
                    {socials.map(s => (
                        <a
                            key={s.label}
                            href={s.href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={s.label}
                            className="w-8 h-8 flex items-center justify-center rounded-full border border-border text-ivory-dim hover:text-accent hover:border-accent transition-all duration-300 text-sm"
                        >
                            {s.icon}
                        </a>
                    ))}
                </div>

                {/* Copyright */}
                <p className="font-code text-xs text-ivory-dim flex items-center gap-1.5 shrink-0">
                    Made with <FaHeart className="text-accent text-[9px]" /> by Souvik Das © {new Date().getFullYear()}
                </p>
            </div>
        </footer>
    );
};

export default Footer;
