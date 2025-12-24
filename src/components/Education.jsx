import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { education } from '../data/data';
import { GraduationCap } from 'lucide-react';

const Education = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="education" className="section-container bg-white dark:bg-gray-900">
            <div ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="section-title">Education</h2>
                    <p className="section-subtitle">
                        My academic background and continuous learning journey
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
                    {education.map((edu, index) => (
                        <motion.div
                            key={edu.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={isInView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                            whileHover={{ scale: 1.05, y: -5 }}
                            className="glass-card text-center group"
                        >
                            <div className="inline-block p-6 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 text-white mb-6 group-hover:scale-110 transition-transform">
                                <GraduationCap size={48} />
                            </div>

                            <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">
                                {edu.institution}
                            </h3>

                            <p className="text-lg text-primary-600 dark:text-accent-400 font-semibold mb-2">
                                {edu.degree}
                            </p>

                            <p className="text-gray-600 dark:text-gray-400">
                                {edu.duration}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Education;
