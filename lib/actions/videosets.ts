"use server";

import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { getYoutubeId } from "@/lib/youtube";

const videoSetSchema = z.object({
    title: z.string().min(2),
    slug: z.string().min(2),
    youtubeUrl: z.string().url(),
    artistName: z.string().optional(),
    eventName: z.string().optional(),
    city: z.string().optional(),
    date: z.string().optional(), // Date input returns string YYYY-MM-DD
});

export async function createVideoSet(formData: FormData) {
    const data = Object.fromEntries(formData.entries());

    const validation = videoSetSchema.safeParse(data);
    if (!validation.success) return { error: "Validation failed" };

    const { youtubeUrl } = validation.data;
    const youtubeId = getYoutubeId(youtubeUrl);

    if (!youtubeId) return { error: "Invalid YouTube URL" };

    await prisma.videoSet.create({
        data: {
            title: validation.data.title,
            slug: validation.data.slug,
            youtubeUrl,
            youtubeId,
            artistName: validation.data.artistName,
            eventName: validation.data.eventName,
            city: validation.data.city,
            date: validation.data.date ? new Date(validation.data.date) : undefined
        }
    });

    revalidatePath("/admin/videosets");
    revalidatePath("/videosets");
    redirect("/admin/videosets");
}

export async function deleteVideoSet(id: string) {
    await prisma.videoSet.delete({ where: { id } });
    revalidatePath("/admin/videosets");
    revalidatePath("/videosets");
}
