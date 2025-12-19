"use client";

import { useActionState } from "react";
import { authenticate } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useEffect } from "react";

export default function LoginPage() {
    const [state, formAction, isPending] = useActionState(authenticate, undefined);

    useEffect(() => {
        if (state === "Invalid credentials.") {
            toast.error("Invalid credentials.");
        }
    }, [state]);

    return (
        <div className="flex items-center justify-center min-h-screen bg-black">
            <div className="w-full max-w-sm p-8 bg-white/5 rounded-2xl border border-white/10">
                <h1 className="text-2xl font-bold text-white mb-6 text-center">Admin Access</h1>
                <form action={formAction} className="space-y-4">
                    <div className="space-y-2">
                        <Label className="text-white">Email</Label>
                        <Input name="email" type="email" required className="bg-white/5 border-white/20 text-white" placeholder="admin@wedontstop.media" />
                    </div>
                    <div className="space-y-2">
                        <Label className="text-white">Password</Label>
                        <Input name="password" type="password" required className="bg-white/5 border-white/20 text-white" placeholder="••••••" />
                    </div>
                    <Button type="submit" className="w-full" disabled={isPending}>
                        {isPending ? "Logging in..." : "Enter"}
                    </Button>
                </form>
            </div>
        </div>
    );
}
