"use client";

import { Play, Camera, Film } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

// Prop interface matching the backend DTO partially
interface VideoSetCardProps {
    videoset: {
        id: string;
        title: string;
        slug: string;
        youtubeId: string;
        artistName: string | null;
        eventName: string | null;
        venue: string | null;
        city: string | null;
        date: Date | null;
        featured: boolean;
        tags: { id: string; name: string }[];
    };
    onPlay: (video: { youtubeId: string; title: string }) => void;
}

export function VideoSetCard({ videoset, onPlay }: VideoSetCardProps) {
    const year = videoset.date ? new Date(videoset.date).getFullYear() : null;

    return (
        <div className="group relative flex flex-col gap-3">
            {/* Thumbnail */}
            <div
                className="relative aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-black shadow-lg transition-transform duration-500 group-hover:scale-[1.02] cursor-pointer"
                onClick={() => onPlay({ youtubeId: videoset.youtubeId, title: videoset.title })}
            >
                {/* Image */}
                <img
                    src={`https://i.ytimg.com/vi/${videoset.youtubeId}/maxresdefault.jpg`}
                    alt={videoset.title}
                    className="h-full w-full object-cover opacity-90 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
                    loading="lazy"
                    onError={(e) => {
                        // Fallback to hqdefault if maxres not available - naive simple logic
                        (e.target as HTMLImageElement).src = `https://i.ytimg.com/vi/${videoset.youtubeId}/hqdefault.jpg`;
                    }}
                />

                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent-warm/90 text-black shadow-[0_0_30px_rgba(255,87,34,0.4)] backdrop-blur-sm transition-transform duration-300 hover:scale-110">
                        <Play className="h-6 w-6 ml-1 fill-current" />
                    </div>
                </div>

                {/* Badges Top Left */}
                <div className="absolute top-3 left-3 flex gap-2">
                    {videoset.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag.id} variant="secondary" className="backdrop-blur-md bg-black/50 hover:bg-black/70 border-white/10 text-xs font-bold tracking-wider">
                            {tag.name}
                        </Badge>
                    ))}
                    {year && (
                        <Badge variant="outline" className="backdrop-blur-md bg-black/50 border-white/10 text-white text-xs font-bold">
                            {year}
                        </Badge>
                    )}
                </div>

                {/* Bottom Duration/Type (Optional placeholder) */}
                <div className="absolute bottom-3 right-3">
                    <div className="flex items-center gap-1 rounded bg-black/60 px-2 py-1 text-xs font-medium text-white backdrop-blur-md">
                        <Film className="h-3 w-3" />
                        <span>Full Set</span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="flex flex-col gap-1">
                <div className="flex items-start justify-between">
                    <h3 className="font-heading text-lg font-bold leading-tight text-white group-hover:text-amber-100 transition-colors line-clamp-2">
                        {videoset.title}
                    </h3>
                </div>

                <div className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
                    {videoset.artistName && <span className="text-gray-300 font-medium">{videoset.artistName}</span>}
                    {(videoset.artistName && (videoset.venue || videoset.eventName)) && <span className="text-white/20">•</span>}
                    {videoset.venue || videoset.eventName}
                    {(videoset.city) && <span className="text-white/20">•</span>}
                    {videoset.city}
                </div>
            </div>

            {/* Context Actions */}
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                {/* Could put save/like button here */}
            </div>

            {/* Link to detail page */}
            <div className="mt-2 text-xs">
                <Link href={`/videosets/${videoset.slug}`} className="text-accent-warm hover:text-white transition-colors font-bold uppercase tracking-wider flex items-center gap-1">
                    Details <span aria-hidden="true">&rarr;</span>
                </Link>
            </div>
        </div>
    );
}
