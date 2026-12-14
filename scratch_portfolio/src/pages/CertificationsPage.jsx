import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { categorizedCertifications, CertificationCard, CertificateModal } from '../components/Certifications';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import SEO from '../components/SEO';

const CertificationsPage = () => {
    const [selectedCert, setSelectedCert] = useState(null);
    const [activeCategory, setActiveCategory] = useState('All');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Create rich filter options with icons
    const filterOptions = [
        { name: 'All', icon: 'LayoutGrid' },
        ...categorizedCertifications.map(c => ({ name: c.category, icon: c.icon }))
    ];

    // Filter logic
    const filteredGroups = activeCategory === 'All'
        ? categorizedCertifications
        : categorizedCertifications.filter(c => c.category === activeCategory);

    return (
        <main className="min-h-screen pt-32 pb-20 max-w-5xl mx-auto px-6 md:px-8">
            <SEO
                title="Certifications | Souvik Das"
                description="Explore my professional certifications in AI, Machine Learning, UI/UX, and Software Development."
                keywords="Certifications, AICTE, PW Skills, ISRO, NPTEL, Souvik Das"
                url="/certifications"
            />
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-8"
            >
                <Link to="/" className="inline-flex items-center gap-2 text-ivory-dim hover:text-accent transition-colors font-code text-sm uppercase tracking-wider">
                    <FiArrowLeft /> Back to Home
                </Link>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-serif text-ivory mb-10"
            >
                All Certifications
            </motion.h1>

            {/* Premium Category Filter - Horizontal scroll on mobile, wrapped on desktop */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="flex flex-nowrap md:flex-wrap overflow-x-auto md:overflow-visible items-center gap-3 mb-12 md:mb-16 pb-4 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
                {filterOptions.map((opt) => {
                    const Icon = LucideIcons[opt.icon] || LucideIcons.Award;
                    const isActive = activeCategory === opt.name;

                    return (
                        <button
                            key={opt.name}
                            onClick={() => setActiveCategory(opt.name)}
                            className={`shrink-0 group flex items-center gap-2.5 px-5 py-2.5 rounded-full font-code text-xs md:text-sm transition-all duration-300 border ${
                                isActive
                                ? 'bg-accent/10 border-accent text-accent shadow-[0_0_20px_rgba(var(--color-accent),0.15)]'
                                : 'bg-surface border-border/50 text-ivory-muted hover:bg-surface-raised hover:border-border hover:text-ivory'
                            }`}
                        >
                            <Icon
                                size={16}
                                className={`transition-colors duration-300 ${isActive ? 'text-accent' : 'text-ivory-dim group-hover:text-ivory'}`}
                            />
                            {opt.name}
                        </button>
                    );
                })}
            </motion.div>

            {/* Display Filtered Groups */}
            <div className="flex flex-col gap-16">
                <AnimatePresence mode="popLayout">
                    {filteredGroups.map((categoryGroup, groupIndex) => {
                        const IconComponent = LucideIcons[categoryGroup.icon] || LucideIcons.Award;

                        return (
                            <motion.section
                                key={categoryGroup.category}
                                layout
                                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                                transition={{ duration: 0.4, delay: activeCategory === 'All' ? groupIndex * 0.1 : 0 }}
                            >
                                {/* Category Header */}
                                <div className="flex items-center gap-4 mb-6 pb-4 border-b border-border/10">
                                    <div className="w-12 h-12 rounded-2xl bg-surface-raised border border-border/50 flex items-center justify-center text-accent shadow-sm">
                                        <IconComponent size={24} />
                                    </div>
                                    <h2 className="text-2xl font-serif text-ivory">
                                        {categoryGroup.category}
                                    </h2>
                                    <div className="ml-auto flex items-center gap-2">
                                        <div className="h-px w-8 bg-border/50 hidden sm:block"></div>
                                        <span className="font-code text-xs text-ivory-muted px-3 py-1.5 rounded-lg bg-surface border border-border/50">
                                            {categoryGroup.certificates.length} {categoryGroup.certificates.length === 1 ? 'Item' : 'Items'}
                                        </span>
                                    </div>
                                </div>

                                {/* Certificates List */}
                                <div className="flex flex-col gap-3">
                                    {categoryGroup.certificates.map((cert, index) => (
                                        <CertificationCard
                                            key={cert.title + index}
                                            data={{ ...cert, categoryName: categoryGroup.category }}
                                            index={index}
                                            onClick={setSelectedCert}
                                        />
                                    ))}
                                </div>
                            </motion.section>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* Modal Portal */}
            <AnimatePresence>
                {selectedCert && (
                    <CertificateModal data={selectedCert} onClose={() => setSelectedCert(null)} />
                )}
            </AnimatePresence>
        </main>
    );
};

export default CertificationsPage;
