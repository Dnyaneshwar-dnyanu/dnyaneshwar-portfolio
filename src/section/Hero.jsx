import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { BookOpen, FolderOpen, Terminal, Cpu } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 lg:pt-0 bg-black text-white overflow-hidden flex items-center font-mono"
    >
      {/* Background Glows */}
      <div className="absolute top-20 left-10 w-80 h-80 bg-green-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-green-400/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.04)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 lg:px-16 w-full flex flex-col lg:flex-row items-center justify-between gap-16 py-12">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="flex-1 text-center lg:text-left"
        >
          {/* Tech Status Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-green-500/20 bg-green-500/5 text-green-400 text-xs tracking-wider mb-6">
            <Terminal size={14} />
            <span>SYS_ACTIVE // PORTFOLIO_V2</span>
          </div>

          <p className="text-gray-400 text-lg md:text-xl mb-2 tracking-wide font-sans">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white font-sans">
            Dnyaneshwar
          </h1>

          <div className="text-xl md:text-3xl font-semibold mt-4 h-16 text-green-400 flex items-center justify-center lg:justify-start">
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                1500,
                "MERN Stack Developer",
                1500,
                "Problem Solver",
                1500,
                "React Developer",
                1500,
                "Backend Enthusiast",
                1500,
                "Software Engineer",
                1500,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="text-gray-300 text-base md:text-lg mt-4 max-w-xl leading-relaxed font-sans">
            Full Stack Developer skilled in MERN stack, REST APIs, and modern
            web development. Passionate about building scalable applications and
            solving real-world problems through clean and efficient code.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start font-sans">
            <a
              href="#projects"
              className="group px-8 py-4 rounded-xl bg-green-500 text-black font-semibold flex items-center justify-center gap-3 hover:scale-105 hover:shadow-[0_0_35px_rgba(34,197,94,0.4)] transition duration-300 cursor-pointer"
            >
              <FolderOpen size={18} />
              View Projects
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-8 py-4 rounded-xl border border-green-500/30 bg-white/[0.02] backdrop-blur-md text-green-400 font-semibold flex items-center justify-center gap-3 hover:bg-green-500 hover:text-black hover:scale-105 transition duration-300 cursor-pointer"
            >
              <BookOpen size={18} />
              View Resume
            </a>
          </div>
        </motion.div>

        {/* RIGHT CONTENT: CYBER TERMINAL IMAGE CONTAINER */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          className="flex-1 flex justify-center w-full max-w-md lg:max-w-none"
        >
          <div className="relative w-full max-w-[360px] md:max-w-[400px]">
            
            {/* Ambient Glow Box */}
            <div className="absolute -inset-2 bg-gradient-to-r from-green-500/20 to-emerald-500/10 rounded-3xl blur-xl pointer-events-none" />

            {/* Terminal Window Card */}
            <div className="relative rounded-3xl border border-green-500/30 bg-black/80 backdrop-blur-2xl p-4 shadow-[0_0_50px_rgba(34,197,94,0.12)] hover:shadow-[0_0_50px_rgba(34,197,94,0.12)]">
              
              {/* Window Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-green-500/15">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-red-500/80" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <span className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="text-xs text-gray-400 flex items-center gap-1.5">
                  <Cpu size={12} className="text-green-400" />
                  <span>profile.entity</span>
                </div>
              </div>

              {/* Image Frame with Cyber Corners */}
              <div className="relative rounded-2xl overflow-hidden border border-green-500/20 bg-neutral-900 aspect-[4/5] group">
                
                {/* Tech Scanline Overlay Effect */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[size:100%_4px] z-10 pointer-events-none opacity-60" />

                <img
                  src="/profile-img.jpeg"
                  alt="Dnyaneshwar Bhajantri"
                  className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />

                {/* Bottom Overlay Info Tag */}
                <div className="absolute bottom-3 left-3 right-3 z-20 p-3 rounded-xl bg-black/80 backdrop-blur-md border border-green-500/20 flex items-center justify-between text-xs">
                  <span className="text-gray-300 font-mono">STATUS: ONLINE</span>
                  <span className="text-green-400 font-mono animate-pulse">● SECURE</span>
                </div>
              </div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}