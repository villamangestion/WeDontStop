import { ClientForm } from "@/components/admin/ClientForm";
import prisma from "@/lib/db";
import { notFound } from "next/navigation";

export default async function EditClientPage({ params }: { params: { id: string } }) {
    const client = await prisma.client.findUnique({
        where: { id: params.id }
    });

    if (!client) notFound();

    return (
        <div className="p-6">
            <ClientForm client={client} />
        </div>
    );
}
