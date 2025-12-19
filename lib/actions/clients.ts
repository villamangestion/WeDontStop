"use server";

import { z } from "zod";
import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

// Schema
const ClientSchema = z.object({
    name: z.string().min(1, "Name is required"),
    displayName: z.string().optional(),
    slug: z.string().min(1, "Slug is required").regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase alphanumeric with hyphens"),
    type: z.enum(["ARTIST", "BRAND"]),
    location: z.string().optional(),
    shortBio: z.string().optional(),
    websiteUrl: z.string().url().optional().or(z.literal("")),
    instagramUrl: z.string().url().optional().or(z.literal("")),
    youtubeUrl: z.string().url().optional().or(z.literal("")),
    priority: z.coerce.number().default(0),
    featured: z.boolean().default(false),
    logoMediaId: z.string().optional(),
    coverMediaId: z.string().optional(),
});

export type ClientFormState = {
    errors?: {
        [key: string]: string[];
    };
    message?: string;
} | null;

export async function createClient(prevState: ClientFormState, formData: FormData) {
    const validatedFields = ClientSchema.safeParse({
        name: formData.get("name"),
        displayName: formData.get("displayName") || undefined,
        slug: formData.get("slug"),
        type: formData.get("type"),
        location: formData.get("location") || undefined,
        shortBio: formData.get("shortBio") || undefined,
        websiteUrl: formData.get("websiteUrl") || undefined,
        instagramUrl: formData.get("instagramUrl") || undefined,
        youtubeUrl: formData.get("youtubeUrl") || undefined,
        priority: formData.get("priority"),
        featured: formData.get("featured") === "on",
        logoMediaId: formData.get("logoMediaId") || undefined,
        coverMediaId: formData.get("coverMediaId") || undefined,
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Missing Fields. Failed to Create Client.",
        };
    }

    const { slug, ...data } = validatedFields.data;

    try {
        // Check slug uniqueness
        const existing = await prisma.client.findUnique({ where: { slug } });
        if (existing) {
            return {
                errors: { slug: ["Slug is already taken"] },
                message: "Slug must be unique."
            };
        }

        await prisma.client.create({
            data: {
                slug,
                ...data,
            },
        });
    } catch (error) {
        return {
            message: "Database Error: Failed to Create Client.",
        };
    }

    revalidatePath("/clients");
    revalidatePath(`/clients/${slug}`);
    revalidatePath("/admin/clients");
    redirect("/admin/clients");
}

export async function updateClient(prevState: ClientFormState, formData: FormData) {
    const id = formData.get("id") as string;

    if (!id) return { message: "Client ID required for update" };

    const validatedFields = ClientSchema.safeParse({
        name: formData.get("name"),
        displayName: formData.get("displayName") || undefined,
        slug: formData.get("slug"),
        type: formData.get("type"),
        location: formData.get("location") || undefined,
        shortBio: formData.get("shortBio") || undefined,
        websiteUrl: formData.get("websiteUrl") || undefined,
        instagramUrl: formData.get("instagramUrl") || undefined,
        youtubeUrl: formData.get("youtubeUrl") || undefined,
        priority: formData.get("priority"),
        featured: formData.get("featured") === "on",
        logoMediaId: formData.get("logoMediaId") || undefined,
        coverMediaId: formData.get("coverMediaId") || undefined,
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Validation Error",
        };
    }

    const { slug, ...data } = validatedFields.data;

    try {
        // Check slug uniqueness excluding self
        const existing = await prisma.client.findUnique({ where: { slug } });
        if (existing && existing.id !== id) {
            return {
                errors: { slug: ["Slug is already taken by another client"] },
                message: "Slug conflict"
            };
        }

        await prisma.client.update({
            where: { id },
            data: {
                slug,
                ...data
            }
        });
    } catch (e) {
        return { message: "Database Error: Failed to Update Client." };
    }

    revalidatePath("/clients");
    revalidatePath(`/clients/${slug}`);
    revalidatePath("/admin/clients");
    revalidatePath(`/admin/clients/${id}`);

    redirect("/admin/clients");
}

export async function deleteClient(id: string) {
    try {
        await prisma.client.delete({ where: { id } });
        revalidatePath("/clients");
        revalidatePath("/admin/clients");
        return { message: "Deleted Client" };
    } catch (error) {
        return { message: "Database Error: Failed to Delete Client" };
    }
}
