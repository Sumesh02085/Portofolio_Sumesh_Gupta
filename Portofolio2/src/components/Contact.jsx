import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BiEnvelope, BiLogoLinkedin, BiLogoGithub } from 'react-icons/bi';

const Contact = () => {
    const [focused, setFocused] = useState(null);

    const inputStyle = (isFocused) => ({
        width: '100%',
        padding: '15px 20px',
        background: 'rgba(255,255,255,0.03)',
        border: `1px solid ${isFocused ? 'var(--neon-blue)' : 'var(--glass-border)'}`,
        borderRadius: '12px',
        color: 'var(--text-main)',
        fontFamily: 'var(--font-inter)',
        fontSize: '1rem',
        outline: 'none',
        transition: 'all 0.3s ease',
        boxShadow: isFocused ? '0 0 15px rgba(0, 240, 255, 0.2)' : 'none'
    });

    return (
        <section
            id="contact"
            data-scroll-section
            style={{
                padding: '100px 5%',
                minHeight: '80vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center'
            }}
        >
            <div style={{ marginBottom: '60px', textAlign: 'center' }}>
                <h2 style={{ fontSize: '3rem', color: 'var(--text-main)', marginBottom: '10px' }}>
                    Get In <span className="text-gradient">Touch</span>
                </h2>
                <div style={{ width: '60px', height: '4px', background: 'var(--neon-blue)', borderRadius: '2px', margin: '0 auto' }} />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '50px', width: '100%', maxWidth: '1000px' }}>

                {/* Contact Info & Socials */}
                <div style={{ flex: '1 1 300px' }}>
                    <h3 style={{ fontSize: '1.8rem', marginBottom: '20px', color: 'var(--text-main)' }}>
                        Let's Talk
                    </h3>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '40px', lineHeight: 1.6 }}>
                        I'm currently looking for new opportunities.<br />
                        Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>

                    <div style={{ display: 'flex', gap: '20px' }}>
                        <motion.a
                            href="mailto:sumesh.gupta@example.com"
                            className="glass hover-target"
                            whileHover={{ scale: 1.1, y: -5, boxShadow: '0 0 20px rgba(0, 240, 255, 0.4)' }}
                            style={{ padding: '15px', color: 'var(--neon-blue)', borderRadius: '50%', display: 'flex' }}
                        >
                            <BiEnvelope size={28} />
                        </motion.a>
                        <motion.a
                            href="#"
                            className="glass hover-target"
                            whileHover={{ scale: 1.1, y: -5, boxShadow: '0 0 20px rgba(138, 43, 226, 0.4)' }}
                            style={{ padding: '15px', color: 'var(--electric-purple)', borderRadius: '50%', display: 'flex' }}
                        >
                            <BiLogoLinkedin size={28} />
                        </motion.a>
                        <motion.a
                            href="#"
                            className="glass hover-target"
                            whileHover={{ scale: 1.1, y: -5, boxShadow: '0 0 20px rgba(57, 255, 20, 0.4)' }}
                            style={{ padding: '15px', color: 'var(--electric-green)', borderRadius: '50%', display: 'flex' }}
                        >
                            <BiLogoGithub size={28} />
                        </motion.a>
                    </div>
                </div>

                {/* Contact Form */}
                <motion.form
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="glass"
                    style={{ flex: '2 1 400px', padding: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}
                    onSubmit={(e) => e.preventDefault()}
                >
                    <div>
                        <input
                            type="text"
                            placeholder="Name"
                            className="hover-target"
                            style={inputStyle(focused === 'name')}
                            onFocus={() => setFocused('name')}
                            onBlur={() => setFocused(null)}
                        />
                    </div>
                    <div>
                        <input
                            type="email"
                            placeholder="Email"
                            className="hover-target"
                            style={inputStyle(focused === 'email')}
                            onFocus={() => setFocused('email')}
                            onBlur={() => setFocused(null)}
                        />
                    </div>
                    <div>
                        <textarea
                            placeholder="Message"
                            className="hover-target"
                            rows="5"
                            style={{ ...inputStyle(focused === 'message'), resize: 'vertical' }}
                            onFocus={() => setFocused('message')}
                            onBlur={() => setFocused(null)}
                        />
                    </div>

                    <motion.button
                        className="hover-target glow-blue uppercase"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        style={{
                            padding: '15px',
                            background: 'rgba(0, 240, 255, 0.1)',
                            border: '1px solid var(--neon-blue)',
                            color: 'var(--text-main)',
                            borderRadius: '12px',
                            fontWeight: 600,
                            letterSpacing: '1px',
                            marginTop: '10px'
                        }}
                    >
                        Send Message
                    </motion.button>
                </motion.form>

            </div>
        </section>
    );
};

export default Contact;
