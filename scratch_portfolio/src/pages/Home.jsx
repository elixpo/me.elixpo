import React, { Suspense, lazy } from 'react';
import SEO from '../components/SEO';

// Lazy load components for performance
const Hero = lazy(() => import('../components/Hero'));
const Skills = lazy(() => import('../components/Skills'));
const Projects = lazy(() => import('../components/Projects'));
const Education = lazy(() => import('../components/Education'));
const Blogs = lazy(() => import('../components/Blogs'));
const Certifications = lazy(() => import('../components/Certifications'));
const Publications = lazy(() => import('../components/Publications'));
const Contact = lazy(() => import('../components/Contact'));

const Home = ({ setIsSocialModalOpen }) => {
    return (
        <main>
          <SEO
            title="Souvik Das | Frontend Developer & ML Engineer"
            description="Frontend Developer and ML Engineer based in Kolkata. Explore my projects, skills, and technical articles."
            keywords="Souvik Das, Frontend Developer, ML Engineer, React Developer, Portfolio, Web Developer, JIS University, Machine Learning, Kolkata, India"
            url="/"
          />
          <Suspense fallback={<div className="h-screen" />}>
            <Hero onOpenSocials={() => setIsSocialModalOpen(true)} />
          </Suspense>
          <div className="max-w-5xl mx-auto px-6 md:px-8 pb-12 pt-8">
            <Suspense fallback={<div className="h-40 rounded-2xl bg-surface-raised animate-pulse m-8" />}>
              <Skills />
            </Suspense>
            <div className="editorial-divider" />
            <Suspense fallback={<div className="h-40 rounded-2xl bg-surface-raised animate-pulse m-8" />}>
              <Projects />
            </Suspense>
            <div className="editorial-divider" />
            <Suspense fallback={<div className="h-40 rounded-2xl bg-surface-raised animate-pulse m-8" />}>
              <Education />
            </Suspense>
            <div className="editorial-divider" />
            <Suspense fallback={<div className="h-40 rounded-2xl bg-surface-raised animate-pulse m-8" />}>
              <Certifications limit={2} showHeader={true} />
            </Suspense>
            <div className="editorial-divider" />
            <Suspense fallback={<div className="h-40 rounded-2xl bg-surface-raised animate-pulse m-8" />}>
              <Blogs limit={2} showHeader={true} />
            </Suspense>
            <div className="editorial-divider" />
            <Suspense fallback={<div className="h-40 rounded-2xl bg-surface-raised animate-pulse m-8" />}>
              <Publications />
            </Suspense>
            <div className="editorial-divider" />
            <Suspense fallback={<div className="h-40 rounded-2xl bg-surface-raised animate-pulse m-8" />}>
              <Contact />
            </Suspense>
          </div>
        </main>
    );
};

export default Home;
