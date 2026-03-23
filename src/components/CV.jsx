import React from 'react';
import { motion } from 'framer-motion';

const CV = () => {
    return (
        <section
            id="cv"
            data-scroll-section
            style={{
                padding: '100px 5%',
                background: 'var(--bg-darker)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center'
            }}
        >
            <div style={{ marginBottom: '40px' }}>
                <h2 style={{ fontSize: '3rem', color: 'var(--text-main)', marginBottom: '10px' }}>
                    Resume / <span className="text-gradient-alt">CV</span>
                </h2>
                <div style={{ width: '60px', height: '4px', background: 'var(--electric-green)', borderRadius: '2px', margin: '0 auto' }} />
            </div>

            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', marginBottom: '40px', fontSize: '1.1rem' }}>
                Get a quick overview of my education, skills, and projects all in one document. Feel free to download my resume for future reference!
            </p>

            {/* CV Preview Card */}
            <motion.div
                className="glass"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                style={{
                    width: '100%',
                    maxWidth: '500px',
                    padding: '40px',
                    borderRadius: '24px',
                    marginBottom: '40px',
                    borderTop: '2px solid var(--neon-blue)',
                    borderBottom: '2px solid var(--electric-purple)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '20px'
                }}
            >
                <div style={{ fontSize: '4rem' }}>📄</div>
                <h3 style={{ fontSize: '1.5rem', color: 'var(--text-main)' }}>Sumesh Gupta - Resume</h3>
                <ul style={{ color: 'var(--text-muted)', textAlign: 'left', width: '100%', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <li>🚀 Data Science Student & Developer</li>
                    <li>🎓 B.Tech CSE @ LPU</li>
                    <li>💻 Proficient in C++, Java, React</li>
                    <li>🎯 Built Booking Express & BI Dashboard</li>
                </ul>
            </motion.div>

            <motion.a
                href="/Sumesh_Gupta_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hover-target glass glow-purple uppercase"
                whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(138, 43, 226, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                style={{
                    padding: '15px 40px',
                    border: '1px solid var(--electric-purple)',
                    color: 'var(--text-main)',
                    borderRadius: '30px',
                    fontWeight: 600,
                    letterSpacing: '1px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                }}
            >
                <span>📥</span> Download CV
            </motion.a>
        </section>
    );
};

export default CV;
