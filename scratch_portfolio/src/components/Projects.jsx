import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import { FiExternalLink, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { projects } from '../data/projects';

/* ═══════════════════════════════════════════════════════
   STACKED CARD DECK — Interactive 3D card stack
   ———————————————————————————————————————————————————————
   All projects are physically stacked on top of each other
   like photos on a desk. You can see the edges of cards
   peeking out beneath. Click arrows or swipe to cycle.
   The top card peels away to reveal the next one.
   ═══════════════════════════════════════════════════════ */

const ROTATIONS = [-2.5, 1.8, -1.2, 2.8];
const OFFSETS_X = [0, 6, -4, 8];
const OFFSETS_Y = [0, 3, -2, 5];

const Projects = () => {
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(0); // -1 left, 1 right

    const goNext = () => {
        setDirection(1);
        setCurrent((prev) => (prev + 1) % projects.length);
    };

    const goPrev = () => {
        setDirection(-1);
        setCurrent((prev) => (prev - 1 + projects.length) % projects.length);
    };

    // Build ordered stack: current on top, rest behind
    const getStackOrder = () => {
        const order = [];
        for (let i = 0; i < projects.length; i++) {
            order.push((current + i) % projects.length);
        }
        return order.reverse(); // bottom first, top last
    };

    const stackOrder = getStackOrder();
    const activeProject = projects[current];

    const cardVariants = {
        enter: (dir) => ({
            x: dir > 0 ? 300 : -300,
            rotate: dir > 0 ? 15 : -15,
            opacity: 0,
            scale: 0.9,
        }),
        center: {
            x: 0,
            rotate: 0,
            opacity: 1,
            scale: 1,
            transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
        },
        exit: (dir) => ({
            x: dir > 0 ? -300 : 300,
            rotate: dir > 0 ? -12 : 12,
            opacity: 0,
            scale: 0.92,
            transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
        }),
    };

    return (
        <section id="projects" className="py-4">

            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-14"
            >
                <span className="section-number">02</span>
                <h2 className="section-heading mt-2">Projects</h2>
            </motion.div>

            <div className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-center">

                {/* ── Left: Card Stack ── */}
                <div className="relative w-full max-w-[480px] aspect-[4/3] shrink-0">

                    {/* Background peek cards — static depth illusion */}
                    {stackOrder.slice(0, -1).map((projIndex, stackPos) => {
                        const depth = projects.length - 1 - stackPos; // 3,2,1 from back
                        return (
                            <div
                                key={`bg-${projIndex}`}
                                className="absolute inset-0 rounded-2xl border border-border bg-surface-card overflow-hidden"
                                style={{
                                    transform: `translate(${depth * 8}px, ${depth * 8}px) rotate(${ROTATIONS[projIndex]}deg)`,
                                    zIndex: stackPos,
                                    opacity: 0.4 + stackPos * 0.15,
                                }}
                            >
                                <img
                                    src={projects[projIndex].image}
                                    alt={`${projects[projIndex].title} preview`}
                                    className="w-full h-full object-cover grayscale-[60%] opacity-40"
                                    loading="lazy"
                                />
                            </div>
                        );
                    })}

                    {/* Active card — animated */}
                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                            key={current}
                            custom={direction}
                            variants={cardVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            className="absolute inset-0 rounded-2xl overflow-hidden border-2 border-border/80 bg-surface-card shadow-2xl shadow-black/30 cursor-grab active:cursor-grabbing"
                            style={{ zIndex: projects.length + 1 }}
                            drag="x"
                            dragConstraints={{ left: 0, right: 0 }}
                            dragElastic={0.15}
                            onDragEnd={(_, info) => {
                                if (info.offset.x > 80) goPrev();
                                else if (info.offset.x < -80) goNext();
                            }}
                        >
                            {/* Image */}
                            <img
                                src={activeProject.image}
                                alt={activeProject.title}
                                className="w-full h-full object-cover"
                            />

                            {/* Bottom gradient overlay */}
                            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

                            {/* Card number */}
                            <div className="absolute top-5 left-5">
                                <span className="font-serif text-5xl text-white/20 italic leading-none select-none">
                                    {String(current + 1).padStart(2, '0')}
                                </span>
                            </div>

                            {/* Stack tags on image */}
                            <div className="absolute bottom-5 left-5 flex flex-wrap gap-1.5">
                                {activeProject.stack.map(tag => (
                                    <span key={tag} className="font-code text-[10px] font-medium px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white/80 border border-white/10">{tag}</span>
                                ))}
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation arrows */}
                    <button
                        onClick={goPrev}
                        className="absolute -left-5 top-1/2 -translate-y-1/2 z-[20] w-10 h-10 rounded-full bg-surface-card border border-border text-ivory-muted flex items-center justify-center hover:border-accent hover:text-accent transition-all duration-300 shadow-lg"
                        aria-label="Previous project"
                    >
                        <FiChevronLeft className="text-lg" />
                    </button>
                    <button
                        onClick={goNext}
                        className="absolute -right-5 top-1/2 -translate-y-1/2 z-[20] w-10 h-10 rounded-full bg-surface-card border border-border text-ivory-muted flex items-center justify-center hover:border-accent hover:text-accent transition-all duration-300 shadow-lg"
                        aria-label="Next project"
                    >
                        <FiChevronRight className="text-lg" />
                    </button>

                    {/* Dot indicators */}
                    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex gap-2.5 z-20">
                        {projects.map((_, i) => (
                            <button
                                key={i}
                                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                                aria-label={`Go to project ${i + 1}`}
                                className={`rounded-full transition-all duration-400 ${current === i
                                    ? 'w-7 h-2 bg-accent'
                                    : 'w-2 h-2 bg-border hover:bg-ivory-dim'
                                    }`}
                            />
                        ))}
                    </div>
                </div>

                {/* ── Right: Project Details ── */}
                <div className="flex-1 min-w-0 pt-4 lg:pt-0">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -12 }}
                            transition={{ duration: 0.4, ease: 'easeOut' }}
                        >
                            {/* Project counter */}
                            <div className="flex items-center gap-3 mb-5">
                                <span className="font-code text-xs text-ivory-dim tracking-wider">
                                    PROJECT {String(current + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                                </span>
                                <span className="flex-1 h-[1px] bg-border" />
                            </div>

                            <h3 className="font-serif text-3xl md:text-4xl text-ivory mb-4 leading-tight">
                                {activeProject.title}
                            </h3>

                            <p className="text-ivory-muted text-base leading-relaxed mb-8 max-w-lg">
                                {activeProject.description}
                            </p>

                            {/* Action buttons */}
                            <div className="flex items-center gap-4">
                                <a
                                    href={activeProject.live}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-accent text-accent text-sm font-medium hover:bg-accent hover:text-surface transition-all duration-300"
                                    aria-label={`View ${activeProject.title} live demo`}
                                >
                                    Live Demo
                                    <FiExternalLink className="text-xs group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                                </a>
                                <a
                                    href={activeProject.repo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full border border-border text-ivory-muted text-sm font-medium hover:border-ivory hover:text-ivory transition-all duration-300"
                                    aria-label={`View ${activeProject.title} source on GitHub`}
                                >
                                    Source Code
                                    <FaGithub className="text-sm group-hover:rotate-12 transition-transform" />
                                </a>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            {/* View More */}
            <div className="mt-20 flex justify-center">
                <a
                    href="https://github.com/dasouvik122005"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-3 px-6 py-3 text-ivory-muted border border-border rounded-full font-medium text-sm hover:border-accent hover:text-accent transition-all duration-300"
                >
                    View More on <FaGithub className="text-lg group-hover:rotate-12 transition-transform" />
                </a>
            </div>

        </section>
    );
};

export default Projects;
