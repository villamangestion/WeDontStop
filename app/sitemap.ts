import { MetadataRoute } from 'next'
import prisma from '@/lib/db'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const projects = await prisma.project.findMany()
    const clients = await prisma.client.findMany()
    const basicRoutes = [
        '',
        '/work',
        '/clients',
        '/admin', // Maybe not include admin in sitemap? Usually no.
        '/contact',
        '/about',
        '/stills',
        '/videosets',
        '/press',
    ].map((route) => ({
        url: `${process.env.NEXTAUTH_URL}${route}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }))

    const projectRoutes = projects.map((project) => ({
        url: `${process.env.NEXTAUTH_URL}/work/${project.slug}`,
        lastModified: project.updatedAt,
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }))

    const clientRoutes = clients.map((client) => ({
        url: `${process.env.NEXTAUTH_URL}/clients/${client.slug}`,
        lastModified: client.updatedAt,
        changeFrequency: 'monthly' as const,
        priority: 0.6,
    }))

    return [...basicRoutes, ...projectRoutes, ...clientRoutes]
}
