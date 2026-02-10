import { motion } from 'framer-motion';
import { Users, Flag } from 'lucide-react';
import styles from './Leadership.module.css';

const Leadership = () => {
    const roles = [
        {
            role: "Student Coordinator",
            org: "College Fests & Cultural Events",
            description: "Organized college fests and cultural events, managing logistics, planning, and execution to enhance student engagement.",
            icon: Flag
        },
        {
            role: "Member",
            org: "Student Integrated Committee",
            description: "Actively contributed to student welfare initiatives and supported event coordination and campus activities.",
            icon: Users
        }
    ];

    return (
        <section className={styles.section} id="leadership">
            <div className={styles.container}>
                <div className={styles.headingWrapper}>
                    <h2 className={styles.title}>Positions of Responsibility</h2>
                </div>

                <div className={styles.grid}>
                    {roles.map((item, index) => (
                        <motion.div
                            key={index}
                            className={styles.card}
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <item.icon size={100} className={styles.icon} />

                            <div className={styles.cardHeader}>
                                <div>
                                    <h3 className={styles.role}>{item.role}</h3>
                                    <span className={styles.org}>{item.org}</span>
                                </div>
                            </div>

                            <p className={styles.description}>{item.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Leadership;
