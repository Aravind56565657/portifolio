import { motion, type Variants } from 'framer-motion';
import { Sparkles, Brain, GraduationCap } from 'lucide-react';
import styles from './About.module.css';

const About = () => {
    const highlights = [
        {
            icon: Brain,
            text: "Building systems that think, adapt, and scale using Generative AI."
        },
        {
            icon: GraduationCap,
            text: "B.Tech in CSE (Data Science) @ RVR & JC College (8.6 CGPA)."
        },
        {
            icon: Sparkles,
            text: "Focusing on large language models and agentic workflows."
        }
    ];

    const containerVariants: Variants = {
        hidden: { opacity: 1 }, // Changed to 1 to prevent full hide if trigger fails
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, x: -30 },
        visible: {
            opacity: 1,
            x: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    return (
        <section id="about" className={styles.aboutSection}>
            <div className={styles.container}>
                {/* Minimal Text Content - Swapped to Left */}
                <motion.div
                    className={styles.textContent}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }} // Relaxed trigger
                >
                    <motion.h2 className={styles.heading} variants={itemVariants}>
                        Beyond the <span className={styles.highlight}>Code</span>
                    </motion.h2>

                    <div className={styles.bulletList}>
                        {highlights.map((item, index) => (
                            <motion.div
                                key={index}
                                className={styles.bulletItem}
                                variants={itemVariants}
                            >
                                <div className={styles.iconBox}>
                                    <item.icon size={20} />
                                </div>
                                <p>{item.text}</p>
                            </motion.div>
                        ))}
                    </div>

                </motion.div>

                {/* Visual Content - Swapped to Right */}
                <motion.div
                    className={styles.visualContent}
                    initial={{ opacity: 0, scale: 0.9, x: 50 }}
                    whileInView={{ opacity: 1, scale: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div className={styles.imageWrapper}>
                        <img
                            src="/Aravind_Kumar.png"
                            alt="Aravind Kumar"
                            className={styles.profileImage}
                        />
                    </div>

                    <div className={styles.statGrid}>
                        <div className={styles.statItem}>
                            <span className={styles.statValue}>8.6</span>
                            <span className={styles.statLabel}>CGPA</span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statValue}>10+</span>
                            <span className={styles.statLabel}>Projects</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
