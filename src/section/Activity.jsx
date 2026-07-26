import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import { ExternalLink, Terminal } from "lucide-react";
import { profiles } from "../data/Profile.data";

export default function Activity() {
  return (
    <section
      id="activity"
      className="relative py-28 bg-black overflow-hidden font-mono"
    >
      {/* Glow */}
      <div className="absolute left-0 top-20 w-96 h-96 bg-green-500/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute right-0 bottom-10 w-80 h-80 bg-green-400/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Scanline Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 relative z-10">
        <SectionTitle
          title="Developer Activity"
          subtitle="Code Presence"
        />

        {/* CODING PROFILES */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {profiles.map((profile, index) => {
            const Icon = profile.icon;

            return (
              <motion.div
                key={profile.name}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.4,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                }}
                className="rounded-3xl border border-green-500/20 bg-black/60 backdrop-blur-2xl overflow-hidden shadow-[0_0_25px_rgba(34,197,94,0.08)] hover:shadow-[0_0_45px_rgba(34,197,94,0.18)] hover:border-green-400/40 transition duration-300 flex flex-col justify-between"
              >
                {/* Terminal Window Top Bar */}
                <div className="flex items-center justify-between px-6 py-3 border-b border-green-500/15 bg-white/[0.02] text-xs text-gray-400">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  </div>
                  <div className="text-green-400 flex items-center gap-1.5">
                    <Terminal size={12} />
                    <span>repo_link // 0{index + 1}</span>
                  </div>
                </div>

                <div className="p-8 flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-black/80 border border-green-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(34,197,94,0.1)]">
                        <Icon className={`text-3xl ${profile.color}`} />
                      </div>
                      <span className="text-xs px-2.5 py-1 rounded-md border border-green-500/20 bg-green-500/5 text-green-400 uppercase tracking-widest">
                        Connected
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-1 tracking-tight">
                      {profile.name}
                    </h3>

                    <p className="text-green-400 text-sm mb-4 font-mono">
                      {profile.username}
                    </p>

                    <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8 font-sans">
                      {profile.description}
                    </p>
                  </div>

                  <a
                    href={profile.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl border border-green-500/30 bg-green-500/5 text-green-400 font-semibold hover:bg-green-500 hover:text-black hover:shadow-[0_0_20px_rgba(34,197,94,0.4)] transition duration-300"
                  >
                    Visit Profile
                    <ExternalLink size={16} />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}