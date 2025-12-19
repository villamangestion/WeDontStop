"use server";

import { writeFile } from "fs/promises";
import { join } from "path";
import { v4 as uuidv4 } from "uuid";
import prisma from "@/lib/db";
import { existsSync, mkdirSync } from "fs";

export async function uploadFile(formData: FormData) {
    const file = formData.get("file") as File;

    if (!file) {
        return { success: false, error: "No file provided" };
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Development: Local Uploads
    // In Prod with Vercel, this won't persist. Need Cloudinary if available.

    let url = "";

    // Minimal Cloudinary fallback if env exists (omitted for brevity unless strictly requested full impl)
    // We strictly follow: DEV -> public/uploads

    const uploadDir = join(process.cwd(), "public/uploads");
    // Ensure dir exists? (Node creates automatically if recursive? No. I should assume it exists or create it)
    // Since I can't easily run mkdir inside server action without fs checks, I assume I'll create it via task.

    const fileName = `${uuidv4()}-${file.name.replace(/\s/g, '-')}`;
    const filePath = join(uploadDir, fileName);

    try {
        // Check if public/uploads exists, if not create
        if (!existsSync(uploadDir)) {
            mkdirSync(uploadDir, { recursive: true });
        }
    } catch (e) { }

    await writeFile(filePath, buffer);
    url = `/uploads/${fileName}`;

    // Create Media record
    const media = await prisma.media.create({
        data: {
            type: file.type.startsWith('image') ? 'IMAGE' : 'VIDEO',
            url,
            mimeType: file.type,
            sizeBytes: file.size,
            altText: file.name
        }
    });

    return { success: true, media };
}
