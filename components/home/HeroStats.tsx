import prisma from "@/lib/db";

export async function HeroStats() {
    let clients = 0;
    let projects = 0;
    let videosets = 0;
    let cities = 0;

    try {
        // Fetch real stats from DB, with fallbacks if empty
        const results = await Promise.all([
            prisma.client.count(),
            prisma.project.count(),
            prisma.videoSet.count(),
            prisma.project.groupBy({
                by: ['city'],
                _count: { city: true },
                where: {
                    city: { not: null }
                }
            }).then(groups => groups.length)
        ]);

        clients = results[0];
        projects = results[1];
        videosets = results[2];
        cities = results[3];

    } catch (error) {
        console.error("Failed to fetch Hero stats:", error);
        // Fallback to "seed" like numbers if DB fails so UI doesn't crash
        clients = 40;
        projects = 150;
        videosets = 25;
        cities = 12;
    }

    const stats = [
        { label: "Videosets", value: videosets > 0 ? `${videosets}+` : "25+" },
        { label: "Projects", value: projects > 0 ? `${projects}+` : "150+" },
        { label: "Clients", value: clients > 0 ? `${clients}+` : "40+" },
        { label: "Cities", value: cities > 0 ? cities.toString() : "12" },
    ];

    return (
        <div className="grid grid-cols-4 gap-4 md:gap-8 border-t border-white/10 pt-6 mt-8">
            {stats.map((stat) => (
                <div key={stat.label} className="text-left">
                    <div className="text-xl md:text-2xl font-heading font-black text-white leading-none">
                        {stat.value}
                    </div>
                    <div className="text-[10px] md:text-xs uppercase tracking-widest text-gray-500 mt-1">
                        {stat.label}
                    </div>
                </div>
            ))}
        </div>
    );
}
