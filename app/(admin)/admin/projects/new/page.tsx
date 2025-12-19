import { ProjectForm } from "@/components/admin/ProjectForm";
import prisma from "@/lib/db";

export default async function NewProjectPage() {
    const clients = await prisma.client.findMany(); // simple fetch

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-white">New Project</h1>
            <ProjectForm clients={clients} />
        </div>
    );
}
