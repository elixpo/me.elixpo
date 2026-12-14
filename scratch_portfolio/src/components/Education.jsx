import React from 'react';
import { motion } from 'framer-motion';
import { educationData } from '../data/education';

const Education = () => {

    return (
        <section id="education" className="py-4 relative">

            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-12"
            >
                <span className="section-number">03</span>
                <h2 className="section-heading mt-2">Education</h2>
            </motion.div>

            <div className="relative">
                {/* Vertical Timeline Line */}
                <div className="absolute left-[24px] md:left-[28px] top-[10px] bottom-[10px] w-[1px] bg-border -translate-x-1/2"></div>

                <div className="space-y-14">
                    {educationData.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 12 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="relative flex items-start group"
                        >
                            {/* Logo on timeline */}
                            <div className="absolute left-[24px] md:left-[28px] -translate-x-1/2 w-[44px] h-[44px] bg-surface flex items-center justify-center rounded-full z-10 transition-transform duration-300 group-hover:scale-105 border border-border">
                                <div className="w-[36px] h-[36px] rounded-full bg-surface-card flex items-center justify-center overflow-hidden border border-border p-1">
                                    <img src={item.logo} alt={item.institution} className="w-full h-full object-contain" />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="ml-[64px] md:ml-[72px] w-full pt-[2px]">
                                <p className="font-code text-xs font-medium tracking-wider text-accent uppercase mb-1.5">
                                    {item.date}
                                </p>

                                <h4 className="text-xl md:text-2xl font-serif text-ivory leading-tight mb-1">
                                    {item.title}
                                </h4>

                                <p className="text-base text-ivory-muted font-medium mb-3">
                                    {item.institution}
                                </p>

                                <p className="text-sm text-ivory-dim leading-relaxed max-w-2xl">
                                    {item.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
