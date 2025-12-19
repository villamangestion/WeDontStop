"use client";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Search, X, Grid, LayoutTemplate } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";

interface StillsFiltersProps {
    options: {
        cities: string[];
        venues: string[];
        tags: { id: string; name: string; slug: string }[];
    };
    onViewChange: (view: "masonry" | "grid") => void;
    currentView: "masonry" | "grid";
}

export function StillsFilters({ options, onViewChange, currentView }: StillsFiltersProps) {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [searchTerm, setSearchTerm] = useState(searchParams.get("q") || "");

    // Parse current filters
    const currentCity = searchParams.get("city") || "all";
    const currentSort = searchParams.get("sort") || "latest";
    const currentTags = searchParams.get("tags")?.split(",").filter(Boolean) || [];

    // Update URL helper
    const updateFilter = (key: string, value: string | null) => {
        const params = new URLSearchParams(searchParams.toString()); // FIX: Use .toString() or pass entries
        if (value && value !== "all") {
            params.set(key, value);
        } else {
            params.delete(key);
        }
        // Reset page on filter change
        if (key !== "page") params.set("page", "1");

        router.replace(`?${params.toString()}`, { scroll: false });
    };

    // Debounce Search
    useEffect(() => {
        const timer = setTimeout(() => {
            const currentQ = searchParams.get("q") || "";
            if (searchTerm !== currentQ) {
                updateFilter("q", searchTerm || null);
            }
        }, 300);
        return () => clearTimeout(timer);
    }, [searchTerm, searchParams]); // Added searchParams to dependency array for correctness

    const toggleTag = (slug: string) => {
        const newTags = currentTags.includes(slug)
            ? currentTags.filter(t => t !== slug)
            : [...currentTags, slug];
        updateFilter("tags", newTags.length > 0 ? newTags.join(",") : null);
    };

    const activeFiltersCount = Array.from(searchParams.entries()).filter(([k]) => k !== "page" && k !== "view").length;

    return (
        <div className="sticky top-[80px] z-40 w-full bg-[#07090C]/90 backdrop-blur-md border-b border-white/5 py-4 transition-all">
            <div className="container mx-auto px-4 space-y-4">
                {/* Row 1: Search & Main Filters */}
                <div className="flex flex-col md:flex-row gap-4 justify-between">
                    <div className="relative w-full md:w-72">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <Input
                            placeholder="Search stills..."
                            className="pl-9 bg-white/5 border-white/10 text-white placeholder:text-gray-600 rounded-full focus:ring-accent-warm/50"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
                        <Select value={currentCity} onValueChange={(v) => updateFilter("city", v)}>
                            <SelectTrigger className="w-[140px] bg-white/5 border-white/10 rounded-full text-xs uppercase tracking-widest font-bold h-10">
                                <SelectValue placeholder="CITY" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Cities</SelectItem>
                                {options.cities.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                            </SelectContent>
                        </Select>

                        <Select value={currentSort} onValueChange={(v) => updateFilter("sort", v)}>
                            <SelectTrigger className="w-[140px] bg-white/5 border-white/10 rounded-full text-xs uppercase tracking-widest font-bold h-10">
                                <SelectValue placeholder="SORT" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="latest">Latest</SelectItem>
                                <SelectItem value="featured">Featured</SelectItem>
                                <SelectItem value="oldest">Oldest</SelectItem>
                            </SelectContent>
                        </Select>

                        {/* View Toggles */}
                        <div className="flex items-center bg-white/5 rounded-full p-1 border border-white/10 ml-auto md:ml-0">
                            <button
                                onClick={() => onViewChange("masonry")}
                                className={cn("p-2 rounded-full transition-colors", currentView === "masonry" ? "bg-white/10 text-white" : "text-gray-500 hover:text-white")}
                            >
                                <LayoutTemplate size={16} />
                            </button>
                            <button
                                onClick={() => onViewChange("grid")}
                                className={cn("p-2 rounded-full transition-colors", currentView === "grid" ? "bg-white/10 text-white" : "text-gray-500 hover:text-white")}
                            >
                                <Grid size={16} />
                            </button>
                        </div>
                        {activeFiltersCount > 0 && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => router.push("/stills")}
                                className="text-red-400 hover:text-red-300 hover:bg-red-900/20 rounded-full px-3 text-xs uppercase tracking-widest"
                            >
                                <X size={14} className="mr-1" /> Clear
                            </Button>
                        )}
                    </div>
                </div>

                {/* Row 2: Tags */}
                <div className="flex flex-wrap gap-2">
                    {options.tags.map(tag => {
                        const isActive = currentTags.includes(tag.slug);
                        return (
                            <Badge
                                key={tag.id}
                                variant="outline"
                                className={cn(
                                    "cursor-pointer transition-all duration-300 px-3 py-1 text-[10px] uppercase tracking-widest border-white/10",
                                    isActive
                                        ? "bg-accent-warm text-black border-accent-warm font-bold"
                                        : "bg-transparent text-gray-500 hover:border-white/30 hover:text-gray-300"
                                )}
                                onClick={() => toggleTag(tag.slug)}
                            >
                                {tag.name}
                            </Badge>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
