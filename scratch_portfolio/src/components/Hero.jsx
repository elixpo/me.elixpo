import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FaGithub, FaLinkedinIn, FaEnvelope, FaDownload, FaCalendarAlt } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const Hero = ({ onOpenSocials }) => {
    return (
        <section id="home" className="pt-32 pb-8 md:pt-40 md:pb-16 px-6 md:px-8 relative max-w-5xl mx-auto">

            <div className="w-full flex flex-col md:flex-row items-center md:items-start justify-between gap-12 lg:gap-16">

                {/* Left Content */}
                <div className="flex-1 max-w-2xl">
                    {/* Availability badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-sage-muted border border-sage/20 mb-6"
                    >
                        <span className="w-2 h-2 rounded-full bg-sage animate-pulse" />
                        <span className="font-code text-sage text-xs font-medium tracking-wide">Available for opportunities</span>
                    </motion.div>

                    {/* Greeting */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                        className="text-ivory-muted text-base md:text-lg tracking-wide mb-3"
                    >
                        Hi, I'm
                    </motion.p>

                    {/* Name — Large Serif Display */}
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                        className="font-serif text-[clamp(3rem,8vw,6rem)] leading-[0.95] tracking-tight text-ivory mb-4"
                    >
                        Souvik Das
                    </motion.h1>

                    {/* Typewriter subtitle — more restrained */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="flex items-center gap-3 mb-6"
                    >
                        <span className="h-[1px] w-8 bg-accent" />
                        <div className="font-code text-accent text-sm tracking-wider uppercase min-h-[1.5em]">
                            <TypeAnimation
                                sequence={[
                                    'Frontend Developer', 3000,
                                    'ML Enthusiast', 2500,
                                    'Web App Builder', 2500,
                                ]}
                                wrapper="span"
                                speed={45}
                                repeat={Infinity}
                            />
                        </div>
                    </motion.div>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="text-ivory-muted text-base leading-relaxed max-w-[460px] mb-10"
                    >
                        <span className="text-accent font-medium">B.Tech CSE</span> @ JIS University, Kolkata. Building scalable web applications and AI-powered solutions.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="flex flex-wrap gap-4"
                    >
                        {/* Resume */}
                        <a
                            href="/assets/docs/Souvik_Das_resume.pdf"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-3 px-7 py-3 bg-accent text-surface rounded-full font-medium text-sm hover:bg-accent-hover transition-all duration-300 group"
                        >
                            <FaDownload className="text-xs group-hover:translate-y-[1px] transition-transform" />
                            <span>Download Resume</span>
                        </a>

                        {/* Connect */}
                        <button
                            onClick={onOpenSocials}
                            className="inline-flex items-center gap-3 px-7 py-3 bg-transparent text-ivory rounded-full font-medium text-sm border border-border hover:border-accent hover:text-accent transition-all duration-300"
                        >
                            <span>Connect with Me</span>
                        </button>

                        {/* Book a Meeting */}
                        <a
                            href="https://cal.com/souvik1210"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-3 px-7 py-3 bg-transparent text-sage rounded-full font-medium text-sm border border-sage/30 hover:border-sage hover:bg-sage-muted transition-all duration-300"
                        >
                            <FaCalendarAlt className="text-xs" />
                            <span>Book a Meeting</span>
                        </a>
                    </motion.div>
                </div>

                {/* Right — Photo */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.25 }}
                    className="w-full md:w-[260px] lg:w-[280px] shrink-0 relative"
                >
                    <div className="p-1.5 bg-surface-card rounded-2xl border border-border">
                        <img
                            src="/assets/img/souvik.webp"
                            alt="Souvik Das Profile Photo"
                            className="w-full h-auto aspect-[4/5] object-cover rounded-xl grayscale-[20%] contrast-[1.05] hover:grayscale-0 transition-all duration-700"
                            loading="eager"
                            fetchPriority="high"
                        />
                    </div>
                    {/* Name tag under photo */}
                    <div className="mt-3 text-center">
                        <p className="font-serif text-ivory-dim text-sm italic tracking-wide">Kolkata, India</p>
                    </div>
                </motion.div>
            </div>

            {/* Social Icons — understated row */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex justify-center gap-3 mt-16 md:mt-20"
            >
                {[
                    { icon: <FaGithub />, href: 'https://github.com/dasouvik122005', label: 'GitHub' },
                    { icon: <FaLinkedinIn />, href: 'https://www.linkedin.com/in/souvik-das-597a0b300/', label: 'LinkedIn' },
                    { icon: <FaXTwitter />, href: 'https://x.com/souvik_1210', label: 'X' },
                    { icon: <FaEnvelope />, href: 'mailto:dasouvik122005@gmail.com', label: 'Email' },
                ].map(s => (
                    <a
                        key={s.label}
                        href={s.href}
                        target={s.href.startsWith('mailto') ? undefined : '_blank'}
                        rel="noreferrer"
                        className="w-11 h-11 flex items-center justify-center rounded-full border border-border text-ivory-muted hover:text-accent hover:border-accent transition-all duration-300 text-lg"
                        title={s.label}
                        aria-label={`${s.label} profile`}
                    >
                        {s.icon}
                    </a>
                ))}
            </motion.div>

        </section>
    );
};

export default Hero;
