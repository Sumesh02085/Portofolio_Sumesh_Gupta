import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BiMenuAltRight, BiX } from 'react-icons/bi';
import Sidebar from './Sidebar';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={`fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4 flex justify-between items-center ${scrolled ? 'glass shadow-lg py-3' : 'bg-transparent'
                    }`}
                style={{
                    position: 'fixed',
                    top: 0,
                    width: '100%',
                    zIndex: 50,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: scrolled ? '12px 5%' : '20px 5%',
                    transition: 'all 0.3s ease',
                }}
            >
                <div
                    className="logo text-xl font-bold cursor-pointer"
                    onClick={() => window.scrollTo(0, 0)}
                >
                    <span className="text-white">Sumesh</span>
                    <span className="text-gradient hover-target"> Gupta</span>
                </div>

                <button
                    className="menu-btn z-50 hover-target glow-blue"
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    style={{
                        background: 'var(--glass-bg)',
                        border: '1px solid var(--glass-border)',
                        padding: '10px',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backdropFilter: 'blur(10px)',
                        transition: 'all 0.3s ease'
                    }}
                >
                    {isSidebarOpen ? (
                        <BiX size={28} color="var(--electric-purple)" />
                    ) : (
                        <BiMenuAltRight size={28} color="var(--neon-blue)" />
                    )}
                </button>
            </motion.nav>

            <AnimatePresence>
                {isSidebarOpen && <Sidebar isOpen={isSidebarOpen} close={() => setIsSidebarOpen(false)} />}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
