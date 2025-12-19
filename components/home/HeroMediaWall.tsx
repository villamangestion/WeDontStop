"use client";

import Image from "next/image";
import Link from "next/link";
import { HighlightReelModal } from "./HighlightReelModal";
import { motion } from "framer-motion";

export function HeroMediaWall() {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 grid-rows-3 gap-3 h-[400px] md:h-[600px] w-full">
            {/* 1. Large Highlight Reel (Spans 2 cols, 2 rows) */}
            <motion.div
                className="col-span-2 row-span-2 relative rounded-lg overflow-hidden bg-gray-900 border border-white/5"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
            >
                <HighlightReelModal />
            </motion.div>

            {/* 2. Portrait (Spans 1 col, 2 rows) - Right Side */}
            <motion.div
                className="col-span-1 row-span-2 relative rounded-lg overflow-hidden bg-gray-900 border border-white/5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <Link href="/stills" className="block w-full h-full group">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
                    <Image
                        src="/placeholders/hero/portrait.jpg"
                        alt="Portrait"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 33vw, 20vw"
                    />
                    <div className="absolute bottom-3 left-3 z-20">
                        <span className="text-white/80 text-[10px] uppercase tracking-widest border border-white/20 px-2 py-1 rounded-full group-hover:bg-white group-hover:text-black transition-colors">
                            Portraits
                        </span>
                    </div>
                </Link>
            </motion.div>

            {/* 3. Small Still 1 */}
            <motion.div
                className="col-span-1 row-span-1 relative rounded-lg overflow-hidden bg-gray-900 border border-white/5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
            >
                <Link href="/work" className="block w-full h-full group">
                    <Image
                        src="/placeholders/hero/still-1.jpg"
                        alt="Event Still"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="20vw"
                    />
                </Link>
            </motion.div>

            {/* 4. Small Still 2 */}
            <motion.div
                className="col-span-1 row-span-1 relative rounded-lg overflow-hidden bg-gray-900 border border-white/5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
            >
                <Link href="/videosets" className="block w-full h-full group">
                    <Image
                        src="/placeholders/hero/still-2.jpg"
                        alt="Crowd Shot"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="20vw"
                    />
                </Link>
            </motion.div>

            {/* 5. Small Still 3 */}
            <motion.div
                className="col-span-1 row-span-1 relative rounded-lg overflow-hidden bg-gray-900 border border-white/5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
            >
                <Link href="/stills" className="block w-full h-full group">
                    <Image
                        src="/placeholders/hero/still-3.jpg"
                        alt="Detail Shot"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="20vw"
                    />
                </Link>
            </motion.div>
        </div>
    );
}
