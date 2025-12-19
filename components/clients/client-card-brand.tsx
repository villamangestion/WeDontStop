"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ClientCardBrandProps {
    client: any;
}

export function ClientCardBrand({ client }: ClientCardBrandProps) {
    const logoSrc = client.logo?.url || "/placeholders/client-logo.png";

    return (
        <Link href={`/clients/${client.slug}`} className="group block h-full">
            <div className="relative aspect-square bg-white/5 border border-white/10 flex items-center justify-center p-8 transition-colors hover:bg-white/10 hover:border-white/20">
                <div className="relative w-full h-full">
                    <Image
                        src={logoSrc}
                        alt={client.displayName || client.name}
                        fill
                        className="object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-300 grayscale group-hover:grayscale-0"
                    />
                </div>

                {/* Hover Badge */}
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-2 group-hover:translate-x-0">
                    <ArrowRight className="text-white w-4 h-4" />
                </div>
            </div>
            <div className="mt-3">
                <h4 className="text-white font-bold text-lg font-heading tracking-wide group-hover:text-accent-warm transition-colors">{client.displayName || client.name}</h4>
                <p className="text-xs text-gray-500 uppercase tracking-widest">{client.location || "Global"}</p>
            </div>
        </Link>
    );
}
