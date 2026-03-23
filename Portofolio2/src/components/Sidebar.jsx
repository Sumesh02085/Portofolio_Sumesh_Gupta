import React from 'react';
import { motion } from 'framer-motion';

const menuItems = [
    { name: 'Home', link: '#home' },
    { name: 'About', link: '#about' },
    { name: 'Skills', link: '#skills' },
    { name: 'Projects', link: '#projects' },
    { name: 'Achievements', link: '#achievements' },
    { name: 'Contact', link: '#contact' },
    { name: 'CV', link: '#cv' },
];

const Sidebar = ({ isOpen, close }) => {
    const sidebarVariants = {
        hidden: { x: '100%' },
        visible: {
            x: 0,
            transition: {
                type: 'spring',
                stiffness: 100,
                damping: 20,
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        },
        exit: {
            x: '100%',
            transition: {
                type: 'spring',
                stiffness: 100,
                damping: 20
            }
        }
    };

    const itemVariants = {
        hidden: { x: 50, opacity: 0 },
        visible: { x: 0, opacity: 1, transition: { duration: 0.5 } }
    };

    return (
        <motion.div
            className="sidebar-container"
            variants={sidebarVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            style={{
                position: 'fixed',
                top: 0,
                right: 0,
                width: '100vw',
                height: '100vh',
                background: 'rgba(10, 10, 10, 0.95)',
                backdropFilter: 'blur(15px)',
                zIndex: 40,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                borderLeft: '1px solid var(--glass-border)'
            }}
        >
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '30px',
                    textAlign: 'center'
                }}
            >
                {menuItems.map((item, index) => (
                    <motion.a
                        key={index}
                        href={item.link}
                        variants={itemVariants}
                        onClick={close}
                        className="hover-target text-gradient-alt"
                        style={{
                            fontSize: '3rem',
                            fontWeight: 700,
                            fontFamily: 'var(--font-poppins)',
                            textTransform: 'uppercase',
                            letterSpacing: '2px',
                            color: 'var(--text-main)',
                            transition: 'all 0.3s ease',
                            textDecoration: 'none'
                        }}
                        whileHover={{ scale: 1.1, x: 20 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {item.name}
                    </motion.a>
                ))}
            </div>

            <motion.div
                variants={itemVariants}
                style={{
                    position: 'absolute',
                    bottom: '50px',
                    display: 'flex',
                    gap: '20px'
                }}
            >
                <span style={{ color: 'var(--text-muted)' }}>sumesh.gupta@example.com</span>
            </motion.div>
        </motion.div>
    );
};

export default Sidebar;
