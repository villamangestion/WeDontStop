"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function HeroContent({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex flex-col justify-center h-full z-10 relative">
            {/* Badge */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex items-center gap-2 mb-6"
            >
                <div className="w-8 h-[2px] bg-accent-warm" />
                <span className="text-accent-warm font-bold uppercase tracking-[0.2em] text-xs">
                    Film & Photo — DJ Events
                </span>
            </motion.div>

            {/* H1 */}
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-4xl md:text-6xl font-heading font-black text-white leading-[1.1] md:leading-[1] tracking-tighter mb-6"
            >
                Cinematic coverage for <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                    electronic music culture.
                </span>
            </motion.h1>

            {/* Subcopy */}
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-lg text-gray-400 font-light max-w-lg mb-8 leading-relaxed"
            >
                From booth to crowd — clean edits, sharp stills, fast turnaround.
                We capture the energy that defines the scene.
            </motion.p>

            {/* CTAs */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex flex-wrap gap-4 mb-12"
            >
                <Button asChild size="lg" className="bg-accent-warm text-black hover:bg-white hover:scale-105 transition-all duration-300 rounded-full font-bold px-8 py-6 text-lg">
                    <Link href="/contact">Book Now <ArrowUpRight className="ml-2 w-5 h-5" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 rounded-full px-8 py-6 text-lg">
                    <Link href="/work">View Work</Link>
                </Button>
            </motion.div>

            {/* Small Links */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="flex gap-6 mb-12 text-sm font-medium text-gray-500"
            >
                <Link href="/videosets" className="hover:text-white transition-colors flex items-center gap-1 group">
                    See videosets <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/stills" className="hover:text-white transition-colors flex items-center gap-1 group">
                    Explore stills <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </Link>
            </motion.div>

            {/* Trusted By & Stats (Server Content injected here) */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="border-t border-white/5 pt-8"
            >
                <div>
                    <span className="text-xs uppercase tracking-widest text-gray-600 block mb-4">Trusted by</span>
                    <div className="flex gap-4 opacity-40 grayscale hover:grayscale-0 transition-all duration-500 mb-6">
                        {/* Placeholder Logos */}
                        {['Circoloco', 'DC10', 'Amnesia', 'Pacha'].map(name => (
                            <div key={name} className="h-6 w-auto flex items-center justify-center font-heading font-bold text-lg text-white/50 border border-white/10 px-3 rounded">
                                {name}
                            </div>
                        ))}
                    </div>
                </div>
                {/* Stats */}
                {children}
            </motion.div>
        </div>
    )
}
