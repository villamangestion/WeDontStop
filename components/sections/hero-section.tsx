"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden">
            {/* Parallax Background Video Placeholder */}
            <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/40 z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-20" />
                <video
                    className="w-full h-full object-cover opacity-60"
                    autoPlay
                    muted
                    loop
                    playsInline
                    poster="/placeholders/project-cover.jpg"
                >
                    <source src="https://cdn.coverr.co/videos/coverr-rave-party-lights-5494/1080p.mp4" type="video/mp4" />
                </video>
            </motion.div>

            {/* Content */}
            <div className="relative z-30 container mx-auto px-4 text-center">
                <div className="space-y-8">
                    <div className="overflow-hidden">
                        <motion.h1
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1], delay: 2.2 }} // Delay for Preloader
                            className="text-7xl md:text-[12rem] leading-none font-heading font-black tracking-tighter text-white mix-blend-difference"
                        >
                            WEDONTSTOP
                        </motion.h1>
                    </div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 2.8 }}
                        className="text-xl md:text-3xl text-gray-300 max-w-2xl mx-auto font-light tracking-wide"
                    >
                        Global coverage for electronic music culture. Not a moment missed.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 3 }}
                        className="flex flex-col md:flex-row gap-6 justify-center pt-8"
                    >
                        <Button size="lg" className="bg-white text-black hover:bg-gray-200 text-lg px-12 py-8 rounded-full font-bold tracking-wide transition-all duration-300 hover:scale-105" asChild>
                            <Link href="/work">View Work</Link>
                        </Button>
                        <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 text-lg px-12 py-8 rounded-full backdrop-blur-md transition-all duration-300 hover:scale-105" asChild>
                            <Link href="/contact">Book a Shoot</Link>
                        </Button>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 4, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 text-sm tracking-widest uppercase animate-bounce"
            >
                Scroll
            </motion.div>
        </section>
    );
}
