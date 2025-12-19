"use client";

import { useState } from "react";
import Image from "next/image";
import { Lightbox } from "@/components/lightbox/Lightbox"; // Assuming existing or need to update
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import type { Still, Media, Tag } from "@prisma/client";

type StillWithRelations = Still & { media: Media; tags: Tag[] };

export function StillsMasonry({ stills, view = "masonry" }: { stills: StillWithRelations[], view: "masonry" | "grid" }) {
    if (stills.length === 0) {
        return (
            <div className="py-20 text-center">
                <p className="text-2xl text-gray-600 font-heading">No moments found.</p>
                <p className="text-gray-500 mt-2">Try adjusting your filters.</p>
            </div>
        )
    }

    return (
        <div className={cn(
            "w-full transition-all duration-500 ease-in-out",
            view === "masonry" ? "columns-1 md:columns-3 gap-4 space-y-4" : "grid grid-cols-2 md:grid-cols-4 gap-4"
        )}>
            <AnimatePresence>
                {stills.map((still, i) => (
                    <motion.div
                        key={still.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ duration: 0.4, delay: i * 0.05 }}
                        className="break-inside-avoid relative group cursor-pointer overflow-hidden rounded-sm bg-gray-900 border border-white/5"
                    >
                        <Lightbox still={still}>
                            <div className={cn(
                                "relative w-full",
                                view === "grid" ? "aspect-[4/5]" : "aspect-auto"
                            )}>
                                <Image
                                    src={still.media.url}
                                    alt={still.title || "Still"}
                                    width={view === "masonry" ? still.media.width || 800 : 600}
                                    height={view === "masonry" ? still.media.height || 1000 : 800}
                                    className={cn(
                                        "w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105",
                                        view === "grid" && "h-full absolute inset-0"
                                    )}
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                        <p className="text-white font-bold text-sm leading-tight">{still.venue}</p>
                                        <p className="text-gray-400 text-xs uppercase tracking-widest">{still.city}</p>
                                    </div>
                                </div>

                                {/* View Badge */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                                    <span className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
                                        View
                                    </span>
                                </div>
                            </div>
                        </Lightbox>
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
}
