import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import { stats, strengths } from "../data/AboutData";
import NumberCounter from "../components/NumberCounter";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-28 bg-black overflow-hidden font-mono"
    >
      {/* Background Glows & Scanline Grid */}
      <div className="absolute left-0 top-20 w-80 h-80 bg-green-500/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 relative z-10">
        <SectionTitle
          title="About Me"
          subtitle="Who I Am"
        />

        <div className="grid lg:grid-cols-12 gap-10 items-stretch">

          {/* LEFT: TERMINAL PROFILE BOX (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-5 relative rounded-3xl border border-green-500/20 bg-black/60 backdrop-blur-2xl p-8 flex flex-col justify-between shadow-[0_0_40px_rgba(34,197,94,0.08)] overflow-hidden"
          >
            {/* Window Dots Header */}
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-green-500/15 mb-6">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <span className="text-xs text-gray-400 tracking-wider">bio.config.json</span>
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border border-green-500/20 bg-green-500/5 text-green-400 text-xs uppercase tracking-widest mb-4">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                Software Engineer
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 tracking-tight font-sans">
                Building Digital Products with Purpose
              </h3>

              <div className="text-gray-300 text-sm md:text-base leading-relaxed font-sans">
                <p>
                  I'm Dnyaneshwar, a Computer Science undergraduate in Bengaluru specializing in the MERN stack and REST APIs. Passionate about software engineering and clean code, I build modern, high-performance web applications that turn complex ideas into real-world solutions.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-green-500/15 flex items-center justify-between text-xs text-gray-500">
              <span>Location: Bengaluru, India</span>
              <span className="text-green-400">Status: Online</span>
            </div>
          </motion.div>

          {/* RIGHT: STATS & STRENGTHS MATRIX (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-7 flex flex-col justify-between gap-8"
          >
            {/* Stats Grid */}
            <div className="grid sm:grid-cols-3 gap-5">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl border border-green-500/20 bg-white/[0.02] backdrop-blur-xl p-6 text-center hover:scale-105 transition duration-300 shadow-[0_0_20px_rgba(34,197,94,0.08)] flex flex-col justify-center"
                >
                  <h4 className="text-3xl md:text-4xl font-bold text-green-400">
                    <NumberCounter value={stat.value} />
                  </h4>
                  <p className="text-gray-300 text-xs md:text-sm mt-2 font-medium">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Strengths Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {strengths.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  viewport={{ once: true }}
                  className="group rounded-2xl px-5 py-4 border border-green-500/15 bg-black/40 text-green-300 font-medium hover:bg-green-500 hover:text-black hover:border-green-400 transition-all duration-300 cursor-pointer flex items-center justify-between"
                >
                  <span>{item}</span>
                  <span className="text-xs opacity-50 group-hover:opacity-100 transition-opacity">#0{index + 1}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}