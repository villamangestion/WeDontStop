"use client";

import { createVideoSet } from "@/lib/actions/videosets";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function NewVideoSetPage() {
    return (
        <div className="space-y-6 max-w-xl">
            <h1 className="text-2xl font-bold text-white">New Videoset</h1>
            <form
                action={async (formData: FormData) => {
                    await createVideoSet(formData);
                }}
                className="space-y-6 bg-white/5 p-8 rounded-xl border border-white/10"
            >
                <div className="space-y-2">
                    <Label className="text-white">Title</Label>
                    <Input name="title" required className="bg-black/20 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                    <Label className="text-white">Slug</Label>
                    <Input name="slug" required className="bg-black/20 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                    <Label className="text-white">YouTube URL</Label>
                    <Input name="youtubeUrl" required placeholder="https://youtube.com/watch?v=..." className="bg-black/20 border-white/10 text-white" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label className="text-white">Artist Name</Label>
                        <Input name="artistName" className="bg-black/20 border-white/10 text-white" />
                    </div>
                    <div className="space-y-2">
                        <Label className="text-white">Event Name</Label>
                        <Input name="eventName" className="bg-black/20 border-white/10 text-white" />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label className="text-white">Date</Label>
                    <Input name="date" type="date" className="bg-black/20 border-white/10 text-white" />
                </div>

                <Button type="submit" className="w-full bg-white text-black hover:bg-gray-200">Create Videoset</Button>
            </form>
        </div>
    );
}
