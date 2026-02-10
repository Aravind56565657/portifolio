import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';
import { Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';
import { cn } from '../../utils/cn';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { name: 'About', to: 'about' },
        { name: 'Experience', to: 'experience' },
        { name: 'Work', to: 'projects' },
        { name: 'Skills', to: 'skills' },
        { name: 'Certifications', to: 'certifications' },
        { name: 'Leadership', to: 'leadership' },
        { name: 'Contact', to: 'contact' },
    ];

    return (
        <nav className={cn(styles.navbar, scrolled && styles.scrolled)}>
            <div className={styles.navContainer}>
                {/* Brand */}
                <Link
                    to="hero"
                    smooth={true}
                    duration={800}
                    className={styles.logo}
                    onClick={() => setActiveSection('hero')}
                >
                    Aravind Kumar<div className={styles.logoAccent} />
                </Link>

                {/* Desktop Nav */}
                <ul className={styles.navLinks}>
                    {navItems.map((item, i) => (
                        <motion.li
                            key={item.name}
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * i, duration: 0.5 }}
                            className={styles.navItem}
                        >
                            <Link
                                to={item.to}
                                spy={true}
                                smooth={true}
                                offset={-100}
                                duration={800}
                                onSetActive={() => setActiveSection(item.to)}
                                className={cn(styles.navLink, activeSection === item.to && styles.activeLink)}
                            >
                                {item.name}
                            </Link>
                            <div className={styles.navIndicator} />
                        </motion.li>
                    ))}
                </ul>

                {/* Mobile Toggle */}
                <button
                    className={styles.menuButton}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            className={styles.mobileMenu}
                            initial={{ opacity: 0, y: '-100%' }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: '-100%' }}
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                        >
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    to={item.to}
                                    smooth={true}
                                    offset={-80}
                                    duration={800}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(styles.mobileLink, activeSection === item.to && styles.mobileLinkActive)}
                                >
                                    {item.name}
                                </Link>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
};

export default Navbar;
