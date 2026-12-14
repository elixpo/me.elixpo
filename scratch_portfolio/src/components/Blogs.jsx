import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiAlertCircle } from 'react-icons/fi';
import { Link } from 'react-router-dom';

/*
 * 📝 JUST PASTE YOUR BLOG LINKS HERE!
 * The app will automatically fetch the title, description, and image from the links.
 */
export const blogLinks = [
    "https://medium.com/@dasouvik122005/why-most-beginners-fail-in-ai-ml-and-how-to-actually-become-good-at-it-ccc4c5343bdc?sharedUserId=dasouvik122005",
    "https://medium.com/@dasouvik122005/being-an-outsider-engineering-student-far-from-home-but-slowly-building-one-51a99f0bc96d?sharedUserId=dasouvik122005",
    "https://medium.com/@dasouvik122005/how-i-built-scamshield-an-ai-powered-system-that-detects-fake-job-recruiters-before-you-click-48342746d760?sharedUserId=dasouvik122005",
     "https://medium.com/@dasouvik122005/the-age-of-agentic-ai-why-2025-is-the-year-machines-started-doing-not-just-saying-c30ba4ba2cc8?sharedUserId=dasouvik122005"
];

/*
 * Auto-fetching Compact Card Component
 */
const LinkPreviewCard = ({ url, index }) => {
    // ... [same code as before]
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`https://api.microlink.io/?url=${encodeURIComponent(url)}`);
                const result = await response.json();
                if (result.status === 'success') {
                    setData(result.data);
                } else {
                    setError(true);
                }
            } catch (err) {
                console.error("Error fetching link preview:", err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [url]);

    // Loading Skeleton - Compact
    if (loading) {
        return (
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-row gap-4 sm:gap-6 p-3 sm:p-4 rounded-2xl border border-border/50 bg-surface-card/30 items-center"
            >
                <div className="w-24 h-20 sm:w-32 sm:h-24 rounded-xl skeleton-shimmer shrink-0" />
                <div className="flex-1 space-y-2 sm:space-y-3 overflow-hidden">
                    <div className="w-16 h-3 skeleton-shimmer rounded-full" />
                    <div className="w-full h-4 sm:h-5 skeleton-shimmer rounded-md" />
                    <div className="w-3/4 h-4 sm:h-5 skeleton-shimmer rounded-md" />
                </div>
            </motion.div>
        );
    }

    // Error State
    if (error || !data) {
        return null; // hide gracefully if error
    }

    return (
        <motion.a
            href={data.url || url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            className="group flex flex-row items-center gap-4 sm:gap-6 p-3 sm:p-4 rounded-2xl border border-transparent hover:border-border hover:bg-surface-card transition-all duration-300 relative"
        >
            {/* Compact Image */}
            <div className="relative w-24 h-20 sm:w-32 sm:h-24 shrink-0 overflow-hidden rounded-xl bg-surface">
                {data.image?.url ? (
                    <img
                        src={data.image.url}
                        alt={data.title}
                        className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-surface-raised text-ivory-dim font-serif italic text-sm sm:text-base text-center px-2">
                        {data.publisher || 'Blog'}
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="flex flex-col flex-1 py-1 pr-2 sm:pr-6 w-full overflow-hidden">
                <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                    {data.logo?.url && (
                        <img src={data.logo.url} alt="Logo" className="w-3.5 h-3.5 rounded-full grayscale opacity-70 group-hover:opacity-100 transition-opacity shrink-0" />
                    )}
                    <span className="font-code text-[10px] text-ivory-dim uppercase tracking-widest font-medium truncate">
                        {data.publisher || 'Article'}
                    </span>
                </div>

                <h3 className="text-base sm:text-xl font-serif text-ivory group-hover:text-accent transition-colors line-clamp-2 leading-tight">
                    {data.title || 'Untitled Article'}
                </h3>
            </div>

            {/* Hover Arrow */}
            <div className="hidden md:flex absolute right-6 text-accent opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                <FiExternalLink className="text-xl" />
            </div>
        </motion.a>
    );
};

const Blogs = ({ limit, showHeader = true }) => {
    const displayedLinks = limit ? blogLinks.slice(0, limit) : blogLinks;

    return (
        <section id="blogs" className={showHeader ? "py-4" : "py-0"}>
            {/* Section Header */}
            {showHeader && (
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-12"
                >
                    <span className="section-number">05</span>
                    <h2 className="section-heading mt-2">Blogs</h2>
                </motion.div>
            )}

            {/* Compact List Design */}
            {displayedLinks.length > 0 ? (
                <div className="flex flex-col gap-2">
                    {displayedLinks.map((url, index) => (
                        <LinkPreviewCard key={url + index} url={url} index={index} />
                    ))}
                </div>
            ) : (
                /* Empty State (when no links are added yet) */
                <div className="flex flex-col items-center justify-center p-12 border border-dashed border-border rounded-2xl bg-surface-card/30">
                    <p className="text-ivory-dim font-serif italic text-lg mb-2">No blogs added yet.</p>
                    <p className="text-ivory-muted text-sm font-code">Add URLs to the `blogLinks` array in Blogs.jsx</p>
                </div>
            )}

            {/* View More Button */}
            {limit && blogLinks.length > limit && (
                <div className="mt-10 flex justify-center">
                    <Link
                        to="/blogs"
                        className="group inline-flex items-center gap-3 px-7 py-3 text-ivory border border-border rounded-full font-medium text-sm hover:border-accent hover:text-accent transition-all duration-300"
                    >
                        View all blogs
                        <FiExternalLink className="text-base group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                </div>
            )}
        </section>
    );
};

export default Blogs;
