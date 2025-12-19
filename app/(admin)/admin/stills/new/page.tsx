"use client";

import { createStill } from "@/lib/actions/stills";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { uploadFile } from "@/lib/actions/upload";
import { useState } from "react";

export default function NewStillPage() {
    const [mediaId, setMediaId] = useState("");
    const [previewUrl, setPreviewUrl] = useState("");

    async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        const res = await uploadFile(formData);
        if (res.success && res.media) {
            setMediaId(res.media.id);
            setPreviewUrl(res.media.url);
        } else {
            alert("Upload failed");
        }
    }

    return (
        <div className="space-y-6 max-w-xl">
            <h1 className="text-2xl font-bold text-white">New Still</h1>
            Wait, `p-8` not `p-@`.

            Actually, I'll stick to the provided classes.

            ```tsx
            <form
                action={async (formData: FormData) => {
                    await createStill(formData);
                }}
                className="space-y-6 bg-white/5 p-8 rounded-xl border border-white/10"
            >
                <div className="space-y-2">
                    <Label className="text-white">Image *</Label>
                    <Input type="file" required onChange={handleFileChange} className="bg-black/20 border-white/10 text-white w-auto" />
                    {previewUrl && <div className="relative h-32 w-auto mt-2 inline-block"><img src={previewUrl} alt="Preview" className="h-full rounded-md border border-white/10" /></div>}
                    <input type="hidden" name="mediaId" value={mediaId} />
                </div>

                <div className="space-y-2">
                    <Label className="text-white">Slug</Label>
                    <Input name="slug" required className="bg-black/20 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                    <Label className="text-white">Title</Label>
                    <Input name="title" className="bg-black/20 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                    <Label className="text-white">Instagram URL</Label>
                    <Input name="instagramUrl" placeholder="https://instagram.com/p/..." className="bg-black/20 border-white/10 text-white" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label className="text-white">Event Name</Label>
                        <Input name="eventName" className="bg-black/20 border-white/10 text-white" />
                    </div>
                    <div className="space-y-2">
                        <Label className="text-white">City</Label>
                        <Input name="city" className="bg-black/20 border-white/10 text-white" />
                    </div>
                </div>

                <Button type="submit" className="w-full bg-white text-black hover:bg-gray-200">Upload Still</Button>
            </form>
        </div>
    );
}
