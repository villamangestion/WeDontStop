"use client";

import { Play, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { VideoPlayerModal } from "./video-player-modal";

// Simplified type for demonstration
interface Video {
    id: string;
    title: string;
    slug: string;
    youtubeId: string;
    artistName: string | null;
    eventName: string | null;
    city: string | null;
    featured: boolean;
}

interface VideoSetFeaturedRowProps {
    videos: Video[];
    onPlay: (videoset: { youtubeId: string; title: string }) => void;
}

export function VideoSetFeaturedRow({ videos }: Omit<VideoSetFeaturedRowProps, "onPlay">) {
    const [playingVideo, setPlayingVideo] = useState<{ youtubeId: string; title: string } | null>(null);

    if (!videos || videos.length === 0) return null;

    // Just taking the top 3-4 for a simple static row, or scrollable
    return (
        <>
            <section className="container mx-auto px-4 py-8 mb-8 border-b border-white/5">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold font-heading text-accent-warm tracking-wider uppercase">Featured Sets</h2>
                    <Link href="#" className="hidden text-xs font-bold uppercase tracking-widest text-muted-foreground hover:text-white transition-colors">View All Featured</Link>
                </div>

                <div className="flex gap-6 overflow-x-auto pb-6 -mx-4 px-4 snap-x no-scrollbar">
                    {videos.map(video => (
                        <div key={video.id} className="min-w-[300px] md:min-w-[400px] snap-center group relative cursor-pointer" onClick={() => setPlayingVideo(video)}>
                            <div className="aspect-video relative rounded-lg overflow-hidden border border-white/10 bg-gray-900 shadow-xl">
                                <img
                                    src={`https://i.ytimg.com/vi/${video.youtubeId}/maxresdefault.jpg`}
                                    alt={video.title}
                                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                />
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />

                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity scale-90 group-hover:scale-100 duration-300">
                                    <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center shadow-lg text-black">
                                        <Play className="fill-current w-6 h-6 ml-1" />
                                    </div>
                                </div>

                                <div className="absolute top-4 left-4">
                                    <Badge className="bg-accent-laser text-black hover:bg-accent-laser font-bold">FEATURED</Badge>
                                </div>

                                <div className="absolute bottom-4 left-4 right-4">
                                    <h3 className="text-xl font-bold text-white leading-tight mb-1">{video.title}</h3>
                                    <p className="text-sm text-gray-300">{video.artistName} {video.artistName && video.eventName && '•'} {video.eventName}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <VideoPlayerModal
                isOpen={!!playingVideo}
                onClose={() => setPlayingVideo(null)}
                video={playingVideo}
            />
        </>
    );
}
