import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

const SectionWrapper = ({ children, id, className }: { children: React.ReactNode, id: string, className?: string }) => {
    return (
        <section id={id} className={cn("py-20 px-6 max-w-7xl mx-auto", className)}>
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true, amount: 0.2 }}
            >
                {children}
            </motion.div>
        </section>
    );
};

export default SectionWrapper;
