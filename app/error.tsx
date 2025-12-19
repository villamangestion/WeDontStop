"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error("Application Error:", error);
    }, [error]);

    return (
        <div className="flex min-h-[50vh] flex-col items-center justify-center p-8 text-center bg-black text-white">
            <h2 className="text-3xl font-bold text-red-500 mb-4">Application Crash</h2>
            <p className="max-w-xl text-gray-400 mb-8">
                {error.message || "Something went wrong."}
            </p>

            {process.env.NODE_ENV === "development" && (
                <div className="w-full max-w-3xl bg-gray-900 border border-gray-800 p-6 rounded-lg text-left overflow-auto max-h-[400px] mb-8 font-mono text-xs text-red-300">
                    <p className="font-bold mb-2">Stack Trace:</p>
                    <pre className="whitespace-pre-wrap break-all">
                        {error.stack}
                    </pre>
                </div>
            )}

            <div className="flex gap-4">
                <Button onClick={() => reset()} variant="default" className="bg-white text-black hover:bg-gray-200">
                    Try Again
                </Button>
                <Button onClick={() => window.location.reload()} variant="outline" className="border-white/20 text-white hover:bg-white/10">
                    Hard Reload
                </Button>
            </div>
        </div>
    );
}
