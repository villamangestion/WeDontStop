"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import { useDebounce } from "@/hooks/use-debounce"; // Verify if available, otherwise inline

function useDebounceValue<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState<T>(value);
    useEffect(() => {
        const handler = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(handler);
    }, [value, delay]);
    return debouncedValue;
}

export function ClientsTabs() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const type = searchParams.get("type") || "all";
    const search = searchParams.get("search") || "";

    const [searchTerm, setSearchTerm] = useState(search);
    const debouncedSearch = useDebounceValue(searchTerm, 300);

    const tabs = [
        { id: "all", label: "All" },
        { id: "artist", label: "Artists" },
        { id: "brand", label: "Brands & Venues" },
    ];

    const handleTabChange = (id: string) => {
        const params = new URLSearchParams(searchParams);
        if (id === "all") params.delete("type");
        else params.set("type", id);

        // Reset page if needed? Client grid might be all one page lazy loaded.
        router.replace(`?${params.toString()}`, { scroll: false });
    };

    useEffect(() => {
        const params = new URLSearchParams(searchParams);
        if (debouncedSearch) params.set("search", debouncedSearch);
        else params.delete("search");
        router.replace(`?${params.toString()}`, { scroll: false });
    }, [debouncedSearch, router, searchParams]); // eslint-disable-line

    return (
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
            {/* Tabs */}
            <div className="bg-white/5 p-1 rounded-full flex">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => handleTabChange(tab.id)}
                        className={cn(
                            "px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider transition-all",
                            (type === tab.id || (type === "all" && tab.id === "all"))
                                ? "bg-accent-warm text-black"
                                : "text-gray-400 hover:text-white hover:bg-white/5"
                        )}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Search */}
            <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <Input
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search..."
                    className="bg-black/50 border-white/10 rounded-full pl-9 h-10 focus:border-accent-warm text-white placeholder:text-gray-600"
                />
            </div>
        </div>
    );
}
