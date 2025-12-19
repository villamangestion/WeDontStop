"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";




export async function createProject(formData: FormData) {
    const data = Object.fromEntries(formData.entries());

    // Handle roles (string -> string[])
    const rolesArr = (data.roles as string).split(',').map(r => r.trim()).filter(Boolean);

    try {
        await prisma.project.create({
            data: {
                title: data.title as string,
                slug: data.slug as string,
                type: data.type as "VIDEO" | "PHOTO" | "MIXED",
                clientId: data.clientId as string,
                year: Number(data.year),
                city: data.city as string,
                country: data.country as string,
                description: data.description as string,
                roles: JSON.stringify(rolesArr),
                coverMediaId: data.coverMediaId as string || undefined,
            }
        });
    } catch (e) {
        console.error(e);
        return { error: "Failed to create" };
    }

    revalidatePath("/admin/projects");
    revalidatePath("/work");
    redirect("/admin/projects");
}

export async function updateProject(id: string, formData: FormData) {
    const data = Object.fromEntries(formData.entries());
    const rolesArr = (data.roles as string).split(',').map(r => r.trim()).filter(Boolean);

    await prisma.project.update({
        where: { id },
        data: {
            title: data.title as string,
            slug: data.slug as string,
            type: data.type as "VIDEO" | "PHOTO" | "MIXED",
            clientId: data.clientId as string,
            year: Number(data.year),
            city: data.city as string,
            country: data.country as string,
            description: data.description as string,
            roles: JSON.stringify(rolesArr),
            coverMediaId: data.coverMediaId as string || undefined,
        }
    });

    revalidatePath("/admin/projects");
    revalidatePath("/work");
    redirect("/admin/projects");
}

export async function toggleProjectFeatured(id: string, featured: boolean) {
    await prisma.project.update({
        where: { id },
        data: { featured }
    });
    revalidatePath("/admin/projects");
    revalidatePath("/work");
}

export async function deleteProject(id: string) {
    await prisma.project.delete({ where: { id } });
    revalidatePath("/admin/projects");
    revalidatePath("/work");
}
