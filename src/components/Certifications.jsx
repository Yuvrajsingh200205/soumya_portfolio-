import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { certifications } from '../data/data';
import { Award } from 'lucide-react';

const Certifications = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="certifications" className="section-container gradient-bg">
            <div ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="section-title">Certifications & Achievements</h2>
                    <p className="section-subtitle">
                        Professional certifications and notable accomplishments
                    </p>
                </motion.div>

                <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={cert.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ scale: 1.05, rotate: 2 }}
                            className="glass-card text-center group hover:bg-gradient-to-br hover:from-primary-500/20 hover:to-accent-500/20"
                        >
                            <div className="text-5xl mb-4 group-hover:scale-125 transition-transform">
                                {cert.icon}
                            </div>

                            <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">
                                {cert.name}
                            </h3>

                            <p className="text-sm text-primary-600 dark:text-accent-400 font-medium">
                                {cert.issuer}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
