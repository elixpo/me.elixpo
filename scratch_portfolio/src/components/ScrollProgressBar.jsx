import React, { useEffect, useRef } from 'react';

const ScrollProgressBar = () => {
    const barRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            const total = document.documentElement.scrollHeight - window.innerHeight;
            const current = window.scrollY;
            const progress = total > 0 ? (current / total) * 100 : 0;
            if (barRef.current) {
                barRef.current.style.width = `${progress}%`;
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="fixed top-0 left-0 right-0 z-[9999] h-[2px] bg-transparent">
            <div
                ref={barRef}
                className="h-full bg-gradient-to-r from-accent/80 via-accent to-accent/60 transition-all duration-100 ease-out"
                style={{ width: '0%' }}
            />
        </div>
    );
};

export default ScrollProgressBar;
