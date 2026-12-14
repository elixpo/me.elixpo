import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import Blogs from '../components/Blogs';
import { motion } from 'framer-motion';
import SEO from '../components/SEO';

const BlogPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <main className="min-h-screen pt-32 pb-20 max-w-5xl mx-auto px-6 md:px-8">
            <SEO
                title="Publications & Blogs | Souvik Das"
                description="Read my latest technical articles on Medium and Hashnode regarding React, Machine Learning, and web development."
                keywords="Tech Blogs, Medium, Web Development, Machine Learning, ReactJS, Souvik Das Articles"
                url="/blogs"
            />
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="mb-12"
            >
                <Link to="/" className="inline-flex items-center gap-2 text-ivory-dim hover:text-accent transition-colors font-code text-sm uppercase tracking-wider">
                    <FiArrowLeft /> Back to Home
                </Link>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-serif text-ivory mb-16"
            >
                All Blogs
            </motion.h1>

            <Blogs showHeader={false} />
        </main>
    );
};

export default BlogPage;
