import { getStills } from "@/lib/repositories/still-repo"; // Recycle count if possible or just fresh count
import prisma from "@/lib/db";

export async function StillsHeader() {
    // Quick separate stats fetch
    const [totalStills, totalVenues, totalCities] = await Promise.all([
        prisma.still.count(),
        prisma.still.findMany({ select: { venue: true }, distinct: ["venue"] }).then(r => r.length),
        prisma.still.groupBy({ by: ["city"], _count: true }).then(r => r.length)
    ]);

    return (
        <div className="relative w-full py-20 md:py-32 overflow-hidden bg-[#07090C]">
            {/* Background Ambience */}
            <div className="absolute top-0 right-[-10%] w-[600px] h-[600px] bg-red-900/10 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] bg-amber-900/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end gap-8">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-3 mb-6">
                            <div className="h-[1px] w-8 bg-accent-warm"></div>
                            <span className="text-accent-warm uppercase tracking-[0.2em] text-xs font-bold">Archive</span>
                        </div>
                        <h1 className="text-5xl md:text-8xl font-heading font-black text-white tracking-tighter mb-6 leading-[0.9]">
                            STILLS
                        </h1>
                        <p className="text-lg md:text-xl text-gray-400 leading-relaxed max-w-xl">
                            Selected frames — crowd energy, booth moments, portraits and light.
                            Curated from the world's most intense dancefloors.
                        </p>
                    </div>

                    {/* Mini Stats */}
                    <div className="flex gap-8 md:gap-12 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-12">
                        <div>
                            <div className="text-3xl font-heading font-black text-white">{totalStills}</div>
                            <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Stills</div>
                        </div>
                        <div>
                            <div className="text-3xl font-heading font-black text-white">{totalVenues}</div>
                            <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Venues</div>
                        </div>
                        <div>
                            <div className="text-3xl font-heading font-black text-white">{totalCities}</div>
                            <div className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">Cities</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
