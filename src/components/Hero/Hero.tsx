import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import styles from './Hero.module.css';

const Hero = () => {
    return (
        <section id="hero" className={styles.heroSection}>
            <div className={`${styles.orbit} ${styles.orbit1}`} />
            <div className={`${styles.orbit} ${styles.orbit2}`} />

            <div className={styles.contentWrapper}>
                <motion.span
                    className={styles.intro}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    Hello, I'm Aravind
                </motion.span>

                <motion.h1
                    className={styles.mainHeading}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
                >
                    Architecting the <br />
                    <span className={styles.highlight}>Future of AI</span>
                </motion.h1>

                <motion.p
                    className={styles.subHeading}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                >
                    Bridging the gap between analytical AI and immersive web interfaces.
                </motion.p>

                <motion.div
                    className={styles.ctaGroup}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                >
                    <Link to="projects" smooth={true} className={styles.btnPrimary}>
                        Explore Work
                    </Link>
                    <Link to="contact" smooth={true} className={styles.btnOutline}>
                        Contact Me
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
