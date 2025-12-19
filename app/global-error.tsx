"use client";

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <html>
            <body className="bg-black text-white flex items-center justify-center min-h-screen p-8">
                <div className="max-w-2xl w-full text-center">
                    <h2 className="text-4xl font-black text-red-600 mb-4">CRITICAL SYSTEM FAILURE</h2>
                    <p className="text-xl mb-8">Global Error Boundary Caught Exception</p>

                    <div className="bg-gray-900 p-6 rounded-lg text-left font-mono text-sm text-red-400 overflow-auto max-h-[50vh] mb-8 border border-red-900/50">
                        <p className="font-bold border-b border-red-900/50 pb-2 mb-4">{error.message}</p>
                        <pre className="whitespace-pre-wrap">{error.stack}</pre>
                    </div>

                    <button
                        onClick={() => reset()}
                        className="bg-white text-black font-bold px-8 py-4 rounded-full hover:scale-105 transition-transform"
                    >
                        Reboot System
                    </button>
                </div>
            </body>
        </html>
    );
}
