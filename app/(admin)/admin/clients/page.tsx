import prisma from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";
import { Trash, Plus, Edit } from "lucide-react";
import { deleteClient } from "@/lib/actions/clients";
import { Badge } from "@/components/ui/badge";

export default async function AdminClientsPage() {
    const clients = await prisma.client.findMany({ orderBy: { createdAt: "desc" } });

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white">Clients</h1>
                <Button asChild className="bg-white text-black hover:bg-gray-200"><Link href="/admin/clients/new"><Plus className="mr-2 h-4 w-4" /> New Client</Link></Button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="border-white/10 hover:bg-transparent">
                            <TableHead className="text-gray-400">Name</TableHead>
                            <TableHead className="text-gray-400">Type</TableHead>
                            <TableHead className="text-gray-400">Slug</TableHead>
                            <TableHead className="text-gray-400">Featured</TableHead>
                            <TableHead className="text-right text-gray-400">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {clients.map(c => (
                            <TableRow key={c.id} className="border-white/10 hover:bg-white/5">
                                <TableCell className="font-medium text-white">
                                    {c.displayName || c.name}
                                </TableCell>
                                <TableCell>
                                    <Badge variant="outline" className="text-xs border-white/20 text-gray-300">{c.type}</Badge>
                                </TableCell>
                                <TableCell className="text-gray-400 font-mono text-xs">{c.slug}</TableCell>
                                <TableCell>
                                    {c.featured ? <Badge className="bg-accent-warm text-black border-none">Featured</Badge> : <span className="text-gray-600">-</span>}
                                </TableCell>
                                <TableCell className="text-right flex items-center justify-end gap-2">
                                    <Button variant="ghost" size="sm" asChild className="text-blue-400 hover:text-blue-300 hover:bg-blue-900/20">
                                        <Link href={`/admin/clients/${c.id}`}><Edit size={16} /></Link>
                                    </Button>
                                    <form
                                        action={async () => {
                                            "use server"
                                            await deleteClient(c.id)
                                        }}
                                    >
                                        <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300 hover:bg-red-900/20">
                                            <Trash size={16} />
                                        </Button>
                                    </form>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
