import prisma from "@/lib/db";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Link from "next/link";
import { Trash, Plus } from "lucide-react";
import { deleteStill } from "@/lib/actions/stills";
import Image from "next/image";

export default async function AdminStillsPage() {
    const stills = await prisma.still.findMany({
        orderBy: { createdAt: "desc" },
        include: { media: true }
    });

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold text-white">Stills</h1>
                <Button asChild className="bg-white text-black hover:bg-gray-200"><Link href="/admin/stills/new"><Plus className="mr-2 h-4 w-4" /> New Still</Link></Button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
                <Table>
                    <TableHeader>
                        <TableRow className="border-white/10 hover:bg-transparent">
                            <TableHead className="text-gray-400">Thumb</TableHead>
                            <TableHead className="text-gray-400">slug</TableHead>
                            <TableHead className="text-gray-400">Title</TableHead>
                            <TableHead className="text-gray-400">Location</TableHead>
                            <TableHead className="text-right text-gray-400">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {stills.map(s => (
                            <TableRow key={s.id} className="border-white/10 hover:bg-white/5">
                                <TableCell>
                                    <div className="relative w-12 h-16 bg-gray-900 rounded-sm overflow-hidden">
                                        {s.media?.url && <Image src={s.media.url} alt="Still" fill className="object-cover" />}
                                    </div>
                                </TableCell>
                                <TableCell className="font-medium text-white">{s.slug}</TableCell>
                                <TableCell className="text-gray-400">{s.title || "-"}</TableCell>
                                <TableCell className="text-gray-400">{s.city ? `${s.city}` : "-"}</TableCell>
                                <TableCell className="text-right">
                                    <form
                                        action={async () => {
                                            "use server";
                                            await deleteStill(s.id);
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
