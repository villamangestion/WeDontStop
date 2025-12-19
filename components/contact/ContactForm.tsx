"use client";

import { useFormStatus } from "react-dom";
import { submitContact } from "@/lib/actions/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useActionState } from "react";
import { toast } from "sonner";
import { useEffect } from "react";
import { Label } from "@/components/ui/label"; // Check if Label is needed (form usually handles it or we use raw label)

// Simple Submit Button
function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" className="w-full bg-white text-black hover:bg-gray-200 font-bold" disabled={pending}>
            {pending ? "Sending..." : "Send Message"}
        </Button>
    );
}

const eventTypes = ["Wedding", "Festival", "Club Night", "Corporate", "Music Video", "Other"];
const budgetRanges = ["< $2k", "$2k - $5k", "$5k - $10k", "$10k+"];

export function ContactForm() {
    const [state, formAction] = useActionState(submitContact, null);

    useEffect(() => {
        if (state?.success) {
            toast.success(state.message);
            // Optional: reset form via key or ref
        } else if (state?.success === false && state?.message) {
            toast.error(state.message);
        }
    }, [state]);

    return (
        <form action={formAction} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="name" className="text-white">Name *</Label>
                    <Input id="name" name="name" placeholder="Your name" required className="bg-white/5 border-white/10 text-white" />
                    {state?.errors?.name && <p className="text-red-500 text-sm">{state.errors.name}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email" className="text-white">Email *</Label>
                    <Input id="email" name="email" type="email" placeholder="john@example.com" required className="bg-white/5 border-white/10 text-white" />
                    {state?.errors?.email && <p className="text-red-500 text-sm">{state.errors.email}</p>}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="company" className="text-white">Company / Artist</Label>
                    <Input id="company" name="company" placeholder="Brand or Artist Name" className="bg-white/5 border-white/10 text-white" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone" className="text-white">Phone</Label>
                    <Input id="phone" name="phone" placeholder="+1 234..." className="bg-white/5 border-white/10 text-white" />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label className="text-white">Event Type</Label>
                    <Select name="eventType">
                        <SelectTrigger className="bg-white/5 border-white/10 text-white">
                            <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                            {eventTypes.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
                <div className="space-y-2">
                    <Label className="text-white">Budget Range</Label>
                    <Select name="budgetRange">
                        <SelectTrigger className="bg-white/5 border-white/10 text-white">
                            <SelectValue placeholder="Select budget" />
                        </SelectTrigger>
                        <SelectContent>
                            {budgetRanges.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="message" className="text-white">Message *</Label>
                <Textarea id="message" name="message" rows={5} placeholder="Tell us about your project..." required className="bg-white/5 border-white/10 text-white" />
                {state?.errors?.message && <p className="text-red-500 text-sm">{state.errors.message}</p>}
            </div>

            <SubmitButton />
        </form>
    );
}
