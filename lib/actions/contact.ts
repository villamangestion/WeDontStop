"use server";

import { z } from "zod";
import prisma from "@/lib/db";
import { revalidatePath } from "next/cache";

const contactSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Invalid email"),
    phone: z.string().optional(),
    company: z.string().optional(),
    eventType: z.string().optional(),
    date: z.string().optional(),
    city: z.string().optional(),
    budgetRange: z.string().optional(),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

export async function submitContact(prevState: unknown, formData: FormData) {
    const data = Object.fromEntries(formData.entries());

    // Validate
    const result = contactSchema.safeParse(data);

    if (!result.success) {
        return { success: false, errors: result.error.flatten().fieldErrors };
    }

    try {
        // 1. Save to DB
        await prisma.lead.create({
            data: {
                name: result.data.name,
                email: result.data.email,
                phone: result.data.phone || null,
                company: result.data.company || null,
                eventType: result.data.eventType || null,
                date: result.data.date || null,
                city: result.data.city || null,
                budgetRange: result.data.budgetRange || null,
                message: result.data.message,
                sourcePage: 'contact',
            }
        });

        // 2. Send Email (Mock or Implementation if ENV exists)
        if (process.env.RESEND_API_KEY) {
            // implement Resend or SMTP
            console.log("Sending email via Resend...");
        } else {
            console.log("Email service not configured, lead saved to DB only.");
        }

        return { success: true, message: "Message sent successfully!" };

    } catch (e) {
        console.error(e);
        return { success: false, message: "Failed to send message. Please try again." };
    }
}
