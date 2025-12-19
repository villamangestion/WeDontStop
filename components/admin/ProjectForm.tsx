"use client";


import { createProject, updateProject } from "@/lib/actions/projects";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Project, Client } from "@prisma/client";
import { useState } from "react";
import { uploadFile } from "@/lib/actions/upload";

export function ProjectForm({ project, clients }: { project?: Project, clients: Client[] }) {
    // Bind ID if updating
    async function handleSubmit(formData: FormData) {
        if (project) {
            await updateProject(project.id, formData);
        } else {
            await createProject(formData);
        }
    }

    // File Upload State
    const [coverUrl, setCoverUrl] = useState(project?.coverMediaId ? "Media ID present (UI TODO: resolve URL)" : "");
    // Note: For MVP, we might just store Media ID in hidden input, but we need to create Media first.
    // Simplified: Upload file -> get Media ID -> set hidden input value.
    const [coverMediaId, setCoverMediaId] = useState(project?.coverMediaId || "");

    async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);

        const res = await uploadFile(formData);
        if (res.success && res.media) {
            setCoverMediaId(res.media.id);
            setCoverUrl(res.media.url);
        } else {
            alert("Upload failed");
        }
    }

    return (
        <form action={handleSubmit} className="space-y-8 max-w-2xl bg-white/5 p-8 rounded-xl border border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label className="text-white">Title</Label>
                    <Input name="title" defaultValue={project?.title} required className="bg-black/20 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                    <Label className="text-white">Slug</Label>
                    <Input name="slug" defaultValue={project?.slug} required className="bg-black/20 border-white/10 text-white" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label className="text-white">Client</Label>
                    <Select name="clientId" defaultValue={project?.clientId || undefined}>
                        <SelectTrigger className="bg-black/20 border-white/10 text-white">
                            <SelectValue placeholder="Select Client" />
                        </SelectTrigger>
                        <SelectContent>
                            {clients.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label className="text-white">Type</Label>
                    <Select name="type" defaultValue={project?.type || "VIDEO"}>
                        <SelectTrigger className="bg-black/20 border-white/10 text-white">
                            <SelectValue placeholder="Select Type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="VIDEO">Video</SelectItem>
                            <SelectItem value="PHOTO">Photo</SelectItem>
                            <SelectItem value="MIXED">Mixed</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                    <Label className="text-white">Year</Label>
                    <Input name="year" type="number" defaultValue={project?.year || new Date().getFullYear()} required className="bg-black/20 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                    <Label className="text-white">City</Label>
                    <Input name="city" defaultValue={project?.city || ""} className="bg-black/20 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                    <Label className="text-white">Country</Label>
                    <Input name="country" defaultValue={project?.country || ""} className="bg-black/20 border-white/10 text-white" />
                </div>
            </div>

            <div className="space-y-2">
                <Label className="text-white">Roles (comma separated)</Label>
                <Input name="roles" defaultValue={project?.roles ? JSON.parse(project.roles as string).join(", ") : ""} placeholder="Filming, Editing, Color" className="bg-black/20 border-white/10 text-white" />
            </div>

            <div className="space-y-2">
                <Label className="text-white">Description (Markdown)</Label>
                <Textarea name="description" defaultValue={project?.description || ""} rows={6} className="bg-black/20 border-white/10 text-white font-mono text-sm" />
            </div>

            <div className="space-y-2">
                <Label className="text-white">Cover Image</Label>
                <div className="flex gap-4 items-center">
                    <Input type="file" onChange={handleFileChange} className="bg-black/20 border-white/10 text-white w-auto" />
                    {coverUrl && <span className="text-green-400 text-xs">Uploaded</span>}
                </div>
                <input type="hidden" name="coverMediaId" value={coverMediaId} />
                {/* Preview could go here */}
            </div>

            <div className="pt-4">
                <Button type="submit" className="bg-white text-black hover:bg-gray-200">
                    {project ? "Update Project" : "Create Project"}
                </Button>
            </div>
        </form>
    );
}
