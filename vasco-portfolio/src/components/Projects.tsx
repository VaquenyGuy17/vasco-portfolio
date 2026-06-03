import { motion } from 'framer-motion';
import { ExternalLink, Monitor, Server, Database, Brain, Activity, Image as ImageIcon, Gamepad2 } from 'lucide-react';

const projects = [
    {
        id: 1,
        title: "Unsupervised Learning & Data Science",
        date: "Academic",
        description: "Data Science project to understand the effect of different proteins on trisomic mice, utilizing advanced clustering techniques and data analysis.",
        icon: "🔬",
        theme: "border-purple-500/30 bg-purple-500/10 shadow-[0_0_15px_rgba(168,85,247,0.2)]",
        tags: ["Data Science", "Clustering", "Python", "Machine Learning"],
        link: "#"
    },
    {
        id: 2,
        title: "TRAILBLAZING Sustainability",
        date: "2023",
        description: "Full-stack sustainability tracking application aimed at coordinating environmental actions and resource management.",
        icon: "🌱",
        theme: "border-emerald-500/30 bg-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.2)]",
        tags: ["React", "Node.js", "Express", "MongoDB", "TailwindCSS"],
        link: "#"
    },
    {
        id: 3,
        title: "Football Computer Vision",
        date: "Computer Vision",
        description: "Analyzed Bundesliga matches using Computer Vision to identify players, the ball, pitch lines, and automatically extract key tactical information from the games.",
        icon: "⚽",
        theme: "border-orange-500/30 bg-orange-500/10 shadow-[0_0_15px_rgba(249,115,22,0.2)]",
        tags: ["Computer Vision", "OpenCV", "Python", "Sports Analytics"],
        link: "#"
    },
    {
        id: 4,
        title: "LLM Personification & Empathy",
        date: "AI / LLMs",
        description: "Added distinct personality traits to a Large Language Model to make it more empathetic, relatable, and human-like during interactions.",
        icon: "🧠",
        theme: "border-blue-500/30 bg-blue-500/10 shadow-[0_0_15px_rgba(59,130,246,0.2)]",
        tags: ["LLMs", "NLP", "Prompt Engineering", "AI Persona"],
        link: "#"
    },
    {
        id: 5,
        title: "Pokemon Image Classification",
        date: "Deep Learning",
        description: "Applied machine learning and deep learning techniques to identify different Pokemon types using Neural Networks and advanced Classification algorithms.",
        icon: "⚡",
        theme: "border-yellow-500/30 bg-yellow-500/10 shadow-[0_0_15px_rgba(234,179,8,0.2)]",
        tags: ["Deep Learning", "Neural Networks", "Image Classification"],
        link: "#"
    },
    {
        id: 6,
        title: "Persona Play",
        date: "HCI / Psychology",
        description: "A user-focused website that performs psychological analysis to suggest the best videogame experiences for users based on their interests, personality, and emotions.",
        icon: "🎮",
        theme: "border-pink-500/30 bg-pink-500/10 shadow-[0_0_15px_rgba(236,72,153,0.2)]",
        tags: ["HCI", "Psychology", "Web Development", "UX Research"],
        link: "#"
    }
];

export default function Projects() {
    return (
        <div className="relative max-w-7xl mx-auto px-4 sm:px-8 py-24">
            <div className="text-center mb-16">
                <p className="text-slate-500 tracking-[0.2em] text-sm font-semibold mb-4 uppercase">Things I've Built</p>
                <h2 className="text-4xl md:text-5xl font-serif text-white">Projects</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "0px" }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="bg-[#0f172a] rounded-2xl border border-white/5 p-8 hover:border-[#38bdf8]/30 transition-colors shadow-xl group flex flex-col h-full"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className={`w-12 h-12 rounded-xl border flex items-center justify-center text-xl ${project.theme}`}>
                                {project.icon}
                            </div>
                        </div>

                        <h3 className="text-xl font-serif text-white mb-4 leading-snug">{project.title}</h3>

                        <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-grow">
                            {project.description}
                        </p>

                        <div className="flex flex-col gap-6 mt-auto">
                            <div className="flex flex-wrap gap-2">
                                {project.tags.map((tag, i) => (
                                    <span key={i} className="text-xs font-mono text-slate-300 bg-white/5 border border-white/10 px-2 py-1 rounded-full group-hover:border-[#38bdf8]/20 transition-colors">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
