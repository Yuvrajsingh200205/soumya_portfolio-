import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { personalInfo } from '../data/data';
import { Code, Lightbulb, Users, Target } from 'lucide-react';

const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const highlights = [
        {
            icon: <Target size={32} />,
            title: "Product-Focused",
            description: "Building user-centric and scalable digital products"
        },
        {
            icon: <Code size={32} />,
            title: "Technical Background",
            description: "Full-stack development experience with modern technologies"
        },
        {
            icon: <Lightbulb size={32} />,
            title: "AI Enthusiast",
            description: "Passionate about AI integration and automation"
        },
        {
            icon: <Users size={32} />,
            title: "Cross-Functional",
            description: "Expert in coordinating design, dev, and QA teams"
        }
    ];

    return (
        <section id="about" className="section-container bg-white dark:bg-gray-900">
            <div ref={ref}>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="section-title">About Me</h2>
                    <p className="section-subtitle">
                        Get to know more about my background and expertise
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Professional Summary */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-6"
                    >
                        <div className="glass-card">
                            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                                Professional Summary
                            </h3>
                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                                {personalInfo.objective}
                            </p>
                        </div>

                        <div className="glass-card bg-gradient-to-br from-primary-500/10 to-accent-500/10">
                            <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">
                                🎯 Current Focus
                            </h3>
                            <p className="text-gray-700 dark:text-gray-300">
                                Currently pursuing <strong>AI Agentic & Product Management</strong> at IIT Patna,
                                while working as a Product Manager at SUH Tech Pvt. Ltd., leading product development
                                for AI automation, EMS platforms, and admin panels.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right: Highlights Grid */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-6"
                    >
                        {highlights.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={isInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                                whileHover={{ scale: 1.05, y: -5 }}
                                className="glass-card text-center group hover:bg-gradient-to-br hover:from-primary-500/20 hover:to-accent-500/20"
                            >
                                <div className="inline-block p-4 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 text-white mb-4 group-hover:scale-110 transition-transform">
                                    {item.icon}
                                </div>
                                <h4 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">
                                    {item.title}
                                </h4>
                                <p className="text-sm text-gray-600 dark:text-gray-400">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
