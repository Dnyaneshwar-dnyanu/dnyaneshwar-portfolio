import { useState, useRef } from "react";
import SectionTitle from "../components/SectionTitle";
import projects from "../data/ProjectList";
import { ChevronRight, ChevronLeft } from "lucide-react"
import ProjectCard from "../components/ProjectCard";
import { motion, AnimatePresence } from "framer-motion";

export default function ProjectsSection() {
    const [current, setCurrent] = useState(0);
    const tabsContainerRef = useRef(null);

    // Function to scroll the active tab into view
    const scrollToTab = (index) => {
        if (tabsContainerRef.current) {
            const container = tabsContainerRef.current;
            const tabElement = container.children[index];
            if (tabElement) {
                // Calculate position to center or align the tab nicely
                const scrollLeft = tabElement.offsetLeft - container.offsetWidth / 2 + tabElement.offsetWidth / 2;
                container.scrollTo({
                    left: scrollLeft,
                    behavior: "smooth"
                });
            }
        }
    };

    const nextProject = () => {
        const nextIndex = (current + 1) % projects.length;
        setCurrent(nextIndex);
        scrollToTab(nextIndex);
    };

    const prevProject = () => {
        const prevIndex = (current - 1 + projects.length) % projects.length;
        setCurrent(prevIndex);
        scrollToTab(prevIndex);
    };

    const handleTabClick = (index) => {
        setCurrent(index);
        scrollToTab(index);
    };

    return (
        <section id="projects" className="relative py-28 bg-black overflow-hidden font-mono">
            {/* Ambient Glow */}
            <div className="absolute left-1/4 top-20 w-96 h-96 bg-green-500/10 blur-[150px] rounded-full pointer-events-none" />
            <div className="absolute right-1/4 bottom-10 w-80 h-80 bg-green-400/10 blur-[130px] rounded-full pointer-events-none" />

            <div className="max-w-6xl mx-auto px-6 md:px-10 lg:px-12 relative z-10">
                <SectionTitle title="Project Showcase" subtitle="Featured Work" />

                {/* CODE EDITOR CONTAINER */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
                    viewport={{ once: true }}
                    className="rounded-2xl border border-green-500/20 bg-[#0a0a0a]/90 backdrop-blur-2xl shadow-[0_0_50px_rgba(34,197,94,0.08)] overflow-hidden"
                >
                    {/* EDITOR TOP BAR */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-green-500/15 bg-black/50">
                        <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                            <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                        </div>
                        <div className="text-xs md:text-sm text-gray-400 tracking-wider flex items-center gap-2">
                            <span className="text-green-400">~/portfolio</span>
                            <span className="text-gray-600">/</span>
                            <span className="text-white font-semibold">projects.js</span>
                        </div>
                        <div className="hidden sm:flex items-center gap-2 text-xs text-green-400">
                            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            <span>Compiled Successfully</span>
                        </div>
                    </div>

                    {/* TABS BAR WITH REF */}
                    <div 
                        ref={tabsContainerRef}
                        className="flex items-center overflow-x-auto border-b border-green-500/10 bg-black/30 px-4 pt-2 gap-2 scrollbar-none scroll-smooth relative"
                        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                    >
                        {projects.map((proj, idx) => (
                            <button
                                key={proj.title || idx}
                                onClick={() => handleTabClick(idx)}
                                className={`group flex items-center gap-2.5 px-4 py-2.5 text-xs md:text-sm rounded-t-xl border-t border-x transition-all duration-300 whitespace-nowrap cursor-pointer flex-shrink-0 ${
                                    current === idx
                                        ? "bg-white/5 border-green-500/30 text-green-400 font-semibold shadow-[0_-2px_10px_rgba(34,197,94,0.1)]"
                                        : "bg-transparent border-transparent text-gray-400 hover:text-white hover:bg-white/[0.02]"
                                }`}
                            >
                                <span className="text-green-500/60 font-mono text-xs">0{idx + 1}</span>
                                <span>{proj.title || `project_${idx + 1}.jsx`}</span>
                            </button>
                        ))}
                    </div>

                    {/* EDITOR BODY */}
                    <div className="relative p-6 md:p-10 flex gap-6 md:gap-8 bg-black/40">
                        <div className="hidden md:flex flex-col text-right text-gray-600 text-xs md:text-sm select-none space-y-2 pt-1 font-mono">
                            <span>01</span>
                            <span>02</span>
                            <span>03</span>
                            <span>04</span>
                            <span>05</span>
                            <span>06</span>
                            <span>07</span>
                            <span>08</span>
                        </div>

                        <div className="flex-1 w-full">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={current}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <ProjectCard project={projects[current]} index={current} />
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* EDITOR FOOTER BAR */}
                    <div className="flex items-center justify-between px-6 py-3 border-t border-green-500/15 bg-black/60 text-xs text-gray-400">
                        <div className="flex items-center gap-4">
                            <span className="text-green-400 font-medium">UTF-8</span>
                            <span>JavaScript / React</span>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="text-gray-500">
                                Index: <strong className="text-white">0{current + 1}</strong> / 0{projects.length}
                            </span>
                            <div className="flex gap-1.5 ml-2">
                                <button
                                    onClick={prevProject}
                                    aria-label="Previous Project"
                                    className="p-2 rounded-lg border border-green-500/20 bg-black/50 text-green-400 hover:bg-green-500 hover:text-black transition cursor-pointer"
                                >
                                    <ChevronLeft size={16} />
                                </button>
                                <button
                                    onClick={nextProject}
                                    aria-label="Next Project"
                                    className="p-2 rounded-lg border border-green-500/20 bg-black/50 text-green-400 hover:bg-green-500 hover:text-black transition cursor-pointer"
                                >
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}