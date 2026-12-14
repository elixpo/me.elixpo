import React from 'react';
import { motion } from 'framer-motion';
import {
    FaGithub,
    FaReact,
    FaPython,
    FaHtml5,
    FaCss3Alt,
    FaGitAlt,
    FaJava,
    FaLinux,
    FaJsSquare
} from 'react-icons/fa';
import { skillCategories } from '../data/skills';

const marqueeIcons = [
    { icon: FaReact, name: 'React' },
    { icon: FaJsSquare, name: 'JavaScript' },
    { icon: FaPython, name: 'Python' },
    { icon: FaHtml5, name: 'HTML5' },
    { icon: FaCss3Alt, name: 'CSS3' },
    { icon: FaGitAlt, name: 'Git' },
    { icon: FaJava, name: 'Java' },
    { icon: FaLinux, name: 'Linux' }
];

const Skills = () => {

    return (
        <section id="skills" className="py-4">

            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-12"
            >
                <span className="section-number">01</span>
                <h2 className="section-heading mt-2">Skills & Expertise</h2>
            </motion.div>

            {/* ── Skill Marquee — Elegant text scroll ── */}
            <div
                className="w-full mb-14 py-4 overflow-hidden"
                style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)' }}
            >
                <motion.div
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ ease: "linear", duration: 40, repeat: Infinity }}
                    className="flex shrink-0 items-center w-max"
                >
                    {[...Array(2)].map((_, idx) => (
                        <div key={idx} className="flex gap-12 md:gap-24 items-center shrink-0 pr-12 md:pr-24">
                            {marqueeIcons.map(item => (
                                <div key={`${idx}-${item.name}`} title={item.name} className="group text-ivory-dim hover:text-accent transition-colors duration-300 cursor-default">
                                    {React.createElement(item.icon, { className: "text-4xl md:text-5xl transition-transform duration-300 group-hover:scale-110" })}
                                </div>
                            ))}
                        </div>
                    ))}
                </motion.div>
            </div>

            {/* ── Skills by Category ── */}
            <div className="space-y-2 md:space-y-3">
                {skillCategories.map((cat, i) => (
                    <motion.div
                        key={cat.label}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.06 }}
                        className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 py-1.5"
                    >
                        <span className="font-serif text-base md:text-lg italic text-accent w-28 shrink-0">{cat.label}</span>
                        <div className="flex flex-wrap gap-2">
                            {cat.skills.map(skill => (
                                <span
                                    key={skill}
                                    className="font-code text-xs font-medium px-3 py-1.5 rounded-full border border-border text-ivory-muted bg-surface-raised hover:border-accent/40 hover:text-accent transition-all duration-300"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>


            {/* ── GitHub Stats ── */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center mt-20"
            >
                <div className="flex items-center justify-center gap-3 mb-8">
                    <FaGithub className="text-ivory text-2xl" />
                    <h3 className="font-serif text-2xl md:text-3xl text-ivory italic">GitHub Contributions</h3>
                </div>

                <div className="w-full flex justify-center bg-surface-card border border-border p-2 md:p-4 rounded-2xl overflow-x-auto relative">
                    <GitHubGraph src="https://ghchart.rshah.org/C4703F/dasouvik122005" />
                </div>
            </motion.div>

        </section>
    );
};

/* Internal component for GitHub graph with skeleton */
const GitHubGraph = ({ src }) => {
    const [isLoaded, setIsLoaded] = React.useState(false);

    return (
        <div className="relative w-full min-h-[150px] flex justify-center items-center">
            {!isLoaded && (
                <div className="absolute inset-0 skeleton-shimmer rounded-xl" />
            )}
            <img
                id="github-contribution-graph"
                src={src}
                alt="GitHub Contribution Graph"
                className={`w-full min-w-[700px] h-auto transition-opacity duration-500 ${isLoaded ? 'opacity-90' : 'opacity-0'}`}
                fetchPriority="high"
                onLoad={() => setIsLoaded(true)}
            />
        </div>
    );
};

export default Skills;
