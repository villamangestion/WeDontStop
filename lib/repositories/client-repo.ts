import prisma from "@/lib/db";

export async function getClients({
    type,
    featured,
    search
}: {
    type?: string;
    featured?: boolean;
    search?: string;
} = {}) {
    return prisma.client.findMany({
        where: {
            ...(type && { type }),
            ...(featured !== undefined && { featured }),
            ...(search && {
                OR: [
                    { name: { contains: search } },
                    { displayName: { contains: search } }
                ]
            })
        },
        include: { logo: true },
        orderBy: [{ priority: "desc" }, { featured: "desc" }, { name: "asc" }],
    });
}

export async function getClientBySlug(slug: string) {
    // WORKAROUND: Prisma Panic "Option::unwrap()" on SQLite with includes.
    // We fetch the client first, then manually fetch relations.
    const client = await prisma.client.findFirst({
        where: { slug }
    });

    if (!client) return null;

    const [logo, cover] = await Promise.all([
        client.logoMediaId ? prisma.media.findUnique({ where: { id: client.logoMediaId } }) : null,
        client.coverMediaId ? prisma.media.findUnique({ where: { id: client.coverMediaId } }) : null
    ]);

    return { ...client, logo, cover };
}

export async function getClientProjects(clientId: string) {
    return prisma.project.findMany({
        where: { clientId },
        include: { cover: true, tags: true },
        orderBy: { year: "desc" }
    });
}

// Helper to get stats
export async function getClientStats() {
    const [artists, brands, projects] = await Promise.all([
        prisma.client.count({ where: { type: "ARTIST" } }),
        prisma.client.count({ where: { type: "BRAND" } }),
        prisma.project.count()
    ]);
    return { artists, brands, projects };
}
