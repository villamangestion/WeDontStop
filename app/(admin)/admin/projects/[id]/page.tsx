import { ProjectForm } from "@/components/admin/ProjectForm";
import prisma from "@/lib/db";
import { notFound } from "next/navigation";

export default async function EditProjectPage({ params }: { params: { id: string } }) {
    const [project, clients] = await Promise.all([
        prisma.project.findUnique({ where: { id: params.id } }),
        prisma.client.findMany()
    ]);

    if (!project) return notFound();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-white">Edit Project</h1>
            <ProjectForm project={project} clients={clients} />
        </div>
    );
}
