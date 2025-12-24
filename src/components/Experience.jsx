import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { experience } from '../data/data';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

const Experience = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="experience" className="section-container bg-white dark:bg-gray-900">
            <div ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="section-title">Work Experience</h2>
                    <p className="section-subtitle">
                        My professional journey and key achievements
                    </p>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    {/* Timeline */}
                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-accent-500 hidden md:block" />

                        {experience.map((job, index) => (
                            <motion.div
                                key={job.id}
                                initial={{ opacity: 0, x: -50 }}
                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className="relative mb-12 md:ml-16"
                            >
                                {/* Timeline dot */}
                                <div className="absolute -left-[4.5rem] top-6 w-4 h-4 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 border-4 border-white dark:border-gray-900 hidden md:block" />

                                <motion.div
                                    whileHover={{ scale: 1.02 }}
                                    className="glass-card hover:shadow-2xl transition-shadow"
                                >
                                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                                        <div>
                                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                                                {job.role}
                                            </h3>
                                            <div className="flex items-center gap-2 text-primary-600 dark:text-accent-400 font-semibold mb-2">
                                                <Briefcase size={18} />
                                                <span>{job.company}</span>
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-2 text-sm text-gray-600 dark:text-gray-400">
                                            <div className="flex items-center gap-2">
                                                <Calendar size={16} />
                                                <span>{job.duration}</span>
                                            </div>
                                            {job.location && (
                                                <div className="flex items-center gap-2">
                                                    <MapPin size={16} />
                                                    <span>{job.location}</span>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <ul className="space-y-3">
                                        {job.responsibilities.map((item, idx) => (
                                            <motion.li
                                                key={idx}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={isInView ? { opacity: 1, x: 0 } : {}}
                                                transition={{ duration: 0.4, delay: index * 0.2 + idx * 0.1 }}
                                                className="flex items-start gap-3 text-gray-700 dark:text-gray-300"
                                            >
                                                <span className="text-primary-500 dark:text-accent-400 mt-1">▹</span>
                                                <span>{item}</span>
                                            </motion.li>
                                        ))}
                                    </ul>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
