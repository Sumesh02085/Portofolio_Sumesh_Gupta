import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import profileImg from '../assets/profile.jpg';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        // Simple reveal animation on scroll for the section
        const el = sectionRef.current;
        gsap.fromTo(
            el.querySelectorAll('.reveal-up'),
            { opacity: 0, y: 50 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 80%',
                }
            }
        );
    }, []);

    return (
        <section
            id="about"
            ref={sectionRef}
            data-scroll-section
            style={{
                padding: '100px 5%',
                minHeight: '100vh',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
            }}
        >
            <div className="reveal-up" style={{ marginBottom: '60px' }}>
                <h2 style={{ fontSize: '3rem', color: 'var(--text-main)', marginBottom: '10px' }}>
                    <span className="text-gradient">About</span> Me
                </h2>
                <div style={{ width: '60px', height: '4px', background: 'var(--neon-blue)', borderRadius: '2px' }} />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '50px', alignItems: 'center' }}>

                {/* Profile Image Column */}
                <motion.div
                    className="reveal-up glow-purple"
                    whileHover={{ scale: 1.02 }}
                    style={{
                        flex: '1 1 300px',
                        maxWidth: '400px',
                        aspectRatio: '1',
                        borderRadius: '20px',
                        background: 'linear-gradient(145deg, rgba(20,20,20,1) 0%, rgba(30,30,30,1) 100%)',
                        border: '1px solid var(--electric-purple)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                >
                    <img
                        src={`${profileImg}?v=3`}
                        alt="Sumesh Gupta"
                        style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '18px' }}
                    />
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'radial-gradient(circle at center, rgba(138,43,226,0.2) 0%, transparent 70%)',
                        pointerEvents: 'none'
                    }} />
                </motion.div>

                {/* Text & Timeline Column */}
                <div style={{ flex: '2 1 500px' }}>
                    <p className="reveal-up" style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '40px', lineHeight: 1.8 }}>
                        B.Tech CSE student at Lovely Professional University. Passionate about Data Science,
                        Data Structures & Algorithms, and building real-world software solutions that make an impact.
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>

                        {/* Education Card */}
                        <motion.div
                            className="reveal-up glass hover-target"
                            whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0, 240, 255, 0.1)' }}
                            style={{ padding: '30px', borderTop: '2px solid var(--neon-blue)' }}
                        >
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                🎓 Education
                            </h3>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                                <li>
                                    <strong style={{ color: 'var(--text-main)' }}>B.Tech CSE</strong> (CGPA: 6.9)<br />
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>LPU (2023–Present)</span>
                                </li>
                                <li>
                                    <strong style={{ color: 'var(--text-main)' }}>Intermediate</strong><br />
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>62%</span>
                                </li>
                                <li>
                                    <strong style={{ color: 'var(--text-main)' }}>Matriculation</strong><br />
                                    <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>82%</span>
                                </li>
                            </ul>
                        </motion.div>

                        {/* Training Card */}
                        <motion.div
                            className="reveal-up glass hover-target"
                            whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(138, 43, 226, 0.1)' }}
                            style={{ padding: '30px', borderTop: '2px solid var(--electric-purple)' }}
                        >
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                💼 Training
                            </h3>
                            <div>
                                <strong style={{ color: 'var(--text-main)' }}>Student Report Card System</strong><br />
                                <span style={{ color: 'var(--neon-blue)', display: 'inline-block', marginTop: '10px', padding: '4px 10px', borderRadius: '12px', background: 'rgba(0, 240, 255, 0.1)', fontSize: '0.8rem' }}>C++</span>
                                <span style={{ color: 'var(--neon-blue)', display: 'inline-block', marginTop: '10px', marginLeft: '10px', padding: '4px 10px', borderRadius: '12px', background: 'rgba(0, 240, 255, 0.1)', fontSize: '0.8rem' }}>OOPs</span>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
