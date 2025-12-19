import { getProjectBySlug, getRelatedProjects } from "@/lib/repositories/project-repo";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectCard } from "@/components/cards/ProjectCard";
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const project = await getProjectBySlug(slug);
    if (!project) return { title: "Project Not Found" };

    const clientName = project.client?.displayName || project.client?.name || "";

    return {
        title: `${project.title} | ${clientName} | WEDONTSTOP Media`,
        description: project.description?.slice(0, 160) || `Project in ${project.city} - ${project.year}`,
    };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const project = await getProjectBySlug(slug);

    if (!project) return notFound();

    // Fetch related projects based on tags
    const relatedProjects = await getRelatedProjects(project.id, project.tags.map(t => t.id));

    // Parse roles
    let roles: string[] = [];
    try {
        roles = project.roles ? JSON.parse(project.roles) : [];
        if (!Array.isArray(roles)) roles = [project.roles];
    } catch (e) {
        roles = project.roles ? [project.roles] : [];
    }

    return (
        <article className="pb-20 min-h-screen bg-black">
            {/* Hero Header */}
            <div className="relative h-[70vh] md:h-[90vh] w-full bg-gray-900 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-70 animate-in fade-in zoom-in duration-[2s]"
                    style={{ backgroundImage: `url(${project.cover?.url || '/placeholders/project-cover.jpg'})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                <div className="absolute inset-0 bg-black/20" />

                <div className="absolute bottom-0 left-0 w-full container mx-auto px-4 pb-12 md:pb-24 z-10">
                    <Button variant="ghost" className="text-gray-300 hover:text-white mb-8 pl-0 hover:bg-transparent hover:tracking-wide transition-all" asChild>
                        <Link href="/work"><ArrowLeft className="mr-2 h-4 w-4" /> Back to Work</Link>
                    </Button>

                    <div className="animate-in slide-in-from-bottom-10 fade-in duration-700">
                        <div className="flex gap-3 mb-6">
                            {roles.map(role => (
                                <Badge key={role} variant="outline" className="text-white border-white/30 bg-white/5 backdrop-blur-md px-4 py-1.5 text-xs tracking-widest uppercase font-bold">{role}</Badge>
                            ))}
                        </div>
                        <h1 className="text-5xl md:text-8xl font-heading font-black text-white mb-8 tracking-tighter leading-[0.9] max-w-5xl">
                            {project.title}
                        </h1>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-lg text-gray-300 border-t border-white/10 pt-8 max-w-4xl">
                            <div>
                                <span className="block text-[10px] uppercase tracking-[0.2em] text-accent-warm mb-1">Client</span>
                                <span className="font-bold text-white tracking-wide text-xl">{project.client?.name}</span>
                            </div>
                            <div>
                                <span className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">Year</span>
                                <span className="font-bold text-white tracking-wide text-xl">{project.year}</span>
                            </div>
                            <div>
                                <span className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">Location</span>
                                <span className="font-bold text-white tracking-wide text-xl">{project.city}, {project.country}</span>
                            </div>
                            {project.venue && (
                                <div>
                                    <span className="block text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">Venue</span>
                                    <span className="font-bold text-white tracking-wide text-xl">{project.venue}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Main Content */}
                <div className="lg:col-span-8">
                    <h2 className="text-2xl font-bold text-white mb-6">Brief</h2>
                    <div className="prose prose-invert max-w-none text-gray-300 whitespace-pre-line leading-relaxed">
                        {project.description}
                    </div>

                    {/* Gallery PLACEHOLDER - schema likely has no 'media' relation yet or its separate */}
                    <div className="mt-12 space-y-8">
                        {project.type === 'VIDEO' && (
                            <div className="aspect-video bg-black rounded-lg overflow-hidden border border-white/10">
                                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                                    Video Player Placeholder
                                </div>
                            </div>
                        )}
                        <div className="p-12 border border-dashed border-white/10 rounded-xl text-center text-gray-600">
                            Additional media gallery coming soon via Admin Panel.
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="lg:col-span-4 space-y-8">
                    <div className="bg-white/5 border border-white/5 p-6 rounded-xl">
                        <h3 className="font-bold text-white mb-4">Project Details</h3>
                        <div className="space-y-4 text-sm">
                            <div className="flex justify-between border-b border-white/5 pb-2">
                                <span className="text-muted-foreground">Service</span>
                                <span className="text-white text-right">{roles.join(", ")}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/5 pb-2">
                                <span className="text-muted-foreground">Event</span>
                                <span className="text-white text-right">{project.eventName || "N/A"}</span>
                            </div>
                            <div className="flex justify-between border-b border-white/5 pb-2">
                                <span className="text-muted-foreground">Venue</span>
                                <span className="text-white text-right">{project.venue || "N/A"}</span>
                            </div>
                        </div>
                        <Button className="w-full mt-6 bg-accent-warm hover:bg-white hover:text-black text-white font-bold" asChild>
                            <Link href="/contact">Book Similar Project</Link>
                        </Button>
                    </div>
                </div>
            </div>

            {/* Related Projects */}
            {relatedProjects.length > 0 && (
                <div className="container mx-auto px-4 mt-32">
                    <h2 className="text-3xl font-heading font-bold text-white mb-8">Related Projects</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {relatedProjects.map(p => (
                            <ProjectCard key={p.id} project={p as any} />
                        ))}
                    </div>
                </div>
            )}
        </article>
    );
}
