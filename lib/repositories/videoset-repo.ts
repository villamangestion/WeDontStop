import prisma from "@/lib/db";
import { Prisma } from "@prisma/client";

export async function getVideoSets({
    featured,
    limit,
    search,
    tagSlug,
    venue,
    city,
    sort,
    year,
    page = 1
}: {
    featured?: boolean;
    limit?: number;
    search?: string;
    tagSlug?: string;
    venue?: string;
    city?: string;
    sort?: string;
    year?: string;
    page?: number;
} = {}) {
    const take = limit || 12;
    const skip = (page - 1) * take;

    const where: Prisma.VideoSetWhereInput = {
        ...(featured !== undefined && { featured }),
        ...(search && {
            OR: [
                { title: { contains: search } },
                { artistName: { contains: search } },
                { venue: { contains: search } }
            ]
        }),
        ...(venue && { venue: { contains: venue } }), // Loose matching
        ...(city && { city: { contains: city } }),
        ...(tagSlug && {
            tags: {
                some: { slug: tagSlug }
            }
        })
        // year would need date filtering logic, skipping for MVP patch safety
    };

    const orderBy: Prisma.VideoSetOrderByWithRelationInput =
        sort === 'oldest' ? { date: 'asc' } : { date: 'desc' };

    const [total, data] = await Promise.all([
        prisma.videoSet.count({ where }),
        prisma.videoSet.findMany({
            where,
            include: {
                tags: true
            },
            orderBy,
            take,
            skip
        })
    ]);

    return {
        data,
        meta: {
            total,
            page,
            totalPages: Math.ceil(total / take)
        }
    };
}

export async function getVideoSetBySlug(slug: string) {
    if (!slug) return null;

    return prisma.videoSet.findUnique({
        where: { slug },
        include: {
            tags: true
        }
    });
}

export async function getFilterOptions() {
    const [venuesRaw, citiesRaw, tags] = await Promise.all([
        prisma.videoSet.groupBy({
            by: ['venue'],
            where: { venue: { not: null } },
            _count: { venue: true },
            orderBy: { _count: { venue: 'desc' } }
        }),
        prisma.videoSet.groupBy({
            by: ['city'],
            where: { city: { not: null } },
            _count: { city: true },
            orderBy: { _count: { city: 'desc' } }
        }),
        prisma.tag.findMany({
            where: { category: 'VIDEOSET' },
            orderBy: { name: 'asc' }
        })
    ]);

    return {
        venues: venuesRaw.map(v => v.venue!).filter(Boolean),
        cities: citiesRaw.map(c => c.city!).filter(Boolean),
        tags: tags
    };
}
