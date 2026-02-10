import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';
import styles from './Certifications.module.css';

const Certifications = () => {
    const [selectedId, setSelectedId] = useState<number | null>(null);

    const certificates = [
        {
            id: 1,
            title: "AICTE Bootcamp",
            issuer: "AICTE",
            image: "/certificates/Aicte-bootcamp.jpg"
        },
        {
            id: 2,
            title: "AICTE Bootcamp Volunteer",
            issuer: "AICTE",
            image: "/certificates/Aicte-Bootcamp-volunteer.jpg"
        },
        {
            id: 3,
            title: "AI Internship",
            issuer: "4SightAI",
            image: "/certificates/AI-Intern.jpg"
        },
        {
            id: 4,
            title: "C Programming",
            issuer: "Technical",
            image: "/certificates/C-language.jpg"
        },
        {
            id: 5,
            title: "Smart Idea Challenge",
            issuer: "Innovation Contest",
            image: "/certificates/smart-idea-challenge.jpg"
        },
        {
            id: 6,
            title: "Smart Irrigation Project",
            issuer: "Engineering Project",
            image: "/certificates/smart-irrigation.jpg"
        },
        {
            id: 7,
            title: "Student Coordinator",
            issuer: "Leadership ",
            image: "/certificates/student-coordinator.jpg"
        }
    ];

    // Duplicate certificates to create seamless loop
    const duplicatedCertificates = [...certificates, ...certificates];

    return (
        <section id="certifications" className={styles.certSection}>
            <div className={styles.headingWrapper}>
                <motion.h2
                    className={styles.sectionTitle}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    Certifications & Awards
                </motion.h2>
            </div>

            {/* Marquee Container */}
            <div className={styles.carouselWrapper}>
                <div className={styles.carouselTrack}>
                    {duplicatedCertificates.map((cert, index) => (
                        <div
                            key={`${cert.id}-${index}`}
                            className={styles.card}
                            onClick={() => setSelectedId(cert.id)}
                        >
                            <div className={styles.imageArea}>
                                <img
                                    src={cert.image}
                                    alt={cert.title}
                                    className={styles.certImage}
                                    loading="lazy"
                                />
                                <div className={styles.overlay}>
                                    <span className={styles.expandText}>
                                        <Maximize2 size={16} />
                                    </span>
                                </div>
                            </div>
                            <div className={styles.textArea}>
                                <h3 className={styles.title}>{cert.title}</h3>
                                <p className={styles.issuer}>{cert.issuer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedId && (
                    <motion.div
                        className={styles.modalBackdrop}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedId(null)}
                    >
                        <motion.div
                            className={styles.modalContent}
                            // Using a fixed layoutId here might be tricky with duplicates, 
                            // so we'll just use simple modal animation for now.
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                className={styles.closeButton}
                                onClick={() => setSelectedId(null)}
                            >
                                <X size={24} />
                            </button>
                            <img
                                src={certificates.find(c => c.id === selectedId)?.image}
                                alt="Certificate Full View"
                                className={styles.fullImage}
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Certifications;
