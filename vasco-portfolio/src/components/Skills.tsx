import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Layout, Cloud, Database, Brain } from 'lucide-react';

const skillCategories = [
    {
        id: "ai",
        label: "AI & Data",
        icon: <Brain className="w-4 h-4" />,
        skills: ["PyTorch", "TensorFlow", "Databricks", "NumPy", "Pandas", "Scikit-Learn", "Keras", "OpenCV"]
    },
    {
        id: "languages",
        label: "Languages",
        icon: <Code2 className="w-4 h-4" />,
        skills: ["Java", "TypeScript", "JavaScript", "Dart", "Python", "C++", "C#", "HTML5", "CSS3"]
    },
    {
        id: "frontend",
        label: "Frontend",
        icon: <Layout className="w-4 h-4" />,
        skills: ["React", "React Native", "Tailwind CSS", "Framer Motion", "Next.js", "Vite", "Figma"]
    },
    {
        id: "backend",
        label: "Backend",
        icon: <Server className="w-4 h-4" />,
        skills: ["Node.js", "Express", "Spring Boot", "REST APIs", "GraphQL", "WebSockets"]
    },
    {
        id: "database",
        label: "Databases",
        icon: <Database className="w-4 h-4" />,
        skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase"]
    },
    {
        id: "cloud",
        label: "Cloud & Infra",
        icon: <Cloud className="w-4 h-4" />,
        skills: ["AWS", "Azure", "Docker", "Kubernetes", "CI/CD", "Linux"]
    }
];

export default function Skills() {
    const [activeTab, setActiveTab] = useState(skillCategories[0].id);

    return (
        <div className="relative max-w-5xl mx-auto px-4 sm:px-8 py-24">
            <div className="text-center mb-16">
                <p className="text-slate-500 tracking-[0.2em] text-sm font-semibold mb-4 uppercase">Technologies and Tools</p>
                <h2 className="text-4xl md:text-5xl font-serif text-white">Skills</h2>
            </div>

            {/* Tabs */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
                {skillCategories.map((category) => {
                    const isActive = activeTab === category.id;
                    return (
                        <button
                            key={category.id}
                            onClick={() => setActiveTab(category.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all ${isActive
                                    ? 'bg-[#38bdf8]/10 text-[#38bdf8] border border-[#38bdf8]/50'
                                    : 'bg-transparent text-slate-400 border border-white/10 hover:text-white hover:border-white/30'
                                }`}
                        >
                            {category.icon}
                            {category.label}
                        </button>
                    );
                })}
            </div>

            {/* Content Area */}
            <div className="bg-[#0f172a] rounded-3xl border border-white/5 p-8 md:p-12 shadow-2xl relative overflow-hidden min-h-[250px] flex items-center justify-center">
                {/* Large Background Icon Symbol */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[200px] text-white/5 font-mono font-black pointer-events-none select-none">
                    &lt;/&gt;
                </div>

                <div className="relative z-10 w-full max-w-3xl">
                    <p className="text-slate-500 tracking-widest text-xs font-semibold uppercase mb-8">
                        The tools I use to work with
                    </p>

                    {skillCategories.map((category) => (
                        activeTab === category.id && (
                            <motion.div
                                key={category.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="flex flex-wrap gap-4"
                            >
                                {category.skills.map((skill, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-2 px-5 py-3 bg-[#0b1120] border border-white/10 rounded-full text-slate-300 shadow-inner hover:border-[#38bdf8]/30 transition-colors"
                                    >
                                        {skill}
                                    </div>
                                ))}
                            </motion.div>
                        )
                    ))}
                </div>
            </div>
        </div>
    );
}
