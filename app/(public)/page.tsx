import { Hero } from "@/components/home/Hero";
import { ServicesSection } from "@/components/sections/services-section";
import { getProjects } from "@/lib/repositories/project-repo";
import { getClients } from "@/lib/repositories/client-repo";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { Project, Client, Media } from "@prisma/client";

// ... existing imports

export default async function HomePage() {
    let featuredProjects: (Project & { cover: Media | null; client: Client | null })[] = [];
    let clients: Client[] = [];

    try {
        const { data } = await getProjects({ featured: true, limit: 6 });
        featuredProjects = data || [];
        clients = await getClients() || [];
    } catch (error) {
        console.error("Home page data fetch failed:", error);
        // Fail gracefully with empty arrays
        featuredProjects = [];
        clients = [];
    }

    return (
        <div className="flex flex-col">
            <Hero />

            {/* Featured Work */}
            <section className="container mx-auto px-4 py-32 z-20 relative bg-background">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div>
                        <span className="text-accent-warm font-bold uppercase tracking-widest text-sm">Portfolio</span>
                        <h2 className="text-4xl md:text-7xl font-heading font-black text-white mt-4 tracking-tighter">LATEST MISSIONS</h2>
                    </div>
                    <Button variant="link" className="text-white hidden md:flex text-lg font-bold" asChild>
                        <Link href="/work">View All Projects <ArrowRight className="ml-2 w-5 h-5" /></Link>
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {featuredProjects.map((project) => (
                        <Link key={project.id} href={`/work/${project.slug}`} className="group relative block aspect-[4/5] overflow-hidden bg-gray-900">
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                                style={{ backgroundImage: `url(${project.cover?.url || '/placeholders/project-cover.jpg'})` }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

                            <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md px-3 py-1 text-xs font-bold uppercase tracking-widest text-white border border-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 duration-300">
                                {project.year}
                            </div>

                            <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                <p className="text-accent-warm text-xs font-bold uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{project.client?.name}</p>
                                <h3 className="text-3xl font-heading font-black text-white leading-none mb-1">{project.title}</h3>
                                <p className="text-gray-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">{project.city}</p>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Button variant="outline" className="w-full py-6" asChild>
                        <Link href="/work">View All Projects</Link>
                    </Button>
                </div>
            </section>

            <ServicesSection />

            {/* Clients */}
            <section className="container mx-auto px-4 text-center pb-24">
                <p className="text-muted-foreground uppercase tracking-widest text-xs mb-8">Trusted by</p>
                <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                    {clients.map(client => (
                        <div key={client.id} className="text-2xl font-heading font-bold text-white/40 hover:text-white transition-colors cursor-default">
                            {client.name}
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
