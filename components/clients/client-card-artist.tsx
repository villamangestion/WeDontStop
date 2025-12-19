"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Instagram } from "lucide-react";

interface ClientCardArtistProps {
    client: any; // Type strictly later if needed, mostly Prisma Client type
}

export function ClientCardArtist({ client }: ClientCardArtistProps) {
    // Fallback if no cover/logo - seed used placeholder
    const imageSrc = client.cover?.url || client.logo?.url || "/placeholders/still.jpg";

    return (
        <div className="group relative w-full aspect-[4/5] bg-neutral-900 overflow-hidden rounded-sm border border-white/5 md:hover:scale-[1.01] transition-transform duration-500">
            {/* Image */}
            <Image
                src={imageSrc}
                alt={client.displayName || client.name}
                fill
                className="object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105 saturate-50 group-hover:saturate-100"
                sizes="(max-width: 768px) 50vw, 33vw"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity" />

            {/* Content */}
            <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col items-start transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-accent-warm text-xs font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
                    {client.location || "Worldwide"}
                    <span className="w-1 h-1 bg-accent-warm rounded-full" />
                </p>
                <h3 className="text-3xl font-heading font-black text-white leading-none mb-2">{client.displayName || client.name}</h3>
                {client.shortBio && (
                    <p className="text-gray-400 text-sm line-clamp-2 mb-4 max-w-[90%] group-hover:text-gray-200 transition-colors">
                        {client.shortBio}
                    </p>
                )}

                {/* Hover Actions */}
                <div className="flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-75 transform translate-y-2 group-hover:translate-y-0">
                    <Link href={`/clients/${client.slug}`} className="text-white text-xs font-bold uppercase tracking-wider hover:text-accent-warm flex items-center gap-1 border-b border-white/20 hover:border-accent-warm pb-0.5 transition-all">
                        View Work <ArrowUpRight className="w-3 h-3" />
                    </Link>
                    {client.instagramUrl && (
                        <a href={client.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors">
                            <Instagram className="w-4 h-4" />
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}
