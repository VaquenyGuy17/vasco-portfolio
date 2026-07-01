import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
const treeNodes = [
    {
        id: 1,
        title: "NOVA School of Science and Technology",
        subtitle: "BSc in Computer Science and Engineering",
        date: "2021 - 2024",
        year: "2021",
        description: "Bachelor's degree with a focus on algorithms, software engineering principles, and core computer science foundations.",
        icon: "🎓",
        theme: "border-purple-500/50 bg-purple-500/10 shadow-[0_0_15px_rgba(168,85,247,0.4)] text-purple-400",
        tags: ["Software Engineering", "Algorithms", "Mathematics"]
    },
    {
        id: 2,
        title: "BPI Data Mart",
        subtitle: "Summer Intern",
        date: "Summer 2022",
        year: "2022",
        description: "Database management and maintenance for investment projects. Collaborated in an Agile environment using Scrum methodologies.",
        icon: "🏢",
        theme: "border-blue-500/50 bg-blue-500/10 shadow-[0_0_15px_rgba(59,130,246,0.4)] text-blue-400",
        tags: ["Databases", "Scrum", "Data Management", "Agile"]
    },
    {
        id: 3,
        title: "Web Summit",
        subtitle: "Organizing & Management",
        date: "Nov 2023",
        year: "2023",
        description: "Organized and managed the Startup Portugal panel, handling over 70,000 attendees in one of the world's largest tech conferences.",
        icon: "🌍",
        theme: "border-emerald-500/50 bg-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.4)] text-emerald-400",
        tags: ["Management", "Networking", "Event Organization"]
    },
    {
        id: 4,
        title: "NOVA School of Science and Technology",
        subtitle: "MSc in Computer Science and Engineering",
        date: "2024 - Present",
        year: "2024",
        description: "Master's degree focused on AI and Human-Computer Interaction. Bridging the gap between complex algorithms and tangible user experiences.",
        icon: "🎓",
        theme: "border-purple-500/50 bg-purple-500/10 shadow-[0_0_15px_rgba(168,85,247,0.4)] text-purple-400",
        tags: ["AI", "HCI", "Machine Learning"]
    },
    {
        id: 5,
        title: "Thesis Project with Company",
        subtitle: "Railes, Muvu Technologies",
        date: "2026",
        year: "2026",
        description: "Thesis project made in collaboration with Railes about using different AI and ML techniques to optimize multi-stage processes in the industrial sector.",
        icon: "💼",
        theme: "border-blue-500/50 bg-blue-500/10 shadow-[0_0_15px_rgba(59,130,246,0.4)] text-blue-400",
        tags: ["AI", "Machine Learning", "Optimization"]
    },
    {
        id: 6,
        title: "Freelancing and Personal Work",
        subtitle: "Independent",
        date: "Continuous",
        year: "Now",
        description: "Independent personal projects made for portfolio on Github and some freelancing AI training jobs on platforms like Outlier and Alligner.",
        icon: "💻",
        theme: "border-orange-500/50 bg-orange-500/10 shadow-[0_0_15px_rgba(249,115,22,0.4)] text-orange-400",
        tags: ["Freelance", "AI Training", "Portfolio"]
    }
];

export default function BehaviorTree() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    });

    const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <div ref={containerRef} className="relative max-w-5xl mx-auto px-4 sm:px-8">
            <div className="text-center mb-24">
                <p className="text-slate-500 tracking-[0.2em] text-sm font-semibold mb-4 uppercase">Timeline</p>
                <h2 className="text-4xl md:text-5xl font-serif text-white">Experience & Education</h2>
            </div>

            {/* Central Vertical Line */}
            <div className="absolute left-8 md:left-1/2 top-48 bottom-0 w-[1px] bg-white/10 md:-translate-x-1/2" />

            {/* Animated Scroll Progress Line */}
            <div className="absolute left-8 md:left-1/2 top-48 bottom-0 w-[1px] md:-translate-x-1/2 flex justify-center">
                <motion.div
                    className="relative w-full bg-gradient-to-b from-[#38bdf8] to-blue-600 shadow-[0_0_15px_rgba(56,189,248,0.5)]"
                    style={{ height: lineHeight }}
                >
                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#0f172a] border border-[#38bdf8] rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.8)] z-30">
                        <span className="text-[10px]">✨</span>
                    </div>
                </motion.div>
            </div>

            <div className="relative z-10 flex flex-col gap-12 md:gap-24">
                {treeNodes.map((node, index) => {
                    const isEven = index % 2 === 0;
                    return (
                        <div
                            key={node.id}
                            className={`relative flex flex-col md:flex-row items-center w-full ${isEven ? 'md:flex-row-reverse' : ''
                                }`}
                        >
                            {/* Card Content */}
                            <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isEven ? 'md:text-left md:pl-16' : 'md:text-left md:pr-16'
                                }`}>
                                <div className="bg-[#0f172a] p-8 rounded-2xl border border-white/5 hover:border-[#38bdf8]/30 transition-colors shadow-2xl group">
                                    <div className="flex justify-between items-start mb-2">
                                        <p className="text-[#38bdf8] tracking-widest text-xs font-semibold uppercase mb-1">{node.subtitle}</p>
                                        <span className="text-xs text-slate-500 font-mono border border-white/10 rounded px-2 py-1 bg-white/5">{node.date}</span>
                                    </div>

                                    <h3 className="text-2xl font-serif text-white mb-4">{node.title}</h3>

                                    <p className="text-slate-400 text-sm leading-relaxed mb-6 font-light">
                                        {node.description}
                                    </p>

                                    {/* Tags */}
                                    <div className="flex flex-wrap gap-2 mt-auto">
                                        {node.tags.map((tag, i) => (
                                            <span key={i} className="text-xs font-mono text-slate-300 bg-white/5 border border-white/10 px-3 py-1 rounded-full group-hover:border-[#38bdf8]/20 transition-colors">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Node Point on Timeline */}
                            <div className="absolute left-8 md:left-1/2 -translate-x-1/2 flex flex-col items-center mt-6 md:mt-0">
                                {/* Glow effect / Icon container */}
                                <div className={`relative w-12 h-12 border-2 rounded-full flex items-center justify-center z-20 backdrop-blur-sm ${node.theme}`}>
                                    <span className="text-xl">{node.icon}</span>
                                </div>
                                {/* Year below the node */}
                                <span className={`mt-2 text-xs font-mono font-bold tracking-widest ${node.theme.split(' ').find(t => t.startsWith('text-'))}`}>
                                    {node.year}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}