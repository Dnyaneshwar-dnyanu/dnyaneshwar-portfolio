import { useState } from "react";
import { motion } from "framer-motion";
import SectionTitle from "../components/SectionTitle";
import { Mail, MessageCircle, Send, Terminal } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { toast } from "react-hot-toast";

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleMailTo = async (e) => {
        e.preventDefault();

        // 1. Trim Inputs
        const trimmedName = formData.name.trim();
        const trimmedEmail = formData.email.trim();
        const trimmedMessage = formData.message.trim();

        // 2. Client-side Validation
        if (!trimmedName || !trimmedEmail || !trimmedMessage) {
            toast.error("Please fill in all fields.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmedEmail)) {
            toast.error("Please enter a valid email address.");
            return;
        }

        // Prevent double submission
        if (isSubmitting) return;

        setIsSubmitting(true);
        const loadingToast = toast.loading("Sending message...");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: trimmedName,
                    email: trimmedEmail,
                    message: trimmedMessage
                }),
            });

            const result = await response.json();

            // Dismiss loading toast
            toast.dismiss(loadingToast);

            if (!response.ok) {
                throw new Error(result.error || "Failed to send email");
            }

            toast.success("Message sent successfully!");
            // Reset form on success
            setFormData({ name: "", email: "", message: "" });
        }
        catch (err) {
            // Dismiss loading toast
            toast.dismiss(loadingToast);
            console.error("Form submission error:", err);
            toast.error(err.message || "Failed to send message. Please try again.");
        }
        finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section
            id="contact"
            className="relative py-28 bg-black overflow-hidden font-mono"
        >
            {/* Background glow & scanline grid */}
            <div className="absolute left-0 top-20 w-96 h-96 bg-green-500/10 blur-[140px] rounded-full pointer-events-none" />
            <div className="absolute right-0 bottom-10 w-80 h-80 bg-green-400/10 blur-[120px] rounded-full pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.02)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-10 relative z-10">
                <SectionTitle
                    title="Let's Connect"
                    subtitle="Get In Touch"
                />

                <motion.div
                    initial={{ opacity: 0, y: 80 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="flex flex-col gap-10 rounded-3xl border border-green-500/30 bg-black/80 backdrop-blur-2xl p-6 md:p-12 shadow-[0_0_40px_rgba(34,197,94,0.08)] overflow-hidden"
                >
                    {/* LEFT FORM / TERMINAL CONTAINER */}
                    <div className="rounded-3xl flex flex-col items-center bg-black/50 border border-green-500/20 backdrop-blur-xl shadow-[0_0_35px_rgba(34,197,94,0.08)] w-full overflow-hidden">
                        
                        {/* Terminal Window Top Bar */}
                        <div className="w-full flex items-center justify-between px-6 py-3 border-b border-green-500/15 bg-white/[0.02] text-xs text-gray-400">
                            <div className="flex items-center gap-2">
                                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                            </div>
                            <div className="text-green-400 flex items-center gap-1.5">
                                <Terminal size={12} />
                                <span>transmit_packet // contact.sh</span>
                            </div>
                        </div>

                        <div className="p-6 md:p-10 w-full flex flex-col items-center">
                            <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 tracking-tight text-center">
                                Send a Message
                            </h3>

                            <p className="text-gray-300 leading-relaxed mb-8 text-center max-w-lg font-sans text-sm md:text-base">
                                Have an idea, collaboration, or opportunity? Let’s build something meaningful together.
                            </p>

                            <form onSubmit={handleMailTo} className="w-full space-y-6">

                                {/* NAME + EMAIL */}
                                <div className="grid md:grid-cols-2 gap-5">
                                    <div className="relative">
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            required
                                            aria-label="Your Name"
                                            placeholder="Your Name"
                                            className="w-full px-6 py-4 rounded-2xl bg-black/60 border border-green-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-green-400 focus:shadow-[0_0_25px_rgba(34,197,94,0.15)] transition font-sans text-sm"
                                        />
                                    </div>

                                    <div className="relative">
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                            aria-label="Your Email Address"
                                            placeholder="Your Email"
                                            className="w-full px-6 py-4 rounded-2xl bg-black/60 border border-green-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-green-400 focus:shadow-[0_0_25px_rgba(34,197,94,0.15)] transition font-sans text-sm"
                                        />
                                    </div>
                                </div>

                                {/* MESSAGE */}
                                <textarea
                                    rows="4"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    aria-label="Your Message Content"
                                    placeholder="Tell me about your project, idea, or message..."
                                    className="w-full px-6 py-5 rounded-2xl bg-black/60 border border-green-500/20 text-white placeholder-gray-500 focus:outline-none focus:border-green-400 focus:shadow-[0_0_25px_rgba(34,197,94,0.15)] transition resize-none font-sans text-sm"
                                />

                                <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-2">
                                    {/* BUTTON */}
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="group w-full md:w-auto inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-green-500 text-black font-semibold hover:scale-105 hover:shadow-[0_0_35px_rgba(34,197,94,0.4)] transition duration-300 disabled:opacity-50 disabled:pointer-events-none disabled:hover:scale-100 disabled:hover:shadow-none"
                                    >
                                        {isSubmitting ? (
                                            <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                        ) : (
                                            <Send
                                                size={18}
                                                className="group-hover:translate-x-1 transition duration-300"
                                            />
                                        )}
                                        {isSubmitting ? "Transmitting..." : "Send Message"}
                                    </button>

                                    {/* SOCIAL DOCK */}
                                    <div className="flex gap-3 lg:gap-4 flex-wrap justify-center">
                                        <a
                                            href={`https://wa.me/${import.meta.env.VITE_PHONE_NO}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Contact via WhatsApp"
                                            className="group/tooltip relative w-11 h-11 lg:w-12 lg:h-12 rounded-xl border border-green-500/20 bg-black/60 flex items-center justify-center hover:border-green-400 hover:bg-green-500/10 hover:shadow-[0_0_25px_rgba(34,197,94,0.25)] hover:-translate-y-1 transition duration-300"
                                        >
                                            <MessageCircle className="text-green-400 text-xl group-hover:scale-110 transition duration-300" />
                                            <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-black/90 border border-green-500/20 text-white text-[10px] font-medium tracking-wide opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-20 shadow-lg">
                                                WhatsApp
                                            </span>
                                        </a>

                                        <a
                                            href={import.meta.env.VITE_GITHUB_URL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Visit my GitHub profile"
                                            className="group/tooltip relative w-11 h-11 lg:w-12 lg:h-12 rounded-xl border border-green-500/20 bg-black/60 flex items-center justify-center hover:border-green-400 hover:bg-green-500/10 hover:shadow-[0_0_25px_rgba(34,197,94,0.25)] hover:-translate-y-1 transition duration-300"
                                        >
                                            <FaGithub className="text-green-400 text-xl group-hover:scale-110 transition duration-300" />
                                            <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-black/90 border border-green-500/20 text-white text-[10px] font-medium tracking-wide opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-20 shadow-lg">
                                                GitHub
                                            </span>
                                        </a>

                                        <a
                                            href={import.meta.env.VITE_LINKEDIN_URL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Visit my LinkedIn profile"
                                            className="group/tooltip relative w-11 h-11 lg:w-12 lg:h-12 rounded-xl border border-green-500/20 bg-black/60 flex items-center justify-center hover:border-green-400 hover:bg-green-500/10 hover:shadow-[0_0_25px_rgba(34,197,94,0.25)] hover:-translate-y-1 transition duration-300"
                                        >
                                            <FaLinkedinIn className="text-green-400 text-xl group-hover:scale-110 transition duration-300" />
                                            <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-black/90 border border-green-500/20 text-white text-[10px] font-medium tracking-wide opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-20 shadow-lg">
                                                LinkedIn
                                            </span>
                                        </a>

                                        <a
                                            href={`mailto:${import.meta.env.VITE_MY_EMAIL}`}
                                            aria-label="Send direct email"
                                            className="group/tooltip relative w-11 h-11 lg:w-12 lg:h-12 rounded-xl border border-green-500/20 bg-black/60 flex items-center justify-center hover:border-green-400 hover:bg-green-500/10 hover:shadow-[0_0_25px_rgba(34,197,94,0.25)] hover:-translate-y-1 transition duration-300"
                                        >
                                            <Mail className="text-green-400 text-xl group-hover:scale-110 transition duration-300" />
                                            <span className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-black/90 border border-green-500/20 text-white text-[10px] font-medium tracking-wide opacity-0 group-hover/tooltip:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-20 shadow-lg">
                                                Gmail
                                            </span>
                                        </a>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}