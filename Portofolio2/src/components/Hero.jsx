import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import gsap from 'gsap';

const Hero = () => {
    const heroRef = useRef(null);

    useEffect(() => {
        // Basic parallax effect via GSAP
        const ctx = gsap.context(() => {
            gsap.to('.hero-bg', {
                yPercent: 30,
                ease: 'none',
                scrollTrigger: {
                    trigger: heroRef.current,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }, heroRef);
        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={heroRef}
            id="home"
            data-scroll-section
            style={{
                position: 'relative',
                height: '100vh',
                minHeight: '800px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden',
                padding: '0 5%'
            }}
        >
            {/* Animated gradient background */}
            <div
                className="hero-bg"
                style={{
                    position: 'absolute',
                    top: '-20%',
                    left: '-10%',
                    width: '120%',
                    height: '140%',
                    background: 'radial-gradient(circle at center, rgba(138,43,226,0.15) 0%, rgba(0,240,255,0.05) 40%, var(--bg-dark) 70%)',
                    zIndex: 0,
                    opacity: 0.8
                }}
            />

            {/* Premium Aurora Glow */}
            <motion.div
                animate={{
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3],
                    rotate: [0, 90, 0]
                }}
                transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: 'linear'
                }}
                style={{
                    position: 'absolute',
                    width: '600px',
                    height: '600px',
                    background: 'radial-gradient(circle, var(--electric-purple) 0%, transparent 70%)',
                    filter: 'blur(120px)',
                    top: '10%',
                    left: '20%',
                    zIndex: 0,
                    opacity: 0.4
                }}
            />
            <motion.div
                animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.2, 0.4, 0.2],
                    x: [0, 100, 0]
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: 'easeInOut'
                }}
                style={{
                    position: 'absolute',
                    width: '500px',
                    height: '500px',
                    background: 'radial-gradient(circle, var(--neon-blue) 0%, transparent 70%)',
                    filter: 'blur(100px)',
                    bottom: '10%',
                    right: '10%',
                    zIndex: 0,
                    opacity: 0.3
                }}
            />
            {/* Floating particles (CSS static ones for performance, could use Framer Motion) */}
            {[...Array(5)].map((_, i) => (
                <motion.div
                    key={i}
                    animate={{
                        y: [0, -20, 0],
                        x: [0, 10, 0],
                    }}
                    transition={{
                        duration: 5 + i * 2,
                        repeat: Infinity,
                        ease: 'easeInOut'
                    }}
                    style={{
                        position: 'absolute',
                        width: `${100 + i * 50}px`,
                        height: `${100 + i * 50}px`,
                        borderRadius: '50%',
                        background: i % 2 === 0 ? 'rgba(0,240,255,0.03)' : 'rgba(138,43,226,0.03)',
                        filter: 'blur(50px)',
                        top: `${20 + i * 15}%`,
                        left: `${10 + i * 20}%`,
                        zIndex: 0
                    }}
                />
            ))}

            <div style={{ zIndex: 10, maxWidth: '800px', width: '100%' }}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                >
                    <h2 style={{ color: 'var(--neon-blue)', fontSize: '1.5rem', marginBottom: '10px' }} className="font-poppins">
                        Hi, I'm
                    </h2>
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        style={{
                            fontSize: 'clamp(3.5rem, 10vw, 6.5rem)',
                            lineHeight: 1.05,
                            letterSpacing: '-0.05em',
                            marginBottom: '30px'
                        }}
                        className="text-gradient"
                    >
                        Sumesh Gupta
                    </motion.h1>

                    <div style={{ height: '60px', marginBottom: '30px' }}>
                        <TypeAnimation
                            sequence={[
                                'Data Science Student',
                                2000,
                                'Aspiring Full Stack Developer',
                                2000,
                                'Problem Solver',
                                2000,
                            ]}
                            wrapper="h3"
                            speed={50}
                            style={{
                                fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
                                color: 'var(--text-muted)',
                                fontFamily: 'var(--font-poppins)'
                            }}
                            repeat={Infinity}
                        />
                    </div>

                    <p style={{
                        fontSize: '1.1rem',
                        color: 'var(--text-muted)',
                        maxWidth: '600px',
                        marginBottom: '40px'
                    }}>
                        Building data-driven solutions and modern web experiences with a focus on clean, minimal, and premium interactive design.
                    </p>

                    <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
                        <motion.a
                            href="#projects"
                            className="hover-target glow-blue uppercase"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                padding: '12px 30px',
                                background: 'rgba(0, 240, 255, 0.1)',
                                border: '1px solid var(--neon-blue)',
                                color: 'var(--neon-blue)',
                                borderRadius: '30px',
                                fontWeight: 600,
                                letterSpacing: '1px',
                                display: 'inline-block'
                            }}
                        >
                            View Projects
                        </motion.a>
                        <motion.a
                            href="/Sumesh_Gupta_CV.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover-target glow-purple uppercase glass"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            style={{
                                padding: '12px 30px',
                                color: 'var(--text-main)',
                                borderRadius: '30px',
                                fontWeight: 600,
                                letterSpacing: '1px',
                                display: 'inline-block'
                            }}
                        >
                            Download CV
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            {/* Elegant Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 1 }}
                style={{
                    position: 'absolute',
                    bottom: '50px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px'
                }}
            >
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '2px', textTransform: 'uppercase' }}>Scroll</span>
                <div style={{ width: '1px', height: '40px', background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                    <motion.div
                        animate={{ y: [-40, 40] }}
                        transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                        style={{ width: '100%', height: '50%', background: 'var(--electric-purple)' }}
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
