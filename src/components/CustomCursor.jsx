import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const CustomCursor = () => {
    const [mousePosition, setMousePosition] = useState({
        x: 0,
        y: 0
    });

    const [isHovering, setIsHovering] = useState(false);

    useEffect(() => {
        const updateMousePosition = (e) => {
            setMousePosition({
                x: e.clientX,
                y: e.clientY
            });
        };

        const handleMouseOver = (e) => {
            if (
                e.target.tagName.toLowerCase() === 'a' ||
                e.target.tagName.toLowerCase() === 'button' ||
                e.target.closest('a') ||
                e.target.closest('button') ||
                e.target.classList.contains('hover-target')
            ) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', updateMousePosition);
        window.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', updateMousePosition);
            window.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    const variants = {
        default: {
            x: mousePosition.x - 10,
            y: mousePosition.y - 10,
            width: 20,
            height: 20,
            backgroundColor: 'transparent',
            border: '2px solid var(--neon-blue)',
            boxShadow: '0 0 10px rgba(0, 240, 255, 0.5)'
        },
        hover: {
            x: mousePosition.x - 20,
            y: mousePosition.y - 20,
            width: 40,
            height: 40,
            backgroundColor: 'rgba(0, 240, 255, 0.1)',
            border: '2px solid var(--electric-purple)',
            boxShadow: '0 0 20px rgba(138, 43, 226, 0.8)'
        }
    };

    return (
        <>
            <motion.div
                className="custom-cursor"
                variants={variants}
                animate={isHovering ? 'hover' : 'default'}
                transition={{
                    type: 'spring',
                    stiffness: 500,
                    damping: 28,
                    mass: 0.5
                }}
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    zIndex: 9999,
                    mixBlendMode: 'screen'
                }}
            />
            <div
                className="cursor-dot"
                style={{
                    position: 'fixed',
                    top: mousePosition.y - 4,
                    left: mousePosition.x - 4,
                    width: 8,
                    height: 8,
                    backgroundColor: 'var(--neon-blue)',
                    borderRadius: '50%',
                    pointerEvents: 'none',
                    zIndex: 10000
                }}
            />
        </>
    );
};

export default CustomCursor;
