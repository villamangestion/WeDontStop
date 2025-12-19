import { getVideoSetBySlug } from "@/lib/repositories/videoset-repo";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, Calendar, MapPin, Music } from "lucide-react";
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const videoSet = await getVideoSetBySlug(params.slug);
    if (!videoSet) return { title: "Video Not Found" };
    return {
        title: `${videoSet.title} | WEDONTSTOP Media`,
        description: `Watch full set: ${videoSet.title}. Filmed in ${videoSet.city}.`,
    };
}

export default async function VideoSetDetailPage({ params }: { params: { slug: string } }) {
    const videoSet = await getVideoSetBySlug(params.slug);

    if (!videoSet) {
        notFound();
    }

    const v = videoSet;

    return (
        <div className="min-h-screen bg-black pb-20">
            {/* Simple Back Button Header */}
            <div className="container mx-auto px-4 py-8">
                <Button variant="ghost" asChild className="text-white hover:text-accent-warm pl-0 gap-2">
                    <Link href="/videosets"><ArrowLeft className="w-4 h-4" /> Back to Videosets</Link>
                </Button>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4">
                <div className="max-w-5xl mx-auto">
                    {/* Video Player */}
                    <div className="aspect-video w-full bg-black rounded-xl overflow-hidden shadow-2xl shadow-accent-warm/10 border border-white/10 mb-8">
                        <iframe
                            src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
                            title={v.title}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    </div>

                    {/* Info */}
                    <div className="flex flex-col md:flex-row gap-8 justify-between items-start">
                        <div className="space-y-4 max-w-2xl">
                            <div className="flex gap-2">
                                {v.tags.map((t: any) => <Badge key={t.id} variant="secondary">{t.name}</Badge>)}
                            </div>
                            <h1 className="text-3xl md:text-5xl font-heading font-black text-white">{v.title}</h1>

                            <div className="flex flex-col gap-2 text-gray-400 mt-2">
                                <div className="flex items-center gap-2">
                                    <Music className="w-4 h-4 text-accent-warm" />
                                    <span className="text-lg text-gray-200 font-bold">{v.artistName}</span>
                                </div>
                                {(v.venue || v.eventName) && (
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-accent-warm" />
                                        <span>{v.venue} {v.venue && v.eventName && '•'} {v.eventName} {v.city && `(${v.city})`}</span>
                                    </div>
                                )}
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-accent-warm" />
                                    <span>{v.date ? new Date(v.date).toLocaleDateString() : 'Unknown Date'}</span>
                                </div>
                            </div>

                            <p className="text-muted-foreground mt-4 leading-relaxed">
                                Full set captured live. Experience the energy and sound from the booth perspective.
                            </p>
                        </div>

                        {/* Actions / Sidebar */}
                        <div className="w-full md:w-64 flex flex-col gap-4">
                            {/* Share or other actions */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
