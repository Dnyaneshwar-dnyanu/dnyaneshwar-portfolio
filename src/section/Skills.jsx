import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import { skillGroups } from "../data/SkillSet";

export default function Skills() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section
      id="skills"
      className="relative py-28 bg-black overflow-hidden font-mono"
    >
      {/* Background Glows & Grid */}
      <div className="absolute left-1/3 top-20 w-96 h-96 bg-green-500/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(34,197,94,0.15),rgba(255,255,255,0))] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-10">
        <SectionTitle
          title="Skills & Technologies"
          subtitle="Tech Arsenal"
        />

        {/* TERMINAL CONTAINER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-green-500/20 bg-black/80 backdrop-blur-2xl shadow-[0_0_50px_rgba(34,197,94,0.1)] overflow-hidden"
        >
          {/* WINDOW HEADER */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-green-500/15 bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <span className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="text-xs text-gray-400">
              <span className="text-green-400">bash</span> - skill_matrix.sh
            </div>
            <div className="text-xs text-green-400/80 hidden sm:block">
              v2.4.0
            </div>
          </div>

          {/* COMMAND LINE PROMPT INTRO */}
          <div className="px-6 md:px-10 pt-8 pb-4">
            <p className="text-sm text-gray-400 flex items-center gap-2">
              <span className="text-green-400">guest@portfolio:~$</span> 
              <span className="text-white font-sans">cat ./capabilities/tech-stack.json</span>
            </p>
          </div>

          {/* INTERACTIVE CATEGORY TABS */}
          <div className="px-6 md:px-10 flex flex-wrap gap-2 pb-6 border-b border-green-500/10">
            {skillGroups.map((group, idx) => (
              <button
                key={group.title}
                onClick={() => setActiveTab(idx)}
                className={`px-4 py-2 rounded-xl text-xs md:text-sm tracking-wide transition-all duration-300 cursor-pointer ${
                  activeTab === idx
                    ? "bg-green-500 text-black font-bold shadow-[0_0_20px_rgba(34,197,94,0.3)] scale-105"
                    : "bg-white/5 border border-green-500/15 text-gray-300 hover:border-green-400 hover:text-white"
                }`}
              >
                // {group.title}
              </button>
            ))}
          </div>

          {/* SKILLS DISPLAY PANEL */}
          <div className="p-6 md:p-10 min-h-[260px] bg-black/40 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="grid sm:grid-cols-2 md:grid-cols-3 gap-4"
              >
                {skillGroups[activeTab].skills.map((skill, index) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                      className="group flex items-center gap-4 p-4 rounded-2xl border border-green-500/15 bg-white/[0.02] hover:border-green-400 hover:bg-green-500/5 hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                    >
                      <div className="w-10 h-10 rounded-xl bg-black/60 border border-green-500/20 flex items-center justify-center flex-shrink-0 group-hover:border-green-400 transition-colors">
                        <Icon
                          className="text-xl transition-transform duration-300 group-hover:scale-125"
                          style={{ color: skill.accent }}
                        />
                      </div>
                      <div>
                        <h4 className="text-white text-sm font-semibold tracking-wide">
                          {skill.name}
                        </h4>
                        <span className="text-[10px] text-green-400/70 uppercase tracking-widest">
                          Verified Stack
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* TERMINAL FOOTER */}
          <div className="px-6 py-4 border-t border-green-500/15 bg-white/[0.01] flex items-center justify-between text-xs text-gray-500">
            <span>Status: All systems optimal</span>
            <span className="text-green-400 animate-pulse">■ Ready for deployment</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}