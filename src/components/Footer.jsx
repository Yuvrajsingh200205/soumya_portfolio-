import { motion } from 'framer-motion';
import { personalInfo } from '../data/data';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const socialLinks = [
        { icon: <Github size={20} />, href: personalInfo.github, label: 'GitHub' },
        { icon: <Linkedin size={20} />, href: personalInfo.linkedin, label: 'LinkedIn' },
        { icon: <Mail size={20} />, href: `mailto:${personalInfo.email}`, label: 'Email' }
    ];

    return (
        <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col items-center space-y-6">
                    {/* Logo/Name */}
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="text-2xl font-bold text-gradient"
                    >
                        {personalInfo.name}
                    </motion.div>

                    {/* Social Links */}
                    <div className="flex gap-6">
                        {socialLinks.map((link, index) => (
                            <motion.a
                                key={index}
                                whileHover={{ scale: 1.2, y: -3 }}
                                whileTap={{ scale: 0.9 }}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-3 rounded-full bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gradient-to-br hover:from-primary-500 hover:to-accent-500 hover:text-white transition-all shadow-md hover:shadow-lg"
                                aria-label={link.label}
                            >
                                {link.icon}
                            </motion.a>
                        ))}
                    </div>

                    {/* Copyright */}
                    <div className="text-center text-gray-600 dark:text-gray-400">
                        <p className="flex items-center gap-2 justify-center">
                            © {currentYear} {personalInfo.name}. Made with
                            <Heart size={16} className="text-red-500 fill-red-500 animate-pulse" />
                            and React
                        </p>
                        <p className="text-sm mt-2">
                            All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
