import { getStills, getStillFilterOptions } from "@/lib/repositories/still-repo";
import { StillsHeader } from "@/components/stills/StillsHeader";
import { StillsFilters } from "@/components/stills/StillsFilters";
import { StillsMasonry } from "@/components/stills/StillsMasonry";
import { Suspense } from "react";
import Head from "next/head";

export const metadata = {
    title: "Stills | WEDONTSTOP",
    description: "Curated frames from the dancefloor. High contrast, cinematic moments from electronic music culture.",
};

export const revalidate = 60; // ISR

export default async function StillsPage({
    searchParams
}: {
    searchParams: {
        q?: string;
        tags?: string; // comma separated
        city?: string;
        venue?: string;
        year?: string;
        sort?: "latest" | "oldest" | "featured";
        page?: string;
        view?: "masonry" | "grid";
    }
}) {
    // Fetch Data & Options
    const filters = {
        q: searchParams.q,
        tags: searchParams.tags?.split(","),
        city: searchParams.city === "all" ? undefined : searchParams.city,
        // venue and year could be added similarly if needed in URL
        sort: searchParams.sort,
        page: Number(searchParams.page) || 1
    };

    const [stillsResult, filterOptions] = await Promise.all([
        getStills(filters),
        getStillFilterOptions()
    ]);

    return (
        <div className="min-h-screen bg-[#07090C]">
            {/* Header */}
            <StillsHeader />

            {/* Filters (Sticky) */}
            <StillsFilters
                options={filterOptions}
                currentView={searchParams.view || "masonry"}
                onViewChange={(v) => {
                    // This creates a circular dependency if handled here, but the component handles the routing.
                    // Ideally pass just currentView and let component sync.
                }}
            />

            {/* Content */}
            <div className="container mx-auto px-4 py-8">
                <Suspense fallback={<div className="text-white text-center py-20">Loading gallery...</div>}>
                    <StillsMasonry
                        stills={stillsResult.data}
                        view={searchParams.view || "masonry"}
                    />
                </Suspense>

                {/* Pagination (Simple for now) */}
                {stillsResult.meta.totalPages > 1 && (
                    <div className="mt-20 flex justify-center text-gray-500 text-sm">
                        {/* Pagination UI could go here, but Infinite Scroll is preferred for Masonry usually. Keeping simple for this iteration. */}
                        <p>Showing {stillsResult.data.length} of {stillsResult.meta.total} frames.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
