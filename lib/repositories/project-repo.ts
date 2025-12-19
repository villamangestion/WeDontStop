import prisma from "@/lib/db";
import { Prisma } from "@prisma/client";

export async function getProjects({
    type,
    featured,
    limit,
    clientId,
    year,
    page = 1
}: {
    type?: string;
    featured?: boolean;
    limit?: number;
    clientId?: string;
    year?: number;
    page?: number;
} = {}) {
    const take = limit || 100;
    const skip = (page - 1) * take;

    // Basic filter construction
    const where: Prisma.ProjectWhereInput = {
        ...(type && { type }),
        ...(featured !== undefined && { featured }),
        ...(clientId && { clientId }),
        ...(year && { year }),
    };

    const [total, data] = await Promise.all([
        prisma.project.count({ where }),
        prisma.project.findMany({
            where,
            include: {
                cover: true,
                client: {
                    include: { logo: true }
                },
                tags: true,
            },
            orderBy: { year: "desc" },
            take,
            skip,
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

export async function getProjectBySlug(slug: string) {
    if (!slug) return null;

    return prisma.project.findUnique({
        where: { slug },
        include: {
            cover: true,
            client: {
                include: { logo: true }
            },
            tags: true,
            // media: true, // Removed if not in schema, verified in next step if needed
        },
    });
}

export async function getRelatedProjects(projectId: string, tagIds: string[]) {
    return prisma.project.findMany({
        where: {
            id: { not: projectId },
            tags: {
                some: {
                    id: { in: tagIds }
                }
            }
        },
        include: {
            cover: true,
            tags: true,
            client: true
        },
        take: 3,
        orderBy: { year: 'desc' }
    });
}
