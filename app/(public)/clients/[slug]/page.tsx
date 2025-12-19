import { getClientBySlug, getClientProjects } from "@/lib/repositories/client-repo";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Globe, Instagram, MapPin, Youtube } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export async function generateMetadata({ params }: { params: { slug: string } }) {
    const client = await getClientBySlug(params.slug);
    if (!client) return { title: "Client Not Found" };
    return {
        title: `${client.displayName || client.name} | WEDONTSTOP Media`,
        description: client.shortBio || `Projects with ${client.name}`,
    };
}

export default async function ClientDetailPage({ params }: { params: { slug: string } }) {
    const client = await getClientBySlug(params.slug);

    if (!client) notFound();

    // Fetch projects separately to avoid Prisma PANIC with deep nested includes in SQLite
    const projects = await getClientProjects(client.id);

    const isArtist = client.type === "ARTIST";
    // Use cover or fallback to large logo or placeholder
    const heroImage = client.cover?.url || client.logo?.url || "/placeholders/project-cover.jpg";
    const logoImage = client.logo?.url || "/placeholders/client-logo.png";

    return (
        <div className="min-h-screen bg-black text-white pb-20">
            {/* Hero */}
            <div className="relative h-[60vh] min-h-[500px] w-full overflow-hidden">
                <Image
                    src={heroImage}
                    alt={client.name}
                    fill
                    className="object-cover opacity-60"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-transparent h-32" />

                {/* Return Nav */}
                <div className="absolute top-24 left-0 right-0 container mx-auto px-4 z-20">
                    <Link href="/clients" className="inline-flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm font-bold uppercase tracking-wider backdrop-blur-md bg-black/30 px-4 py-2 rounded-full border border-white/10">
                        <ArrowLeft className="w-4 h-4" /> Back to Clients
                    </Link>
                </div>

                {/* Hero Content */}
                <div className="absolute bottom-0 left-0 right-0 pb-16 pt-32 bg-gradient-to-t from-black to-transparent">
                    <div className="container mx-auto px-4 flex flex-col md:flex-row items-end gap-8">
                        {/* Logo Avatar */}
                        <div className="relative w-32 h-32 md:w-48 md:h-48 rounded-lg overflow-hidden border-2 border-white/10 bg-black shadow-2xl shrink-0">
                            <Image
                                src={logoImage}
                                alt="Logo"
                                fill
                                className="object-contain p-2"
                            />
                        </div>

                        <div className="flex-1 mb-2">
                            <div className="flex items-center gap-3 mb-2">
                                <Badge variant="outline" className="text-accent-warm border-accent-warm/30 bg-accent-warm/10 tracking-widest">{client.type}</Badge>
                                {client.location && (
                                    <span className="text-gray-400 text-sm flex items-center gap-1">
                                        <MapPin className="w-3 h-3" /> {client.location}
                                    </span>
                                )}
                            </div>
                            <h1 className="text-5xl md:text-7xl font-heading font-black text-white leading-none mb-4">{client.displayName || client.name}</h1>

                            {/* Socials */}
                            <div className="flex gap-4">
                                {client.websiteUrl && (
                                    <a href={client.websiteUrl} target="_blank" className="hover:text-accent-warm transition-colors"><Globe className="w-5 h-5" /></a>
                                )}
                                {client.instagramUrl && (
                                    <a href={client.instagramUrl} target="_blank" className="hover:text-accent-warm transition-colors"><Instagram className="w-5 h-5" /></a>
                                )}
                                {client.youtubeUrl && (
                                    <a href={client.youtubeUrl} target="_blank" className="hover:text-accent-warm transition-colors"><Youtube className="w-5 h-5" /></a>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Sidebar / Bio */}
                <div className="lg:col-span-1 space-y-8">
                    <div>
                        <h3 className="text-xl font-bold font-heading text-white mb-4">About</h3>
                        <p className="text-gray-400 leading-relaxed text-lg">
                            {client.shortBio || `${client.name} is a key partner in our network.`}
                        </p>
                    </div>

                    <div className="p-6 rounded-xl bg-white/5 border border-white/10">
                        <h4 className="font-bold text-white mb-2">Work with {client.displayName || client.name}?</h4>
                        <p className="text-sm text-gray-400 mb-4">Contact us to discuss projects related to this styling or event.</p>
                        <Button className="w-full bg-white text-black hover:bg-gray-200">Contact Us</Button>
                    </div>
                </div>

                {/* Work Grid */}
                <div className="lg:col-span-2">
                    <h2 className="text-3xl font-heading font-bold mb-8 flex items-baseline gap-4">
                        Selected Projects <span className="text-lg font-normal text-gray-500 font-sans">({projects.length})</span>
                    </h2>

                    {projects.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {projects.map((project: any) => (
                                <Link key={project.id} href={`/work/${project.slug}`} className="group block">
                                    <div className="relative aspect-video rounded-lg overflow-hidden bg-neutral-900 border border-white/10 mb-3">
                                        <Image
                                            src={project.cover?.url || "/placeholders/project-cover.jpg"}
                                            alt={project.title}
                                            fill
                                            className="object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </div>
                                    <h3 className="font-bold text-lg text-white group-hover:text-accent-warm transition-colors">{project.title}</h3>
                                    <p className="text-sm text-gray-500">{project.type} • {project.year}</p>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="py-12 border border-dashed border-white/10 rounded-xl text-center text-gray-500">
                            No projects publicly linked yet.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
