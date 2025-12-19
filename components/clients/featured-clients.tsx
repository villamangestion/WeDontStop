import { ClientCardArtist } from "./client-card-artist";

export function FeaturedClients({ clients }: { clients: any[] }) {
    if (!clients || clients.length === 0) return null;

    return (
        <section className="mb-20">
            <h2 className="text-xl font-bold font-heading text-accent-warm tracking-wider uppercase mb-8 flex items-center gap-4">
                Featured Collaborations <span className="h-px flex-1 bg-white/10" />
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {clients.map(client => (
                    <ClientCardArtist key={client.id} client={client} />
                ))}
            </div>
        </section>
    );
}
