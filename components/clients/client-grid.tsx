import { ClientCardArtist } from "./client-card-artist";
import { ClientCardBrand } from "./client-card-brand";

interface ClientGridProps {
    clients: any[];
    variant?: "artist" | "brand";
}

export function ClientGrid({ clients, variant = "artist" }: ClientGridProps) {
    if (clients.length === 0) {
        return <div className="text-center py-12 text-gray-500">No clients found matching criteria.</div>;
    }

    if (variant === "artist") {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
                {clients.map(client => (
                    <ClientCardArtist key={client.id} client={client} />
                ))}
            </div>
        );
    }

    // Brand variant
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {clients.map(client => (
                <ClientCardBrand key={client.id} client={client} />
            ))}
        </div>
    );
}
