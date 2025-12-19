"use client";

import { useState } from "react";
import { VideoSetCard } from "./video-set-card";
import { VideoPlayerModal } from "./video-player-modal";
// Import the VideoSet type or define a compatible interface
// For now, using inline interface matching the one in VideoSetCard

interface VideoSet {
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
}

interface VideoSetGridProps {
    videos: VideoSet[];
}

export function VideoSetGrid({ videos }: VideoSetGridProps) {
    const [selectedVideo, setSelectedVideo] = useState<{ youtubeId: string; title: string } | null>(null);

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                {videos.map((video) => (
                    <VideoSetCard
                        key={video.id}
                        videoset={video}
                        onPlay={(v) => setSelectedVideo(v)}
                    />
                ))}
            </div>

            {/* Empty State */}
            {videos.length === 0 && (
                <div className="text-center py-20 border border-dashed border-white/10 rounded-xl bg-white/5">
                    <p className="text-muted-foreground mb-4">No videos found matching your filters.</p>
                    <button onClick={() => window.location.href = '/videosets'} className="text-accent-warm hover:text-white underline text-sm">Clear all filters</button>
                </div>
            )}

            <VideoPlayerModal
                isOpen={!!selectedVideo}
                onClose={() => setSelectedVideo(null)}
                video={selectedVideo}
            />
        </>
    );
}
