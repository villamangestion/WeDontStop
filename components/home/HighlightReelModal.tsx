"use client";

import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import { Play } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export function HighlightReelModal() {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <div className="group relative w-full h-full cursor-pointer overflow-hidden rounded-lg">
                    <div className="absolute inset-0 z-10 flex items-center justify-center">
                        <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 transition-transform duration-500 group-hover:scale-110">
                            <Play className="w-6 h-6 text-white fill-white ml-1" />
                        </div>
                    </div>
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500 z-0" />
                    <Image
                        src="/placeholders/hero/reel-thumb.jpg"
                        alt="Highlight Reel"
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                        priority
                    />
                    <div className="absolute bottom-4 left-4 z-10">
                        <span className="bg-accent-warm text-black text-[10px] font-bold px-2 py-1 rounded-sm uppercase tracking-widest">
                            Highlight Reel
                        </span>
                    </div>
                </div>
            </DialogTrigger>
            <DialogContent className="max-w-5xl w-[90vw] p-0 bg-black border-white/10 aspect-video overflow-hidden">
                <span className="sr-only">
                    <DialogTitle>Highlight Reel</DialogTitle>
                </span>
                <div className="relative w-full h-full bg-black flex items-center justify-center">
                    {/* Placeholder for actual video - linking to a placeholder or real asset if available */}
                    <div className="text-white text-center">
                        <p className="mb-4">NO SIGNAL</p>
                        <video
                            src="https://cdn.coverr.co/videos/coverr-rave-party-lights-5494/1080p.mp4"
                            controls
                            autoPlay
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
