import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const skills = [
    { name: 'C++', level: 90, color: 'var(--neon-blue)' },
    { name: 'Java', level: 85, color: 'var(--electric-purple)' },
    { name: 'SQL / MySQL', level: 80, color: 'var(--neon-blue)' },
    { name: 'Python (NumPy, Pandas)', level: 75, color: 'var(--electric-purple)' },
    { name: 'DSA', level: 85, color: 'var(--electric-green)' }
];

const tools = ['Power BI', 'Excel', 'PowerPoint', 'AutoCAD', 'Linux', 'VS Code', 'Jupyter Notebook'];
const softSkills = ['Problem Solving', 'Leadership', 'Team Collaboration', 'Adaptability'];

const Skills = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const el = sectionRef.current;

        // Progress bar animations
        const progressBars = el.querySelectorAll('.progress-fill');
        progressBars.forEach((bar) => {
            const width = bar.getAttribute('data-width');
            gsap.fromTo(bar,
                { width: '0%' },
                {
                    width: `${width}%`,
                    duration: 1.5,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: bar,
                        start: 'top 85%'
                    }
                }
            );
        });

        // Reveal animations
        gsap.fromTo(el.querySelectorAll('.skill-reveal'),
            { opacity: 0, y: 30 },
            {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.1,
                scrollTrigger: {
                    trigger: el,
                    start: 'top 80%'
                }
            }
        );
    }, []);

    return (
        <section
            id="skills"
            ref={sectionRef}
            data-scroll-section
            style={{
                padding: '100px 5%',
                minHeight: '100vh',
                background: 'var(--bg-darker)'
            }}
        >
            <div className="skill-reveal" style={{ marginBottom: '60px', textAlign: 'center' }}>
                <h2 style={{ fontSize: '3rem', color: 'var(--text-main)', marginBottom: '10px' }}>
                    Technical <span className="text-gradient">Skills</span>
                </h2>
                <div style={{ width: '60px', height: '4px', background: 'var(--electric-purple)', borderRadius: '2px', margin: '0 auto' }} />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '50px', justifyContent: 'center' }}>

                {/* Technical/Languages */}
                <div style={{ flex: '1 1 400px', maxWidth: '600px' }}>
                    <h3 className="skill-reveal" style={{ fontSize: '1.8rem', marginBottom: '30px', color: 'var(--text-main)' }}>
                        Languages & Core
                    </h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                        {skills.map((skill, index) => (
                            <div key={index} className="skill-reveal hover-target">
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ fontWeight: 600 }}>{skill.name}</span>
                                    <span style={{ color: skill.color }}>{skill.level}%</span>
                                </div>
                                <div
                                    style={{
                                        height: '10px',
                                        background: 'rgba(255,255,255,0.05)',
                                        borderRadius: '5px',
                                        overflow: 'hidden'
                                    }}
                                >
                                    <div
                                        className="progress-fill"
                                        data-width={skill.level}
                                        style={{
                                            height: '100%',
                                            background: skill.color,
                                            borderRadius: '5px',
                                            boxShadow: `0 0 10px ${skill.color}`
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Tools & Soft Skills */}
                <div style={{ flex: '1 1 300px', maxWidth: '500px', display: 'flex', flexDirection: 'column', gap: '40px' }}>

                    <div>
                        <h3 className="skill-reveal" style={{ fontSize: '1.8rem', marginBottom: '20px', color: 'var(--text-main)' }}>
                            Tools & Platforms
                        </h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
                            {tools.map((tool, index) => (
                                <motion.span
                                    key={index}
                                    className="skill-reveal glass hover-target glow-blue"
                                    whileHover={{ y: -5, scale: 1.05 }}
                                    style={{
                                        padding: '10px 20px',
                                        borderRadius: '20px',
                                        fontSize: '0.9rem',
                                        fontWeight: 500,
                                        cursor: 'none'
                                    }}
                                >
                                    {tool}
                                </motion.span>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="skill-reveal" style={{ fontSize: '1.8rem', marginBottom: '20px', color: 'var(--text-main)' }}>
                            Soft Skills 🧠
                        </h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px' }}>
                            {softSkills.map((skill, index) => (
                                <motion.span
                                    key={index}
                                    className="skill-reveal glass hover-target glow-purple"
                                    whileHover={{ y: -5, scale: 1.05 }}
                                    style={{
                                        padding: '10px 20px',
                                        borderRadius: '20px',
                                        fontSize: '0.9rem',
                                        fontWeight: 500,
                                        color: 'var(--text-muted)'
                                    }}
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Skills;
