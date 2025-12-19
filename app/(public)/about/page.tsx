import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 pb-20">
            {/* Intro */}
            <div className="py-20 md:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1">
                    <span className="inline-block py-1 px-3 rounded-full border border-accent-warm/30 bg-accent-warm/10 text-accent-warm font-bold uppercase tracking-widest text-xs mb-8">
                        Our Mission
                    </span>
                    <h1 className="text-5xl md:text-8xl font-heading font-black text-white mb-8 leading-[0.9] tracking-tighter">
                        WE CAPTURE<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">THE ENERGY.</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-xl font-light leading-relaxed">
                        We are a creative agency born in the club, raised in the festival fields.
                        Translating the visceral experience of electronic music into high-end visual content.
                    </p>
                    <Button size="lg" className="h-14 px-8 bg-white text-black hover:bg-gray-200 rounded-full text-lg font-bold tracking-wide" asChild>
                        <Link href="/contact">Let&apos;s Talk</Link>
                    </Button>
                </div>
                <div className="order-1 lg:order-2 relative aspect-[4/5] md:aspect-square rounded-sm overflow-hidden bg-gray-900 ring-1 ring-white/10 group">
                    <div
                        className="absolute inset-0 bg-cover bg-center opacity-80 transition-transform duration-[2s] scale-105 group-hover:scale-100"
                        style={{ backgroundImage: `url('/placeholders/still.jpg')` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>
            </div>

            {/* Methodology */}
            <div className="py-32 border-t border-white/5">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-20 animate-in fade-in slide-in-from-bottom-8 duration-700">
                        <span className="text-accent-warm font-bold uppercase tracking-widest text-xs">Process</span>
                        <h2 className="text-4xl md:text-6xl font-heading font-black text-white mt-4">The Workflow</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        <Step number="01" title="Pre-Production" desc="Concept development, moodboarding, and logistical planning to ensure we hit the ground running." />
                        <Step number="02" title="Shoot" desc="Deploying our cinema-grade equipment and experienced crew to capture every beat." />
                        <Step number="03" title="Edit" desc="Fast turnaround editing, color grading, and sound design to match the vibe." />
                        <Step number="04" title="Delivery" desc="Formats optimized for all platforms, from vertical social cuts to 4K YouTube masters." />
                    </div>
                </div>
            </div>

            {/* Gear */}
            <div className="py-32 border-t border-white/5 text-center">
                <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-white mb-12 opacity-50">Selected Gear</h3>
                <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 max-w-4xl mx-auto font-heading text-2xl md:text-4xl font-bold text-white/20">
                    <span className="hover:text-white transition-colors cursor-default duration-300">Sony FX6</span>
                    <span className="hover:text-white transition-colors cursor-default duration-300">Sony A7S III</span>
                    <span className="hover:text-white transition-colors cursor-default duration-300">GM Lenses</span>
                    <span className="hover:text-white transition-colors cursor-default duration-300">DJI Ronin RS3</span>
                    <span className="hover:text-white transition-colors cursor-default duration-300">Mavic 3 Cine</span>
                    <span className="hover:text-white transition-colors cursor-default duration-300">Davinci Resolve</span>
                </div>
            </div>
        </div>
    );
}

function Step({ number, title, desc }: { number: string, title: string, desc: string }) {
    return (
        <div className="space-y-4 group hover:bg-white/5 p-6 rounded-lg transition-colors duration-300">
            <span className="text-5xl font-black text-white/10 group-hover:text-accent-warm/20 transition-colors font-heading">{number}</span>
            <h3 className="text-xl font-bold text-white">{title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed group-hover:text-gray-300 transition-colors">{desc}</p>
        </div>
    )
}
