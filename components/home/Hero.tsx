import { HeroContent } from "./HeroContent";
import { HeroMediaWall } from "./HeroMediaWall";
import { HeroStats } from "./HeroStats";
import { Suspense } from "react";

export function Hero() {
    return (
        <section className="relative min-h-[90vh] md:min-h-screen bg-[#07090C] overflow-hidden flex items-center">
            {/* Background Layers */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                {/* Radial Gradient - Warm/Subtle */}
                <div className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-accent-warm/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-900/5 rounded-full blur-[100px]" />

                {/* Vignette */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />

                {/* Grid Pattern (Optional) */}
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-[0.03]" />
            </div>

            <div className="container mx-auto px-4 md:px-8 py-20 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left Column: Copy & Actions */}
                    <div className="order-2 lg:order-1">
                        <HeroContent>
                            <Suspense fallback={<div className="h-20 animate-pulse bg-white/5 rounded-lg mt-8" />}>
                                <HeroStats />
                            </Suspense>
                        </HeroContent>
                    </div>

                    {/* Right Column: Visual Proof */}
                    <div className="order-1 lg:order-2">
                        <HeroMediaWall />
                    </div>
                </div>
            </div>
        </section>
    );
}
