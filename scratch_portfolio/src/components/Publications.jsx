import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight, FiBookOpen } from 'react-icons/fi';

const publicationsData = [
    {
        title: "AI-Driven Air Quality Monitoring Decision Support Systems",
        type: "Conference Publication - RAISR",
        year: "2026",
        url: "https://www.linkedin.com/posts/souvikdas12102005_conference-publication-raisr-2026-ugcPost-7475192023742853121-JWfb/?utm_source=share&utm_medium=member_desktop&rcm=ACoAAE0JRYMBnhbSO0EJk-LfMdcHJwBSGimHOHA"
    }
];

const Publications = () => {
    return (
        <section id="publications" className="py-4">
            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-12"
            >
                <span className="section-number">06</span>
                <h2 className="section-heading mt-2">Publications</h2>
            </motion.div>

            {/* Publications List */}
            <div className="flex flex-col border-t border-border">
                {publicationsData.map((pub, index) => (
                    <motion.a
                        key={index}
                        href={pub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1, duration: 0.5 }}
                        className="group relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-8 py-8 border-b border-border hover:bg-surface-card transition-colors px-4 -mx-4 rounded-xl"
                    >
                        {/* Year Badge */}
                        <div className="flex items-center gap-2 shrink-0 md:w-32">
                            <span className="font-code text-accent font-medium tracking-widest">{pub.year}</span>
                            <div className="h-px bg-border flex-1 hidden md:block group-hover:bg-accent/50 transition-colors" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 flex flex-col gap-1.5">
                            <h3 className="text-xl md:text-2xl font-serif text-ivory group-hover:text-accent transition-colors leading-tight">
                                {pub.title}
                            </h3>
                            <div className="flex items-center gap-2 text-ivory-dim text-sm font-code">
                                <FiBookOpen className="opacity-70" />
                                <span className="uppercase tracking-wider">{pub.type}</span>
                            </div>
                        </div>

                        {/* Arrow Icon */}
                        <div className="absolute right-4 top-8 md:relative md:top-auto md:right-auto opacity-0 group-hover:opacity-100 -translate-x-4 md:-translate-x-0 group-hover:translate-x-0 transition-all text-accent shrink-0">
                            <FiArrowUpRight className="text-3xl" />
                        </div>
                    </motion.a>
                ))}
            </div>
        </section>
    );
};

export default Publications;
