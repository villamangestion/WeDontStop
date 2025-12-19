"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useFormState } from "react-dom"; // Verify if available in this react ver, or use useActionState
import { createClient, updateClient } from "@/lib/actions/clients";
import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

// Types
interface Client {
    id: string;
    name: string;
    displayName: string | null;
    slug: string;
    type: string;
    location: string | null;
    shortBio: string | null;
    websiteUrl: string | null;
    instagramUrl: string | null;
    youtubeUrl: string | null;
    priority: number;
    featured: boolean;
    logoMediaId: string | null;
    coverMediaId: string | null;
}

export function ClientForm({ client }: { client?: Client }) {
    const initialState = { message: "", errors: {} };
    // @ts-ignore - useFormState types can be finicky
    const [state, dispatch] = useFormState(client ? updateClient : createClient, initialState);

    // Simple state for slug auto-generation if creating
    const [name, setName] = useState(client?.name || "");
    const [slug, setSlug] = useState(client?.slug || "");

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;
        setName(val);
        if (!client) {
            setSlug(val.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""));
        }
    };

    return (
        <form action={dispatch} className="space-y-8 max-w-2xl">
            {client && <input type="hidden" name="id" value={client.id} />}

            <div className="flex justify-between">
                <Button variant="ghost" asChild className="pl-0 text-gray-400 hover:text-white">
                    <Link href="/admin/clients"><ArrowLeft className="mr-2 h-4 w-4" /> Back</Link>
                </Button>
                <h1 className="text-2xl font-bold text-white">{client ? "Edit Client" : "New Client"}</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label className="text-gray-300">Name</Label>
                    <Input name="name" className="bg-neutral-900 border-white/10 text-white" required value={name} onChange={handleNameChange} />
                </div>
                <div className="space-y-2">
                    <Label className="text-gray-300">Display Name</Label>
                    <Input name="displayName" className="bg-neutral-900 border-white/10 text-white" defaultValue={client?.displayName || ""} placeholder="e.g. THE MARTINEZ BROTHERS" />
                </div>
                <div className="space-y-2">
                    <Label className="text-gray-300">Slug (URL)</Label>
                    <Input name="slug" className="bg-neutral-900 border-white/10 text-white font-mono" required value={slug} onChange={e => setSlug(e.target.value)} />
                    {state?.errors?.slug && <p className="text-red-500 text-sm">{state.errors.slug}</p>}
                </div>
                <div className="space-y-2">
                    <Label className="text-gray-300">Type</Label>
                    <select name="type" className="flex h-10 w-full rounded-md border border-white/10 bg-neutral-900 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-950 focus:ring-ring" defaultValue={client?.type || "ARTIST"}>
                        <option value="ARTIST">Artist</option>
                        <option value="BRAND">Brand / Venue</option>
                    </select>
                </div>
            </div>

            <div className="space-y-2">
                <Label className="text-gray-300">Short Bio</Label>
                <Textarea name="shortBio" className="bg-neutral-900 border-white/10 text-white" defaultValue={client?.shortBio || ""} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                    <Label className="text-gray-300">Website URL</Label>
                    <Input name="websiteUrl" className="bg-neutral-900 border-white/10 text-white" defaultValue={client?.websiteUrl || ""} />
                </div>
                <div className="space-y-2">
                    <Label className="text-gray-300">Instagram URL</Label>
                    <Input name="instagramUrl" className="bg-neutral-900 border-white/10 text-white" defaultValue={client?.instagramUrl || ""} />
                </div>
                <div className="space-y-2">
                    <Label className="text-gray-300">Location</Label>
                    <Input name="location" className="bg-neutral-900 border-white/10 text-white" defaultValue={client?.location || ""} placeholder="City, Country" />
                </div>
            </div>

            <div className="flex items-center gap-4 border border-white/10 p-4 rounded-lg bg-white/5">
                <div className="flex items-center space-x-2">
                    <Checkbox id="featured" name="featured" defaultChecked={client?.featured} className="border-white/20 data-[state=checked]:bg-accent-warm data-[state=checked]:text-black" />
                    <Label htmlFor="featured" className="text-white font-bold cursor-pointer">Featured Client?</Label>
                </div>

                <div className="flex items-center space-x-2 ml-auto">
                    <Label className="text-gray-300 text-xs uppercase tracking-widest">Priority</Label>
                    <Input name="priority" type="number" className="bg-neutral-900 border-white/10 text-white w-20" defaultValue={client?.priority || 0} />
                </div>
            </div>

            {/* Media IDs - ideally use a Media Picker, but for now Text Input or simple file upload placeholder */}
            <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label className="text-gray-300">Logo Media ID</Label>
                    <Input name="logoMediaId" className="bg-neutral-900 border-white/10 text-white text-xs font-mono" defaultValue={client?.logoMediaId || ""} placeholder="UUID" />
                </div>
                <div className="space-y-2">
                    <Label className="text-gray-300">Cover Media ID</Label>
                    <Input name="coverMediaId" className="bg-neutral-900 border-white/10 text-white text-xs font-mono" defaultValue={client?.coverMediaId || ""} placeholder="UUID" />
                </div>
            </div>

            {state?.message && (
                <div className="p-3 rounded bg-red-900/20 border border-red-900 text-red-300 text-sm">
                    {state.message}
                </div>
            )}

            <div className="pt-4">
                <Button type="submit" className="bg-white text-black hover:bg-gray-200">
                    {client ? "Save Changes" : "Create Client"}
                </Button>
            </div>
        </form>
    );
}
