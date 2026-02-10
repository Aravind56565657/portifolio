import { motion } from 'framer-motion';
import { Linkedin, Github, Mail } from 'lucide-react';
import styles from './Contact.module.css';

const Contact = () => {
    return (
        <section id="contact" className={styles.contactSection}>
            <div className={styles.auroraBackground}>
                <div className={`${styles.auroraBlob} ${styles.blob1}`} />
                <div className={`${styles.auroraBlob} ${styles.blob2}`} />
                <div className={`${styles.auroraBlob} ${styles.blob3}`} />
            </div>

            <div className={styles.container}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <motion.h2
                        className={styles.heading}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2, duration: 0.7 }}
                    >
                        Get in Touch
                    </motion.h2>

                    <motion.p
                        className={styles.subText}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, duration: 0.7 }}
                    >
                        I'm always seeking opportunities to apply my skills in Data Science and
                        Full Stack Engineering to solve meaningful problems. Whether you have
                        a question or just want to connect, I'm here.
                    </motion.p>

                    <div className={styles.ctaWrapper}>
                        <motion.a
                            href="mailto:aravindkumar23567@gmail.com"
                            className={styles.primaryButton}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
                        >
                            Say Hello
                            <Mail size={20} />
                        </motion.a>

                        <motion.div
                            className={styles.socialGrid}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.8 }}
                        >
                            <a
                                href="https://linkedin.com/in/aravind-kumar-maradana-209061290/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={24} />
                            </a>

                            <a
                                href="https://github.com/Aravind56565657"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                                aria-label="GitHub"
                            >
                                <Github size={24} />
                            </a>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
