import prisma from "@/lib/db";
import { Prisma } from "@prisma/client";

export async function getStills({
    q,
    tags,
    city,
    venue,
    year,
    sort = "latest",
    page = 1,
    limit = 20
}: {
    q?: string;
    tags?: string[]; // slugs
    city?: string;
    venue?: string;
    year?: number;
    sort?: "latest" | "oldest" | "featured";
    page?: number;
    limit?: number;
} = {}) {
    const take = limit;
    const skip = (page - 1) * take;

    const where: Prisma.StillWhereInput = {
        ...(q && {
            OR: [
                { title: { contains: q } },
                { eventName: { contains: q } },
                { venue: { contains: q } },
                { tags: { some: { name: { contains: q } } } }
            ]
        }),
        ...(city && { city }),
        ...(venue && { venue: { contains: venue } }), // Loose match for venue
        ...(tags && tags.length > 0 && {
            tags: {
                some: {
                    slug: { in: tags }
                }
            }
        }),
        ...(year && {
            shotAt: {
                gte: new Date(year, 0, 1),
                lt: new Date(year + 1, 0, 1)
            }
        })
    };

    let orderBy: Prisma.StillOrderByWithRelationInput = { createdAt: "desc" };
    if (sort === "oldest") orderBy = { createdAt: "asc" };
    if (sort === "featured") orderBy = { featured: "desc" };

    const [data, total] = await Promise.all([
        prisma.still.findMany({
            where,
            include: { media: true, tags: true },
            orderBy,
            skip,
            take,
        }),
        prisma.still.count({ where }),
    ]);

    return {
        data,
        meta: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
}

export async function getStillFilterOptions() {
    const [cities, venues, tags] = await Promise.all([
        prisma.still.groupBy({
            by: ["city"],
            where: { city: { not: null } },
            _count: { city: true }
        }),
        prisma.still.findMany({
            select: { venue: true },
            distinct: ["venue"],
            where: { venue: { not: null } }
        }),
        prisma.tag.findMany({
            where: { category: "STILL" },
            orderBy: { name: "asc" }
        })
    ]);

    return {
        cities: cities.map(c => c.city!).sort(),
        venues: venues.map(v => v.venue!).sort(),
        tags: tags
    };
}
