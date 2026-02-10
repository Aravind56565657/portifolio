import { motion } from 'framer-motion';
import styles from './Experience.module.css';

const Experience = () => {
    return (
        <section id="experience" className={styles.experienceSection}>
            <div className={styles.headingWrapper}>
                {/* Reverted to standard "Experience" as requested */}
                <h2 className={styles.sectionTitle}>Experience</h2>
            </div>

            <div className={styles.timeline}>
                <motion.div
                    className={styles.timelineItem}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <div className={styles.timelineDot} />
                    <div className={styles.contentCard}>
                        <h3 className={styles.role}>AI Intern</h3>
                        <span className={styles.company}>
                            4sight AI <span className={styles.period}>/ May – July 2025</span>
                        </span>

                        <div className={styles.bulletList}>
                            <p className={styles.bulletPoint}>Built Generative AI & agentic systems for enterprise use.</p>
                            <p className={styles.bulletPoint}>Optimized workflows with intelligent automation & prompt engineering.</p>
                            <p className={styles.bulletPoint}>Deployed production-grade AI models in offline environments.</p>
                        </div>

                        <div className={styles.techStack}>
                            <span className={styles.techTag}>GenAI</span>
                            <span className={styles.techTag}>Python</span>
                            <span className={styles.techTag}>LLMs</span>
                            <span className={styles.techTag}>Agents</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Experience;
