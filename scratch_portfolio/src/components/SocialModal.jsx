import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import { socials, iconMap } from '../data/socials';

const SocialModal = ({ isOpen, onClose }) => {

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/60 backdrop-blur-md"
                    />

                    {/* Modal Container */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 10 }}
                        className="relative z-10 flex flex-wrap justify-center gap-6 p-10 max-w-2xl"
                    >
                        {/* Close Button */}
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            onClick={onClose}
                            className="absolute -top-12 right-1/2 translate-x-1/2 md:translate-x-0 md:-top-6 md:-right-6 w-10 h-10 flex items-center justify-center rounded-full bg-surface-card text-ivory-dim hover:text-accent transition-colors border border-border backdrop-blur-xl"
                        >
                            <FaTimes />
                        </motion.button>

                        {socials.map((social, index) => (
                            <motion.a
                                key={social.name}
                                href={social.href}
                                target="_blank"
                                rel="noreferrer"
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.06 }}
                                whileHover={{ scale: 1.08 }}
                                whileTap={{ scale: 0.95 }}
                                className="relative group flex flex-col items-center gap-2.5"
                                aria-label={`Visit ${social.name} profile`}
                            >
                                {/* Icon Circle */}
                                <div className="relative w-20 h-20 flex items-center justify-center rounded-full bg-surface-card border border-border shadow-lg shadow-black/10 transition-all duration-300 overflow-hidden group-hover:border-accent/50">
                                    {/* Brand Background Glow on Hover */}
                                    <div className={`absolute inset-0 bg-gradient-to-tr ${social.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                                    <span className={`relative z-10 text-3xl text-ivory-muted ${social.hoverIcon} transition-all duration-300 group-hover:scale-110`}>
                                        {React.createElement(iconMap[social.iconName], null)}
                                    </span>
                                </div>

                                {/* Label */}
                                <span className="text-xs font-medium text-ivory-dim/60 group-hover:text-ivory transition-colors duration-300 tracking-wide">
                                    {social.name}
                                </span>
                            </motion.a>
                        ))}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default SocialModal;
