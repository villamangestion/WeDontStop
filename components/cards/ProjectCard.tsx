import Link from "next/link";
import { Project, Media, Tag, Client } from "@prisma/client";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
    project: Project & {
        cover: Media | null;
        tags: Tag[];
        client: (Client & { logo: Media | null }) | null;
    };
}

export function ProjectCard({ project }: ProjectCardProps) {
    return (
        <Link href={`/work/${project.slug}`} className="group block h-full relative">
            {/* Image Container */}
            <div className="relative aspect-video overflow-hidden rounded-md bg-gray-900 mb-4 shadow-lg ring-1 ring-white/10 transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.1)] group-hover:ring-white/30">
                <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 filter grayscale-[30%] group-hover:grayscale-0"
                    style={{ backgroundImage: `url(${project.cover?.url || '/placeholders/project-cover.jpg'})` }}
                />

                {/* Vignette Overlay */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />

                {/* Badges */}
                <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 translate-y-2 group-hover:translate-y-0">
                    {project.type === 'VIDEO' && <Badge variant="secondary" className="bg-black/90 text-white backdrop-blur-md border border-white/20">Video</Badge>}
                    {project.type === 'PHOTO' && <Badge variant="secondary" className="bg-black/90 text-white backdrop-blur-md border border-white/20">Photo</Badge>}
                </div>
            </div>

            {/* Info */}
            <div className="space-y-1">
                <div className="flex justify-between items-start">
                    <h3 className="text-lg md:text-xl font-bold text-white group-hover:text-accent-warm transition-colors duration-300 line-clamp-1 tracking-tight">
                        {project.title}
                    </h3>
                    <span className="text-xs font-mono text-gray-500 group-hover:text-white transition-colors duration-300 pt-1 border-b border-transparent group-hover:border-accent-warm">
                        {project.year}
                    </span>
                </div>

                <div className="flex items-center gap-2">
                    <p className="text-xs text-accent-warm font-bold uppercase tracking-widest">{project.client?.name}</p>
                    <span className="text-gray-700 text-[10px]">•</span>
                    <p className="text-xs text-gray-400 line-clamp-1">{project.city}</p>
                </div>
            </div>
        </Link>
    );
}
