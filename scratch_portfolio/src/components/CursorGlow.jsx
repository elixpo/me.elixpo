import React, { useEffect, useRef } from 'react';

const CursorGlow = () => {
    const glowRef = useRef(null);

    useEffect(() => {
        const el = glowRef.current;
        if (!el) return;

        const onMove = (e) => {
            el.style.left = `${e.clientX}px`;
            el.style.top = `${e.clientY}px`;
            el.style.opacity = '1';
        };
        const onLeave = () => { el.style.opacity = '0'; };
        const onEnter = () => { el.style.opacity = '1'; };

        window.addEventListener('mousemove', onMove);
        document.addEventListener('mouseleave', onLeave);
        document.addEventListener('mouseenter', onEnter);

        return () => {
            window.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseleave', onLeave);
            document.removeEventListener('mouseenter', onEnter);
        };
    }, []);

    return (
        <div
            ref={glowRef}
            className="pointer-events-none fixed z-[9998] hidden md:block"
            style={{
                left: -200,
                top: -200,
                transform: 'translate(-50%, -50%)',
                width: 300,
                height: 300,
                background: 'radial-gradient(circle, rgba(196,112,63,0.06) 0%, rgba(196,112,63,0.02) 40%, transparent 70%)',
                borderRadius: '50%',
                transition: 'opacity 0.3s ease',
                opacity: 0,
            }}
        />
    );
};

export default CursorGlow;
