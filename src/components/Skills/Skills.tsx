import { motion, type Variants } from 'framer-motion';
import { Code2, Brain, Database, Terminal } from 'lucide-react';
import styles from './Skills.module.css';

const Skills = () => {
    const skillCategories = [
        {
            title: "Frontend & UI",
            icon: Code2,
            skills: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Vite", "Next.js"]
        },
        {
            title: "AI & Intelligence",
            icon: Brain,
            skills: ["Python", "TensorFlow", "LangChain", "OpenAI API", "RAG Systems", "Hugging Face"]
        },
        {
            title: "Backend & Core",
            icon: Database,
            skills: ["Node.js", "Express", "PostgreSQL", "MongoDB", "REST APIs", "C++"]
        },
        {
            title: "DevOps & Tools",
            icon: Terminal,
            skills: ["Git", "Docker", "AWS", "Linux", "Figma", "Postman"]
        }
    ];

    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const cardVariants: Variants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "backOut" }
        }
    };

    return (
        <section id="skills" className={styles.skillsSection}>
            <div className={styles.container}>
                <div className={styles.headingWrapper}>
                    <h2 className={styles.sectionTitle}>Technical Ecosystem</h2>
                </div>

                <motion.div
                    className={styles.grid}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                >
                    {skillCategories.map((category, index) => (
                        <motion.div
                            key={index}
                            className={styles.skillCard}
                            variants={cardVariants}
                        >
                            <div className={styles.categoryTitle}>
                                <div className={styles.iconWrapper}>
                                    <category.icon size={28} />
                                </div>
                                {category.title}
                            </div>

                            <div className={styles.skillList}>
                                {category.skills.map((skill, idx) => (
                                    <span key={idx} className={styles.techTag}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
