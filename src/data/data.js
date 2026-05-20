// Portfolio data extracted from resume
export const personalInfo = {
    name: "Soumya Sindhu",
    role: "Product Manager",
    location: "Noida, India",
    phone: "+91 9102107908",
    email: "soumyasindhu47@gmail.com",
    linkedin: "https://linkedin.com/in/soumyasindhu",
    github: "https://github.com/soumyasindhu",
    tagline: "Product Manager | AI & EdTech Enthusiast",
    objective: "Aspiring Product Manager with hands-on experience in AI, EdTech, EMS, and e-commerce products. Skilled in requirement gathering, PRD creation, wireframing, sprint planning, user flows, and cross-functional execution. Seeking a PM role to build user-centric and scalable digital products."
};

export const skills = {
    product: [
        { name: "Product Requirement Documents (PRD)", icon: "📄" },
        { name: "User Stories & Acceptance Criteria", icon: "📝" },
        { name: "Product Roadmapping (MoSCoW, RICE)", icon: "🗺️" },
        { name: "UI/UX Wireframes (Figma)", icon: "🎨" },
        { name: "Sprint Planning, Agile Methodology", icon: "🔄" },
        { name: "User Research, A/B Testing", icon: "🔬" },
        { name: "Product Analytics (GA4, Mixpanel)", icon: "📊" }
    ],
    technical: [
        { name: "SQL", icon: "🗄️" },
        { name: "C++", icon: "💻" },
        { name: "Python", icon: "🐍" },
        { name: "JavaScript", icon: "⚡" },
        { name: "React.js", icon: "⚛️" },
        { name: "MongoDB", icon: "🍃" },
        { name: "APIs, Postman", icon: "🔌" }
    ],
    tools: [
        { name: "Jira", icon: "📋" },
        { name: "Notion", icon: "📓" },
        { name: "Git", icon: "🔀" },
        { name: "Power BI", icon: "📈" },
        { name: "Tableau", icon: "📊" },
        { name: "Excel", icon: "📑" }
    ],
    ai: [
        { name: "Prompt Engineering", icon: "🤖" },
        { name: "OpenAI API Integration", icon: "🔗" },
        { name: "Autonomous AI Agents", icon: "🧠" }
    ]
};

export const experience = [
    {
        id: 1,
        company: "SUH Tech Pvt. Ltd.",
        role: "Product Manager",
        duration: "Aug 2025 – Present",
        location: "Remote",
        responsibilities: [
            "Directly interacted with clients to gather detailed requirements, understand business goals, and define problem statements",
            "Converted client needs into clear PRDs, user flows, wireframes, and feature specifications",
            "Independently designed complete product flows for BotBridge (AI automation), Orga (EMS platform), and Dhanganga (admin panel)",
            "Led end-to-end execution by coordinating with design, development, and QA teams to ensure timely delivery",
            "Managed sprint planning, created task breakdowns, and ensured smooth communication across teams",
            "Conducted UAT, quality checks, and feature validation before deployment",
            "Continuously gathered user feedback and improved product usability, speed, and workflows"
        ]
    },
    {
        id: 2,
        company: "Farmershop",
        role: "Full Stack Developer & QA Tester",
        duration: "July 2025",
        location: "Remote",
        responsibilities: [
            "Developed responsive frontend pages using React.js",
            "Conducted manual and functional testing; identified UI/UX and API bugs",
            "Created detailed bug reports ensuring fast issue resolution"
        ]
    },
    {
        id: 3,
        company: "Rarity Metrix",
        role: "Full Stack Developer",
        duration: "Sep 2024 – Feb 2025",
        location: "Remote",
        responsibilities: [
            "Rebuilt e-commerce modules and integrated custom APIs for automation",
            "Created dashboards and full-stack features using React, Node.js, MongoDB",
            "Improved website performance and CI/CD workflow efficiency"
        ]
    }
];

export const projects = [
 
    
    {
        id: 1,
        title: "Orga EMS",
        description: "Workflow planning and dashboard structuring for an enterprise management platform focused on operational efficiency and usability.",
        tech: ["React", "Node.js", "PostgreSQL", "Dashboards"],
        features: [
            "Custom workflow builder for operational teams",
            "Role-based dashboards with KPI tracking",
            "Operational analytics and reporting",
            "Usability-first designs to reduce onboarding time"
        ],
        image: "/project-placeholder-4.jpg",
        github: "#",
        demo: "https://ems-self-seven.vercel.app/"
    },
    {
        id: 2,
        title: "BotBridge (suhtech.shop)",
        description: "Contributed to product strategy and automation workflow design for an AI-powered customer engagement and business automation platform.",
        tech: ["AI Automation", "Node.js", "OpenAI", "Integrations"],
        features: [
            "Automated customer engagement and follow-up flows",
            "Drag-and-drop automation builder",
            "Analytics for automation performance",
            "Integrations with CRM and messaging platforms"
        ],
        image: "/project-placeholder-5.jpg",
        github: "#",
        demo: "https://suhtech.shop"
    },
    {
        id: 3,
        title: "Skill Guru",
        description: "Worked on onboarding flows and user experience design for an edtech platform focused on simplified and accessible learning journeys.",
        tech: ["Figma", "React", "Accessibility", "Onboarding"],
        features: [
            "Streamlined, low-friction onboarding flows",
            "Adaptive learning paths based on user progress",
            "Accessibility improvements for wider reach"
        ],
        image: "/project-placeholder-6.jpg",
        github: "#",
        demo: "https://www.suhtech.in/"
    }
];

export const education = [
    {
        id: 1,
        institution: "IIT Patna",
        degree: "AI Agentic & Product Management",
        duration: "May 2026",
        logo: "🎓"
    },
    {
        id: 2,
        institution: "Chandigarh University",
        degree: "B.E. Computer Science",
        duration: "June 2025",
        logo: "🎓"
    }
];

export const certifications = [
    {
        id: 1,
        name: "Google AI Essentials",
        issuer: "Google",
        icon: "🏆"
    },
    {
        id: 2,
        name: "Machine Learning with Apache Spark",
        issuer: "IBM",
        icon: "🏆"
    },
    {
        id: 3,
        name: "Automate Cybersecurity Tasks with Python",
        issuer: "Google",
        icon: "🏆"
    },
    {
        id: 4,
        name: "Research Paper Presentation",
        issuer: "ICETE 2024",
        icon: "🏆"
    }
];
