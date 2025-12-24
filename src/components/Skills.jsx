import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { skills } from '../data/data';

const Skills = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const categories = [
        { title: "Product Skills", data: skills.product, color: "from-blue-500 to-cyan-500" },
        { title: "Technical Skills", data: skills.technical, color: "from-purple-500 to-pink-500" },
        { title: "Tools", data: skills.tools, color: "from-orange-500 to-red-500" },
        { title: "AI Skills", data: skills.ai, color: "from-green-500 to-emerald-500" }
    ];

    return (
        <section id="skills" className="section-container gradient-bg">
            <div ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="section-title">Skills & Expertise</h2>
                    <p className="section-subtitle">
                        A comprehensive overview of my technical and product management capabilities
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 gap-8">
                    {categories.map((category, categoryIndex) => (
                        <motion.div
                            key={categoryIndex}
                            initial={{ opacity: 0, y: 30 }}
                            animate={isInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                            className="glass-card"
                        >
                            <div className={`inline-block px-4 py-2 rounded-full bg-gradient-to-r ${category.color} text-white font-semibold mb-6`}>
                                {category.title}
                            </div>

                            <div className="grid grid-cols-1 gap-3">
                                {category.data.map((skill, skillIndex) => (
                                    <motion.div
                                        key={skillIndex}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                                        transition={{ duration: 0.4, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                                        whileHover={{ scale: 1.03, x: 10 }}
                                        className="flex items-center gap-3 p-3 rounded-lg bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800 transition-all cursor-pointer group"
                                    >
                                        <span className="text-2xl group-hover:scale-125 transition-transform">
                                            {skill.icon}
                                        </span>
                                        <span className="font-medium text-gray-800 dark:text-gray-200">
                                            {skill.name}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
