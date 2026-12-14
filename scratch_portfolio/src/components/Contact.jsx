import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane } from 'react-icons/fa';

/* ── Warm Shiny Button ── */
const ShinySubmitButton = ({ submitting }) => {
    const btnRef = useRef(null);
    const rafRef = useRef(null);
    const startRef = useRef(null);

    useEffect(() => {
        const btn = btnRef.current;
        if (!btn) return;
        const animate = (ts) => {
            if (!startRef.current) startRef.current = ts;
            const elapsed = (ts - startRef.current) % 3000;
            const pct = (elapsed / 3000) * 200 - 50;
            btn.style.setProperty('--x', `${pct}%`);
            rafRef.current = requestAnimationFrame(animate);
        };
        rafRef.current = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(rafRef.current);
    }, []);

    return (
        <button
            ref={btnRef}
            type="submit"
            disabled={submitting}
            style={{ '--x': '-50%' }}
            className="relative mt-3 w-full py-3 px-6 rounded-xl text-sm font-medium tracking-widest uppercase bg-accent text-surface border border-accent/80 transition-all duration-300 hover:shadow-[0_0_24px_rgba(196,112,63,0.25)] disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
        >
            <span className="pointer-events-none absolute inset-0 rounded-xl" style={{ background: `radial-gradient(circle at var(--x) 50%, rgba(255,255,255,0.3) 0%, transparent 60%)`, opacity: 0.4 }} />
            <span className="relative z-10 flex items-center justify-center gap-2">
                {submitting
                    ? <><span className="w-4 h-4 rounded-full border-2 border-surface/20 border-t-surface animate-spin inline-block" /> Submitting…</>
                    : 'Submit'}
            </span>
        </button>
    );
};


