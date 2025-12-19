"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X } from "lucide-react";

interface VideoPlayerModalProps {
    isOpen: boolean;
    onClose: () => void;
    // We expect a simplified object or just the ID/Title
    video: {
        youtubeId: string;
        title: string;
    } | null;
}

export function VideoPlayerModal({ isOpen, onClose, video }: VideoPlayerModalProps) {
    if (!video) return null;

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="max-w-5xl bg-black border-white/10 p-0 overflow-hidden sm:rounded-xl">
                <div className="relative aspect-video w-full bg-black">
                    <iframe
                        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`}
                        title={video.title}
                        className="absolute inset-0 w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                </div>
                <div className="absolute top-4 right-4 z-50">
                    <button onClick={onClose} className="p-2 bg-black/50 hover:bg-black/80 rounded-full text-white transition-colors backdrop-blur-md">
                        <X className="w-5 h-5" />
                    </button>
                </div>
            </DialogContent>
        </Dialog>
    );
}
