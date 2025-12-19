"use client";

import { Play, Camera, Instagram } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function ServicesSection() {
    return (
        <section className="bg-black py-32 border-t border-white/5 relative overflow-hidden">
            {/* Background noise can go here if distinct from global */}
            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center max-w-4xl mx-auto mb-24">
                    <span className="text-accent-warm font-bold uppercase tracking-[0.2em] text-xs">Services</span>
                    <h2 className="text-5xl md:text-8xl font-heading font-black text-white mt-6 tracking-tighter">
                        WHATEVER THE <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-600">NIGHT BRINGS.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <ServiceCard
                        icon={<Play className="w-12 h-12 text-white" />}
                        title="Event Coverage"
                        desc="Full production teams for festivals and club nights. We capture the energy, the crowd, and the moments that matter."
                        delay={0.1}
                    />
                    <ServiceCard
                        icon={<Instagram className="w-12 h-12 text-white" />}
                        title="Social Content"
                        desc="Vertical reels, quick turnarounds. Content ready for Instagram and TikTok while the party is still going."
                        delay={0.2}
                    />
                    <ServiceCard
                        icon={<Camera className="w-12 h-12 text-white" />}
                        title="Press & Portraits"
                        desc="Studio quality photography for artist press kits. Editorial style that stands out on Resident Advisor."
                        delay={0.3}
                    />
                </div>
            </div>
        </section>
    );
}

function ServiceCard({ icon, title, desc, delay }: { icon: React.ReactNode, title: string, desc: string, delay: number }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.8, delay, ease: "easeOut" }}
            className="group relative p-10 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors duration-500"
        >
            <div className="absolute top-0 right-0 p-10 opacity-0 group-hover:opacity-10 transition-opacity duration-500 transform group-hover:scale-125">
                {icon}
            </div>

            <div className="mb-8 p-4 bg-white/5 w-fit rounded-xl border border-white/10 group-hover:border-white/30 transition-colors">
                {icon}
            </div>

            <h3 className="text-3xl font-heading font-bold text-white mb-6 group-hover:text-accent-warm transition-colors">{title}</h3>
            <p className="text-gray-400 leading-relaxed group-hover:text-gray-300">{desc}</p>
        </motion.div>
    )
}