const Contact = () => {
    const [status, setStatus] = useState('');

    const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzkb4ims1IdXODVkQ0dgfqApX3xz1zSa04WwUhLi2uVGH0_LybrPywV6KvLtBhQgbPd/exec';


    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Sending...');
        const params = new URLSearchParams({
            name: e.target.Name.value,
            email: e.target.Email.value,
            message: e.target.Message.value,
        });
        try {
            await fetch(APPS_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: params.toString(),
            });
            setStatus("✅ Message sent! If you don't hear back within 24 hours, please email me directly at dasouvik122005@gmail.com");
            e.target.reset();
            setTimeout(() => setStatus(''), 8000);
        } catch {
            setStatus('❌ Failed to send. Please email me directly at dasouvik122005@gmail.com');
            setTimeout(() => setStatus(''), 6000);
        }
    };

    const messages = [
        { from: 'them', text: "Hi Souvik! I love your work 👋" },
        { from: 'me', text: "Thanks! I'd love to collaborate." },
        { from: 'them', text: "Can we build something together?" },
        { from: 'me', text: "Absolutely! Drop me a message ✉️" },
    ];

    const [visibleCount, setVisibleCount] = useState(0);
    const [typing, setTyping] = useState(false);

    useEffect(() => {
        if (visibleCount >= messages.length) {
            const timer = setTimeout(() => setVisibleCount(0), 3000);
            return () => clearTimeout(timer);
        }
        setTyping(true);
        const typingTimer = setTimeout(() => {
            setTyping(false);
            setVisibleCount(v => v + 1);
        }, 1400);
        return () => clearTimeout(typingTimer);
    }, [visibleCount]);

    return (
        <section id="contact" className="py-4 relative">

            {/* Section Header */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-12"
            >
                <span className="section-number">07</span>
                <h2 className="section-heading mt-2">Get in Touch</h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

                {/* Left — Chat Animation */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="hidden lg:flex flex-col items-center justify-center py-8"
                >
                    {/* Chat window */}
                    <div className="w-full max-w-sm bg-surface-card border border-border rounded-2xl overflow-hidden shadow-xl shadow-black/10">
                        {/* Header */}
                        <div className="flex items-center gap-3 px-5 py-4 bg-surface-raised border-b border-border">
                            <div className="w-9 h-9 rounded-full bg-accent/20 flex items-center justify-center text-accent text-xs font-serif italic font-bold">SD</div>
                            <div>
                                <p className="text-sm font-medium text-ivory">Souvik Das</p>
                                <span className="text-xs text-sage flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-sage inline-block"></span> Online</span>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex flex-col gap-3 px-4 py-5 min-h-[220px]">
                            {messages.slice(0, visibleCount).map((msg, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    transition={{ duration: 0.3 }}
                                    className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <span className={`px-4 py-2 rounded-2xl text-sm max-w-[80%] leading-snug ${msg.from === 'me'
                                        ? 'bg-accent text-surface rounded-br-sm'
                                        : 'bg-surface-raised text-ivory rounded-bl-sm border border-border'
                                        }`}>
                                        {msg.text}
                                    </span>
                                </motion.div>
                            ))}

                            {/* Typing indicator */}
                            {typing && visibleCount < messages.length && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className={`flex ${messages[visibleCount]?.from === 'me' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <span className="px-4 py-3 rounded-2xl bg-surface-raised border border-border flex gap-1 items-center">
                                        {[0, 1, 2].map(d => (
                                            <motion.span key={d} className="w-1.5 h-1.5 rounded-full bg-ivory-dim"
                                                animate={{ y: [-2, 2, -2] }}
                                                transition={{ duration: 0.6, repeat: Infinity, delay: d * 0.15 }}
                                            />
                                        ))}
                                    </span>
                                </motion.div>
                            )}
                        </div>

                        {/* Input bar */}
                        <div className="px-4 py-3 bg-surface-raised border-t border-border flex items-center gap-3">
                            <div className="flex-1 bg-surface rounded-full px-4 py-2 text-xs text-ivory-dim border border-border">Type a message…</div>
                            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-surface">
                                <FaPaperPlane className="text-[10px]" />
                            </div>
                        </div>
                    </div>

                    <p className="text-ivory-dim text-sm mt-6 text-center max-w-xs">
                        I respond within <span className="text-accent font-medium">24 hours</span>. Let's talk!
                    </p>
                    <div className="mt-4 flex flex-col items-center text-center gap-1">
                        <p className="text-xs text-ivory-muted flex items-center gap-1.5 font-code">
                            <span className="w-1.5 h-1.5 rounded-full bg-sage inline-block"></span>
                            Kolkata, West Bengal, India
                        </p>
                    </div>
                </motion.div>

                {/* Right — Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="p-8 rounded-2xl bg-surface-card border border-border"
                >
                    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                        <h4 className="font-serif text-lg text-ivory mb-2 italic">Send me a message</h4>
                        <div className="flex flex-col md:flex-row gap-4">
                            <div className="flex-1">
                                <label className="text-sm font-medium mb-1 block text-ivory-muted">Your Name <span className="text-accent">*</span></label>
                                <input required type="text" name="Name" placeholder="John Doe"
                                    className="w-full bg-surface border border-border rounded-xl px-4 py-2.5 outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-colors text-ivory placeholder:text-ivory-dim text-sm" />
                            </div>
                            <div className="flex-1">
                                <label className="text-sm font-medium mb-1 block text-ivory-muted">Email Address <span className="text-accent">*</span></label>
                                <input required type="email" name="Email" placeholder="john@example.com"
                                    className="w-full bg-surface border border-border rounded-xl px-4 py-2.5 outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-colors text-ivory placeholder:text-ivory-dim text-sm" />
                            </div>
                        </div>
                        <div>
                            <label className="text-sm font-medium mb-1 block text-ivory-muted">Message <span className="text-accent">*</span></label>
                            <textarea required rows="5" name="Message" placeholder="How can I help you?"
                                className="w-full bg-surface border border-border rounded-xl px-4 py-3 outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-colors resize-none min-h-[120px] text-ivory placeholder:text-ivory-dim text-sm" />
                        </div>

                        <ShinySubmitButton submitting={status === 'Sending...'} />

                        {status && status !== 'Sending...' && (
                            <p className="text-center text-sage font-medium mt-1 text-sm">{status}</p>
                        )}
                    </form>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
