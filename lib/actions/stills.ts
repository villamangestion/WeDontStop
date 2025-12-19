"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const stillSchema = z.object({
    slug: z.string().min(2),
    title: z.string().optional(),
    instagramUrl: z.string().optional(),
    city: z.string().optional(),
    eventName: z.string().optional(),
    mediaId: z.string().min(1, "Image required"),
});

export async function createStill(formData: FormData) {
    const data = Object.fromEntries(formData.entries());

    const validation = stillSchema.safeParse(data);
    if (!validation.success) return { error: "Validation failed" };

    await prisma.still.create({
        data: {
            slug: validation.data.slug,
            title: validation.data.title,
            instagramUrl: validation.data.instagramUrl,
            city: validation.data.city,
            eventName: validation.data.eventName,
            mediaId: validation.data.mediaId,
        }
    });

    revalidatePath("/admin/stills");
    revalidatePath("/stills");
    redirect("/admin/stills");
}

export async function deleteStill(id: string) {
    await prisma.still.delete({ where: { id } });
    revalidatePath("/admin/stills");
    revalidatePath("/stills");
}
