"use client";

import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";
import { Still, Media, Tag } from "@prisma/client";
import Image from "next/image";
import Link from "next/link";
import { Instagram, MapPin, Calendar, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { format } from "date-fns";

export function Lightbox({ still, children }: { still: Still & { media: Media, tags: Tag[] }, children: React.ReactNode }) {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="max-w-[95vw] w-full h-[90vh] md:h-[95vh] p-0 bg-[#07090C] border-white/10 overflow-hidden flex flex-col md:flex-row gap-0">
                <span className="sr-only">
                    <DialogTitle>{still.title || "Image Details"}</DialogTitle>
                </span>

                {/* Image Section */}
                <div className="relative w-full h-[60vh] md:h-full md:flex-1 bg-black flex items-center justify-center">
                    <div className="relative w-full h-full">
                        <Image
                            src={still.media.url}
                            alt={still.title || "Still"}
                            fill
                            className="object-contain"
                            priority
                            sizes="(max-width: 768px) 100vw, 80vw"
                        />
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="w-full md:w-[400px] bg-[#0A0C10] border-t md:border-t-0 md:border-l border-white/5 p-6 md:p-8 flex flex-col h-[40vh] md:h-full overflow-y-auto">
                    <div className="flex-1 space-y-6">
                        <div>
                            <h2 className="text-2xl font-heading font-black text-white uppercase tracking-tight leading-none mb-2">
                                {still.title || "Untitled Moment"}
                            </h2>
                            <div className="flex flex-wrap gap-4 text-sm text-gray-400">
                                {still.shotAt && (
                                    <div className="flex items-center gap-2">
                                        <Calendar size={14} className="text-accent-warm" />
                                        <span>{format(new Date(still.shotAt), "MMMM d, yyyy")}</span>
                                    </div>
                                )}
                                <div className="flex items-center gap-2">
                                    <MapPin size={14} className="text-accent-warm" />
                                    <span>{still.venue ? `${still.venue}, ` : ""}{still.city}</span>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <p className="text-xs uppercase tracking-widest text-gray-500 font-bold">Tags</p>
                            <div className="flex flex-wrap gap-2">
                                {still.tags.map(t => (
                                    <Badge
                                        key={t.id}
                                        variant="outline"
                                        className="bg-white/5 border-white/10 text-gray-300 hover:text-white"
                                    >
                                        #{t.name}
                                    </Badge>
                                ))}
                            </div>
                        </div>

                        {still.media.credit && (
                            <div className="p-4 bg-white/5 rounded-lg border border-white/5">
                                <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Shot by</p>
                                <p className="text-white font-medium">{still.media.credit}</p>
                            </div>
                        )}
                    </div>

                    <div className="mt-8 space-y-4">
                        {still.instagramUrl && (
                            <Button asChild className="w-full bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] hover:opacity-90 text-white font-bold h-12">
                                <Link href={still.instagramUrl} target="_blank">
                                    <Instagram className="mr-2 h-5 w-5" /> Open on Instagram
                                </Link>
                            </Button>
                        )}
                        <Button
                            variant="outline"
                            className="w-full border-white/10 hover:bg-white/5 text-gray-400 hover:text-white"
                            onClick={() => setOpen(false)}
                        >
                            Close View
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
