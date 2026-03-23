import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const AnimatedCounter = ({ end, duration, label, color }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (isInView) {
            let startTime = null;
            const animation = (currentTime) => {
                if (!startTime) startTime = currentTime;
                const progress = Math.min((currentTime - startTime) / duration, 1);

                // ease out cubic
                const easeOut = 1 - Math.pow(1 - progress, 3);
                setCount(Math.floor(easeOut * end));

                if (progress < 1) {
                    requestAnimationFrame(animation);
                }
            };
            const rAF = requestAnimationFrame(animation);
            return () => cancelAnimationFrame(rAF);
        }
    }, [isInView, end, duration]);

    return (
        <motion.div
            ref={ref}
            className="glass hover-target"
            whileHover={{ y: -10, boxShadow: `0 10px 30px ${color}33` }}
            style={{
                flex: '1 1 250px',
                padding: '50px 30px',
                textAlign: 'center',
                borderTop: `2px solid ${color}`,
                borderRadius: '24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            <div
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '100px',
                    height: '100px',
                    background: color,
                    filter: 'blur(60px)',
                    opacity: 0.2,
                    zIndex: 0
                }}
            />

            <div style={{ position: 'relative', zIndex: 1, fontSize: '4rem', fontWeight: 700, fontFamily: 'var(--font-poppins)', color: 'var(--text-main)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {count}<span style={{ color: color }}>+</span>
            </div>
            <div style={{ position: 'relative', zIndex: 1, fontSize: '1.2rem', color: 'var(--text-muted)', marginTop: '10px' }}>
                {label}
            </div>
        </motion.div>
    );
};

const Achievements = () => {
    return (
        <section
            id="achievements"
            data-scroll-section
            style={{
                padding: '100px 5%',
                background: 'var(--bg-darker)',
                position: 'relative',
                overflow: 'hidden'
            }}
        >
            <div style={{ marginBottom: '80px', textAlign: 'center' }}>
                <h2 style={{ fontSize: '3rem', color: 'var(--text-main)', marginBottom: '10px' }}>
                    My <span className="text-gradient-alt">Achievements</span>
                </h2>
                <div style={{ width: '60px', height: '4px', background: 'var(--electric-purple)', borderRadius: '2px', margin: '0 auto' }} />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '30px', justifyContent: 'center', maxWidth: '900px', margin: '0 auto' }}>
                <AnimatedCounter
                    end={150}
                    duration={2000}
                    label="LeetCode Problems Solved"
                    color="var(--neon-blue)"
                />
                <AnimatedCounter
                    end={3}
                    duration={1500}
                    label="HackerRank Stars"
                    color="var(--electric-green)"
                />
            </div>
        </section>
    );
};

export default Achievements;
