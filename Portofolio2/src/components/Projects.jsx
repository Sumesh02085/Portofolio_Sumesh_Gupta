import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { BiLinkExternal, BiLogoGithub } from 'react-icons/bi';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projectList = [
    {
        title: 'Booking Express',
        description: 'A fully responsive cab booking UI focusing on premium UX and modern layout design, designed initially in Figma and developed into a functional interface.',
        tech: ['React', 'Figma', 'CSS Modules', 'Framer Motion'],
        github: '#',
        live: '#',
        color: 'var(--neon-blue)'
    },
    {
        title: 'Market Segment Dashboard',
        description: 'An advanced Power BI dashboard providing deep data insights. Features over 50+ DAX measures, AI visuals, and real-time data tracking for market analysis.',
        tech: ['Power BI', 'NumPy', 'Pandas', 'DAX', 'Python'],
        github: '#',
        live: '#',
        color: 'var(--electric-purple)'
    }
];

const ProjectCard = ({ project }) => {
    const ref = useRef(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        // Calculate mouse position relative to center of card (-0.5 to 0.5)
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="project-card hover-target"
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
                perspective: "1000px"
            }}
        >
            <motion.div
                className="glass"
                style={{
                    padding: '40px 30px',
                    borderRadius: '24px',
                    borderTop: `2px solid ${project.color}`,
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    overflow: 'hidden',
                    height: '100%',
                    transform: 'translateZ(50px)', // Pushes the glass layer forward
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
                }}
            >
                {/* Abstract floating shape that reacts stronger to parallax */}
                <motion.div
                    style={{
                        position: 'absolute',
                        top: '-20%',
                        right: '-20%',
                        width: '150px',
                        height: '150px',
                        background: project.color,
                        filter: 'blur(80px)',
                        opacity: 0.2,
                        zIndex: -1,
                        x: useTransform(mouseXSpring, [-0.5, 0.5], [30, -30]),
                        y: useTransform(mouseYSpring, [-0.5, 0.5], [30, -30])
                    }}
                />

                <h3 style={{ fontSize: '1.8rem', marginBottom: '15px', color: 'var(--text-main)' }}>
                    {project.title}
                </h3>

                <p style={{ color: 'var(--text-muted)', marginBottom: '25px', lineHeight: 1.6, flexGrow: 1, position: 'relative', zIndex: 1 }}>
                    {project.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '30px', position: 'relative', zIndex: 1 }}>
                    {project.tech.map((t, i) => (
                        <span
                            key={i}
                            style={{
                                fontSize: '0.8rem',
                                color: project.color,
                                background: 'rgba(255,255,255,0.03)',
                                padding: '4px 10px',
                                borderRadius: '12px',
                                border: '1px solid rgba(255,255,255,0.05)'
                            }}
                        >
                            {t}
                        </span>
                    ))}
                </div>

                <div style={{ display: 'flex', gap: '15px', position: 'relative', zIndex: 1 }}>
                    <motion.a
                        href={project.github}
                        whileHover={{ scale: 1.1, color: project.color }}
                        className="hover-target"
                        style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text-muted)', transition: 'color 0.3s' }}
                    >
                        <BiLogoGithub size={24} /> <span>Code</span>
                    </motion.a>
                    <motion.a
                        href={project.live}
                        whileHover={{ scale: 1.1, color: project.color }}
                        className="hover-target"
                        style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text-muted)', transition: 'color 0.3s' }}
                    >
                        <BiLinkExternal size={24} /> <span>Live Demo</span>
                    </motion.a>
                </div>
            </motion.div>
        </motion.div>
    );
};

const Projects = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const el = sectionRef.current;
        gsap.fromTo(el.querySelectorAll('.project-card'),
            { opacity: 0, y: 100 },
            {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 70%'
                }
            }
        );
    }, []);

    return (
        <section
            id="projects"
            ref={sectionRef}
            style={{
                padding: '100px 5%',
                minHeight: '100vh',
                background: 'transparent'
            }}
        >
            <div style={{ marginBottom: '80px' }}>
                <h2 style={{ fontSize: '3rem', color: 'var(--text-main)', marginBottom: '10px' }}>
                    Featured <span className="text-gradient">Projects</span>
                </h2>
                <div style={{ width: '60px', height: '4px', background: 'var(--electric-green)', borderRadius: '2px' }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
                {projectList.map((project, index) => (
                    <ProjectCard key={index} project={project} />
                ))}
            </div>
        </section>
    );
};

export default Projects;
