import prisma from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

import Link from "next/link";
import { Edit, Trash, Eye, EyeOff, Plus } from "lucide-react";
import { toggleProjectFeatured, deleteProject } from "@/lib/actions/projects";

export default async function AdminProjectsPage() {
    const projects = await prisma.project.findMany({
        orderBy: { createdAt: "desc" },
        include: { client: true }
    });

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white">Projects</h1>
                <Button asChild className="bg-white text-black hover:bg-gray-200"><Link href="/admin/projects/new"><Plus className="mr-2 h-4 w-4" /> New Project</Link></Button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="border-white/10 hover:bg-transparent">
                            <TableHead className="text-gray-400">Title</TableHead>
                            <TableHead className="text-gray-400">Client</TableHead>
                            <TableHead className="text-gray-400">Type</TableHead>
                            <TableHead className="text-gray-400">Year</TableHead>
                            <TableHead className="text-gray-400">Featured</TableHead>
                            <TableHead className="text-right text-gray-400">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {projects.map(project => (
                            <TableRow key={project.id} className="border-white/10 hover:bg-white/5">
                                <TableCell className="font-medium text-white">{project.title}</TableCell>
                                <TableCell className="text-gray-400">{project.client?.name}</TableCell>
                                <TableCell className="text-gray-400">{project.type}</TableCell>
                                <TableCell className="text-gray-400">{project.year}</TableCell>
                                <TableCell>
                                    <form action={async () => {
                                        "use server";
                                        await toggleProjectFeatured(project.id, !project.featured);
                                    }}>
                                        <Button variant="ghost" size="sm" className={project.featured ? "text-green-400" : "text-gray-600"}>
                                            {project.featured ? <Eye size={16} /> : <EyeOff size={16} />}
                                        </Button>
                                    </form>
                                </TableCell>
                                <TableCell className="text-right">
                                    <div className="flex justify-end gap-2">
                                        <Button variant="ghost" size="sm" asChild>
                                            <Link href={`/admin/projects/${project.id}`}><Edit size={16} /></Link>
                                        </Button>
                                        <form action={async () => {
                                            "use server";
                                            await deleteProject(project.id);
                                        }}>
                                            <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300 hover:bg-red-900/20">
                                                <Trash size={16} />
                                            </Button>
                                        </form>
                                    </div>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
