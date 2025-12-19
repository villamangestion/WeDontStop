"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { Search, X, SlidersHorizontal, ArrowDownAZ, Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
// import { useDebounce } from "@/hooks/use-debounce"; // Assuming this exists or I'll implement a simple one inside

// Simple debounce hook implementation if not present
function useDebounceValue<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);
    useEffect(() => {
        const handler = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(handler);
    }, [value, delay]);
    return debouncedValue;
}

interface FilterOption {
    label: string;
    value: string;
}

interface VideoSetFiltersProps {
    tags: FilterOption[];
    cities: FilterOption[];
    venues: FilterOption[];
    years: FilterOption[];
}

export function VideoSetFilters({ tags, cities, venues, years }: VideoSetFiltersProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    // Initial state from URL
    const [search, setSearch] = useState(searchParams.get("search") || "");
    const [tag, setTag] = useState(searchParams.get("tagSlug") || "all");
    const [city, setCity] = useState(searchParams.get("city") || "all");
    const [sort, setSort] = useState(searchParams.get("sort") || "latest");

    const debouncedSearch = useDebounceValue(search, 300);

    // Effect to update URL
    useEffect(() => {
        const params = new URLSearchParams(searchParams);

        if (debouncedSearch) params.set("search", debouncedSearch);
        else params.delete("search");

        if (tag && tag !== "all") params.set("tagSlug", tag);
        else params.delete("tagSlug");

        if (city && city !== "all") params.set("city", city);
        else params.delete("city");

        if (sort && sort !== "latest") params.set("sort", sort);
        else params.delete("sort");

        // Reset page on filter change
        params.set("page", "1");

        router.replace(`?${params.toString()}`, { scroll: false });
    }, [debouncedSearch, tag, city, sort, router]); // eslint-disable-line react-hooks/exhaustive-deps

    const clearFilters = () => {
        setSearch("");
        setTag("all");
        setCity("all");
        setSort("latest");
        router.push("/videosets");
    };

    const hasActiveFilters = search || tag !== "all" || city !== "all" || sort !== "latest";

    return (
        <div className="sticky top-0 z-40 w-full border-b border-white/10 bg-black/80 backdrop-blur-xl">
            <div className="container mx-auto px-4 py-4 space-y-4">
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">

                    {/* Search Input */}
                    <div className="relative w-full md:max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Search artist, event, venue..."
                            className="bg-white/5 border-white/10 pl-10 h-10 rounded-full focus:bg-black transition-colors text-white"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        {search && (
                            <button
                                onClick={() => setSearch("")}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-white"
                            >
                                <X className="h-3 w-3" />
                            </button>
                        )}
                    </div>

                    {/* Filter Controls */}
                    <div className="flex w-full md:w-auto overflow-x-auto pb-2 md:pb-0 gap-2 no-scrollbar items-center">
                        <Select value={sort} onValueChange={setSort}>
                            <SelectTrigger className="w-[140px] h-9 bg-transparent border-white/10 rounded-full text-xs font-bold uppercase tracking-wider">
                                <SelectValue placeholder="Sort" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="latest">Latest</SelectItem>
                                <SelectItem value="popular">Most Viewed</SelectItem>
                                <SelectItem value="featured">Featured</SelectItem>
                                <SelectItem value="oldest">Oldest</SelectItem>
                            </SelectContent>
                        </Select>

                        <Select value={tag} onValueChange={setTag}>
                            <SelectTrigger className="w-[140px] h-9 bg-transparent border-white/10 rounded-full text-xs font-bold uppercase tracking-wider">
                                <SelectValue placeholder="Genre" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Genres</SelectItem>
                                {tags.map(t => <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>)}
                            </SelectContent>
                        </Select>

                        <Select value={city} onValueChange={setCity}>
                            <SelectTrigger className="w-[140px] h-9 bg-transparent border-white/10 rounded-full text-xs font-bold uppercase tracking-wider">
                                <SelectValue placeholder="City" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Cities</SelectItem>
                                {cities.map(c => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}
                            </SelectContent>
                        </Select>

                        {hasActiveFilters && (
                            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-white hover:bg-white/10 h-9 rounded-full px-3">
                                <X className="w-4 h-4 mr-1" /> Clear
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
