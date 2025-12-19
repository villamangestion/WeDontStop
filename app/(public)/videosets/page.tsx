import { getVideoSets, getFilterOptions } from "@/lib/repositories/videoset-repo";
import { Suspense } from "react";
import { VideoSetFilters } from "@/components/videosets/video-set-filters";
import { VideoSetFeaturedRow } from "@/components/videosets/video-set-featured-row";
import { VideoSetGrid } from "@/components/videosets/video-set-grid";
import { Button } from "@/components/ui/button";
import Link from "next/link";


export const metadata = {
    title: "Videosets | WEDONTSTOP Media",
    description: "Full-length sets filmed from the booth. Clean audio, cinematic lighting, crowd energy.",
};

export default async function VideosetsPage({
    searchParams,
}: {
    searchParams: { search?: string; page?: string, tagSlug?: string, venue?: string, city?: string, sort?: string, year?: string };
}) {
    const page = Number(searchParams.page) || 1;
    const search = searchParams.search || "";
    const tagSlug = searchParams.tagSlug;
    const venue = searchParams.venue;
    const city = searchParams.city;
    const sort = searchParams.sort as any;
    const year = searchParams.year;

    // Parallel data fetching
    const [
        { data: videosets, meta },
        filterOptions,
        { data: featuredVideos }
    ] = await Promise.all([
        getVideoSets({ page, limit: 12, search, tagSlug, venue, city, sort, year }),
        getFilterOptions(),
        getVideoSets({ featured: true, limit: 6 }) // Separate fetch for featured carousel
    ]);

    // Generate years (simple range for now, e.g., 2020-2025)
    // Ideally we'd map this from actual content, but static range is safe "patch"
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 6 }, (_, i) => ({ label: (currentYear - i).toString(), value: (currentYear - i).toString() }));

    return (
        <div className="min-h-screen bg-black text-white">
            {/* A. Editorial Header */}
            <div className="relative py-24 md:py-32 overflow-hidden">
                {/* Background & Grain */}
                <div className="absolute inset-0 bg-neutral-900">
                    <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black"></div>
                    {/* Vignette */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)]"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row justify-between items-end gap-8">
                    <div className="max-w-3xl">
                        <span className="text-accent-warm font-bold uppercase tracking-widest text-xs mb-4 block">Archive</span>
                        <h1 className="text-5xl md:text-8xl font-heading font-black text-white mb-6 leading-[0.9] tracking-tighter">
                            VIDEOSETS<span className="text-accent-warm">.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-300 max-w-xl font-light">
                            Full-length sets filmed from the booth. Clean audio, cinematic lighting, crowd energy.
                        </p>
                    </div>

                    {/* Quick Stats (Desktop) */}
                    <div className="hidden lg:flex gap-8 text-right">
                        <div>
                            <div className="text-3xl font-bold font-heading text-white">{meta.total}+</div>
                            <div className="text-xs uppercase tracking-widest text-muted-foreground">Sets</div>
                        </div>
                        <div>
                            <div className="text-3xl font-bold font-heading text-white">{filterOptions.venues.length}+</div>
                            <div className="text-xs uppercase tracking-widest text-muted-foreground">Venues</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* B. Sticky Filter Bar */}
            <Suspense fallback={<div className="h-20 w-full bg-neutral-900 border-b border-white/10" />}>
                <VideoSetFilters
                    tags={filterOptions.tags.map(t => ({ label: t.name, value: t.slug }))}
                    cities={filterOptions.cities.map(c => ({ label: c, value: c }))}
                    venues={filterOptions.venues.map(v => ({ label: v, value: v }))}
                    years={years}
                />
            </Suspense>

            {/* C. Featured Section (Only on first page) */}
            {page === 1 && !search && !tagSlug && (
                <VideoSetFeaturedRow
                    videos={featuredVideos as any}
                />
            )}

            <div className="container mx-auto px-4 py-12">
                {/* D. Main Grid */}
                {/* I need to solve the Featured Row "onPlay" issue. 
                   Solution: I will quickly Re-edit VideoSetFeaturedRow to include its own Modal, 
                   SAME as VideoSetGrid. It's duplication of 10 lines but keeps them decoupled.
                */}
                <VideoSetGrid videos={videosets as any} />

                {/* E. Pagination */}
                {meta.totalPages > 1 && (
                    <div className="flex justify-center gap-4 mt-20 border-t border-white/5 pt-12">
                        <div className="flex gap-2">
                            {page > 1 && (
                                <Button variant="outline" className="border-white/10 hover:bg-white/10" asChild>
                                    <Link href={`/videosets?page=${page - 1}&search=${search}&tagSlug=${tagSlug || ''}&city=${city || ''}&venue=${venue || ''}&year=${year || ''}&sort=${sort || ''}`}>Previous</Link>
                                </Button>
                            )}

                            {/* Simple Page Indicator */}
                            <div className="flex items-center px-4 font-bold text-sm text-gray-400">
                                Page {meta.page} of {meta.totalPages}
                            </div>

                            {page < meta.totalPages && (
                                <Button variant="outline" className="border-white/10 hover:bg-white/10" asChild>
                                    <Link href={`/videosets?page=${page + 1}&search=${search}&tagSlug=${tagSlug || ''}&city=${city || ''}&venue=${venue || ''}&year=${year || ''}&sort=${sort || ''}`}>Next</Link>
                                </Button>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
