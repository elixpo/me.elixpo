import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import ScrollProgressBar from './components/ScrollProgressBar';
import CursorGlow from './components/CursorGlow';
import Footer from './components/Footer';
import SocialModal from './components/SocialModal';
import Home from './pages/Home';
import BlogPage from './pages/BlogPage';
import CertificationsPage from './pages/CertificationsPage';

const AnimatedRoutes = ({ setIsSocialModalOpen }) => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <Home setIsSocialModalOpen={setIsSocialModalOpen} />
            </motion.div>
          }
        />
        <Route
          path="/blogs"
          element={
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <BlogPage />
            </motion.div>
          }
        />
        <Route
          path="/certifications"
          element={
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
            >
              <CertificationsPage />
            </motion.div>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const [isSocialModalOpen, setIsSocialModalOpen] = useState(false);

  return (
    <Router>
      <div className="relative min-h-screen bg-surface text-ivory font-body overflow-x-hidden">
        {/* Paper Grain Texture Overlay */}
        <div className="paper-grain" aria-hidden="true" />

        <ScrollProgressBar />
        <CursorGlow />
        <SocialModal isOpen={isSocialModalOpen} onClose={() => setIsSocialModalOpen(false)} />

        <div className="relative z-10">
          <Navbar onOpenSocials={() => setIsSocialModalOpen(true)} />
          <AnimatedRoutes setIsSocialModalOpen={setIsSocialModalOpen} />
          <Footer />
        </div>
      </div>
    </Router>
  )
}

export default App;
