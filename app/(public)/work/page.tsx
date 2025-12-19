import { getProjects } from "@/lib/repositories/project-repo";
import { getClients } from "@/lib/repositories/client-repo";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Server Component
export default async function WorkPage({
    searchParams,
}: {
    searchParams: Promise<{ type?: string; client?: string; year?: string; page?: string }>;
}) {
    const { type, client: clientId, year: yearParam, page: pageParam } = await searchParams;
    const page = Number(pageParam) || 1;
    const year = yearParam ? Number(yearParam) : undefined;

    const { data: projects, meta } = await getProjects({
        page,
        limit: 12,
        type,
        clientId,
        year
    });

    const clients = await getClients();

    return (
        <div className="container mx-auto px-4 pb-20">
            <div className="py-12 border-b border-white/5 mb-12">
                <h1 className="text-5xl md:text-8xl font-heading font-black text-white mb-8 tracking-tighter">Selected Work<span className="text-accent-warm">.</span></h1>

                {/* Simple Server-Side Filter Links */}
                <div className="flex flex-col md:flex-row gap-6 md:items-center">
                    <div className="flex flex-wrap gap-2">
                        <FilterLink active={!type} href="/work" label="All" />
                        <FilterLink active={type === 'VIDEO'} href="/work?type=VIDEO" label="Video" />
                        <FilterLink active={type === 'PHOTO'} href="/work?type=PHOTO" label="Photo" />
                    </div>

                    <div className="hidden md:block w-px h-8 bg-white/20" />

                    {/* Year Filter (Simplified) */}
                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
                        <FilterLink active={!year} href="/work" label="All Time" />
                        <FilterLink active={year === 2024} href="/work?year=2024" label="2024" />
                        <FilterLink active={year === 2023} href="/work?year=2023" label="2023" />
                    </div>
                </div>
            </div>

            {projects.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-muted-foreground text-xl">No projects found matching criteria.</p>
                    <Button variant="link" asChild className="mt-4"><Link href="/work">Clear Filters</Link></Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            )}

            {/* Pagination */}
            {meta.totalPages > 1 && (
                <div className="flex justify-center gap-4 mt-16">
                    {meta.page > 1 && (
                        <Button variant="outline" asChild><Link href={`/work?page=${meta.page - 1}`}>Previous</Link></Button>
                    )}
                    <span className="flex items-center text-muted-foreground">Page {meta.page} of {meta.totalPages}</span>
                    {meta.page < meta.totalPages && (
                        <Button variant="outline" asChild><Link href={`/work?page=${meta.page + 1}`}>Next</Link></Button>
                    )}
                </div>
            )}
        </div>
    );
}

function FilterLink({ active, href, label }: { active: boolean; href: string; label: string }) {
    return (
        <Link
            href={href}
            className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-colors border",
                active
                    ? "bg-white text-black border-white font-bold"
                    : "bg-transparent text-gray-400 border-white/10 hover:border-white hover:text-white"
            )}
        >
            {label}
        </Link>
    )
}
