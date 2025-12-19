import { getClients, getClientStats } from "@/lib/repositories/client-repo";
import { ClientsTabs } from "@/components/clients/clients-tabs";
import { Suspense } from "react";
import { ClientGrid } from "@/components/clients/client-grid";
import { FeaturedClients } from "@/components/clients/featured-clients";


export const metadata = {
    title: "Clients | WEDONTSTOP Media",
    description: "Artists, venues and brands we’ve worked with. Built for nights that matter.",
};

export default async function ClientsPage({
    searchParams,
}: {
    searchParams: { type?: string; search?: string };
}) {
    const typeProp = searchParams.type?.toUpperCase(); // ARTIST, BRAND or undefined
    const search = searchParams.search;

    const [
        featuredClients,
        allClients,
        stats
    ] = await Promise.all([
        getClients({ featured: true, type: typeProp, search }),
        getClients({ featured: false, type: typeProp, search }),
        getClientStats()
    ]);

    // Grouping logic for "All" view to show Artists then Brands if no specific search/type
    // If "All" is selected, we might want to section them out manually if we fetched everything.
    // 'getClients' returns a flat list based on query. 

    // If type is explicitly 'ARTIST' or 'BRAND', list is homogeneous.
    // If 'All', list is mixed.

    // Let's manually separate for the Layout if type is not set
    const showSeparated = !typeProp || typeProp === "ALL";

    // In "All" mode with search, the repo returns mixed. 
    // We can filter locally for display sections if we want "Artists" header and "Brands" header.
    const sections = showSeparated ? {
        featured: featuredClients,
        artists: allClients.filter(c => c.type === "ARTIST"),
        brands: allClients.filter(c => c.type === "BRAND")
    } : {
        featured: featuredClients,
        main: allClients
    };

    return (
        <div className="min-h-screen bg-black text-white pb-20">
            {/* A. Editorial Header */}
            <div className="relative pt-32 pb-16 md:pt-48 md:pb-24 overflow-hidden border-b border-white/5">
                <div className="absolute inset-0 bg-neutral-900">
                    <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay"></div>
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black"></div>
                </div>

                <div className="container mx-auto px-4 relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-8">
                        <div>
                            <span className="text-accent-warm font-bold uppercase tracking-widest text-xs mb-4 block">Selected Works</span>
                            <h1 className="text-6xl md:text-9xl font-heading font-black text-white mb-6 leading-none tracking-tighter">
                                CLIENTS<span className="text-accent-warm">.</span>
                            </h1>
                            <p className="text-xl text-gray-400 max-w-xl font-light leading-relaxed">
                                Artists, venues and brands we’ve worked with. Built for nights that matter.
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="flex gap-8 md:gap-12 pb-2">
                            <div>
                                <div className="text-4xl font-bold font-heading text-white">{stats.artists}</div>
                                <div className="text-[10px] uppercase tracking-widest text-gray-500">Artists</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold font-heading text-white">{stats.brands}</div>
                                <div className="text-[10px] uppercase tracking-widest text-gray-500">Brands & Venues</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold font-heading text-white">{stats.projects}</div>
                                <div className="text-[10px] uppercase tracking-widest text-gray-500">Projects</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                <Suspense fallback={<div className="h-20 w-full animate-pulse bg-white/5 rounded-full" />}>
                    <ClientsTabs />
                </Suspense>

                {/* Featured Section */}
                {(sections.featured && sections.featured.length > 0) && (
                    <FeaturedClients clients={sections.featured} />
                )}

                {/* Main Content */}
                {showSeparated ? (
                    <div className="space-y-20">
                        {sections.artists && sections.artists.length > 0 && (
                            <section>
                                <h2 className="text-2xl font-bold font-heading text-white mb-8 flex items-baseline gap-4">
                                    Artists
                                    <span className="text-sm font-normal text-gray-500 font-sans tracking-wide">({sections.artists.length})</span>
                                </h2>
                                <ClientGrid clients={sections.artists} variant="artist" />
                            </section>
                        )}

                        {sections.brands && sections.brands.length > 0 && (
                            <section>
                                <h2 className="text-2xl font-bold font-heading text-white mb-8 flex items-baseline gap-4">
                                    Brands & Venues
                                    <span className="text-sm font-normal text-gray-500 font-sans tracking-wide">({sections.brands.length})</span>
                                </h2>
                                <ClientGrid clients={sections.brands} variant="brand" />
                            </section>
                        )}

                        {sections.artists?.length === 0 && sections.brands?.length === 0 && !sections.featured?.length && (
                            <div className="text-center py-20 text-gray-500">No clients found.</div>
                        )}
                    </div>
                ) : (
                    // Specific View (Artist ONLY or Brand ONLY)
                    <section>
                        {/* 
                           If type is BRAND, show brand grid.
                           If type is ARTIST, show artist grid.
                           Note: typeProp might be 'ARTIST' or 'BRAND'
                        */}
                        <ClientGrid
                            clients={sections.main || []}
                            variant={typeProp === "BRAND" ? "brand" : "artist"}
                        />
                    </section>
                )}
            </div>
        </div>
    );
}
