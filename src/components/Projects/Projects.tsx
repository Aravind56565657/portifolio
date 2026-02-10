import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import styles from './Projects.module.css';

const ProjectCard = ({ project }: { project: any }) => {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <motion.div
            className={styles.card}
            onMouseMove={handleMouseMove}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
                "--mouse-x": useMotionTemplate`${mouseX}px`,
                "--mouse-y": useMotionTemplate`${mouseY}px`,
            } as any}
        >
            <div className={styles.cardGlow} />

            <div className={styles.cardHeader}>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <ArrowRight className={styles.arrowIcon} size={28} />
            </div>

            <p className={styles.cardDescription}>{project.description}</p>

            <div className={styles.tags}>
                {project.tags.map((tag: string) => (
                    <span key={tag} className={styles.tag}>{tag}</span>
                ))}
            </div>

            <a href={project.link} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-10" aria-label={`View ${project.title}`} />
        </motion.div>
    );
};

const Projects = () => {
    const projects = [
        {
            title: "Face Recognition Attendance",
            description: "Real-time, multi-branch authentication using facial embeddings and anti-spoofing.",
            tags: ["OpenCV", "Python", "Deep Learning"],
            link: "https://github.com/Aravind56565657"
        },
        {
            title: "Emotion Analysis AI",
            description: "92.5% accuracy in multi-class emotion detection with scalable inference.",
            tags: ["NLP", "PyTorch", "Transformers"],
            link: "https://github.com/Aravind56565657"
        },
        {
            title: "Document Extraction",
            description: "Intelligent parser for structured data extraction from complex PDF layouts.",
            tags: ["OCR", "LayoutLM", "Python"],
            link: "https://github.com/Aravind56565657"
        },
        {
            title: "Smart Notifier",
            description: "Auto-classifies and summarizes emails to Telegram in real-time.",
            tags: ["Automation", "Telegram Bot API", "NLP"],
            link: "https://github.com/Aravind56565657"
        }
    ];

    return (
        <section id="projects" className={styles.projectsSection}>
            <div className={styles.headingWrapper}>
                {/* Reverted to standard "Projects" as requested */}
                <h2 className={styles.sectionTitle}>Projects</h2>
                <p className={styles.subtitle}>Selected intelligent systems and digital products.</p>
            </div>

            <div className={styles.grid}>
                {projects.map((project, index) => (
                    <ProjectCard key={index} project={project} />
                ))}
            </div>
        </section>
    );
};

export default Projects;
